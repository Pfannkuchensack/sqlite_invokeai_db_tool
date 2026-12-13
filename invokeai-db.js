// Zugriff auf die InvokeAI-Datenbank und den Bilderordner, für InvokeAI 6 und 7.
//
// Was sich mit InvokeAI 7 geändert hat und hier berücksichtigt wird:
// - Bilder können in Unterordnern liegen (images.image_subfolder, Einstellung
//   image_subfolder_strategy: date/type/hash). Die Thumbnails liegen dann im
//   gleichen Unterordner unter thumbnails/.
// - Multiuser ist Standard: jedes Bild gehört einem Benutzer (images.user_id).
//   Nicht-Admins sehen nur ihre eigenen Bilder, Admins alle. Bilder des
//   internen Kontos "system" sehen im Multiuser-Modus nur Admins.
// - Weitere Tabellen verweisen per Foreign Key auf images (board_images,
//   image_embeddings, ...). InvokeAI schaltet Foreign Keys ein, also tun wir
//   es beim Löschen auch, damit diese Zeilen mit gelöscht werden.
// - Die SQLite-Trigger für updated_at gibt es nicht mehr; wer ändert, setzt
//   updated_at selbst.
// - InvokeAI 7 kann statt SQLite auch MySQL/MariaDB nutzen (db_url). Dieses
//   Tool arbeitet nur mit der SQLite-Datei.

const fs = require('fs-extra');
const path = require('path');

const IMAGE_FILE_RE = /\.(jpg|jpeg|png|gif|bmp|webp)$/i;
const SYSTEM_USER_ID = 'system';
const SQL_NOW = "STRFTIME('%Y-%m-%d %H:%M:%f', 'NOW')";

function dbAll(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows || [])));
  });
}

function dbGet(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => (err ? reject(err) : resolve(row)));
  });
}

function dbRun(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ changes: this.changes, lastID: this.lastID });
    });
  });
}

function dbExec(db, sql) {
  return new Promise((resolve, reject) => {
    db.exec(sql, (err) => (err ? reject(err) : resolve()));
  });
}

function dbClose(db) {
  return new Promise((resolve) => db.close(() => resolve()));
}

/** Öffnet die DB. Wartet bis zu 5 s, falls gerade jemand anderes schreibt. */
function openDb(sqlite3, dbPath) {
  const db = new sqlite3.Database(dbPath);
  db.configure('busyTimeout', 5000);
  return db;
}

function isSafeIdentifier(name) {
  return typeof name === 'string' && /^[A-Za-z_][A-Za-z0-9_]*$/.test(name);
}

/**
 * Hinweis, ob InvokeAI die DB gerade offen hat: Im WAL-Modus existiert dann
 * eine nicht leere -wal-Datei. Vor dem Öffnen durch dieses Tool prüfen.
 */
async function databaseInUse(dbPath) {
  try {
    const st = await fs.stat(`${dbPath}-wal`);
    return st.size > 0;
  } catch {
    return false;
  }
}

/** Welche Spalten und Tabellen der Version die DB hat. */
async function inspectSchema(db) {
  const tables = new Set(
    (await dbAll(db, "SELECT name FROM sqlite_master WHERE type = 'table'")).map((r) => r.name)
  );
  const imageColumns = tables.has('images')
    ? new Set((await dbAll(db, 'PRAGMA table_info(images)')).map((c) => c.name))
    : new Set();
  return {
    hasImages: tables.has('images'),
    hasSubfolder: imageColumns.has('image_subfolder'),
    hasUserId: imageColumns.has('user_id'),
    hasUsers: tables.has('users'),
    // project_id (images) und db_locks kamen mit InvokeAI 7
    isV7: imageColumns.has('project_id') || tables.has('db_locks'),
  };
}

/** Echte Benutzerkonten (ohne "system"), Admins zuerst. */
async function listUsers(db) {
  const rows = await dbAll(
    db,
    `SELECT user_id, email, display_name, is_admin, is_active
       FROM users
      WHERE user_id != ?
      ORDER BY is_admin DESC, email`,
    [SYSTEM_USER_ID]
  );
  return rows.map((r) => ({
    userId: r.user_id,
    email: r.email,
    displayName: r.display_name,
    isAdmin: !!r.is_admin,
    isActive: !!r.is_active,
  }));
}

/** Bildpfad relativ zum Bilderordner, wie InvokeAI ihn bildet. */
function relImagePath(subfolder, imageName) {
  return subfolder ? `${subfolder}/${imageName}` : imageName;
}

/** Zerlegt einen Unterordner aus der DB in Pfadteile; null bei ungültigem Wert. */
function subfolderParts(subfolder) {
  if (!subfolder) return [];
  if (subfolder.includes('\\') || subfolder.startsWith('/')) return null;
  const parts = subfolder.split('/');
  if (parts.some((p) => p === '' || p === '.' || p === '..')) return null;
  return parts;
}

function imageFilePath(outputDir, subfolder, imageName) {
  const parts = subfolderParts(subfolder);
  if (parts === null) throw new Error(`Ungültiger Unterordner: ${subfolder}`);
  return path.join(outputDir, ...parts, imageName);
}

/** Thumbnail-Pfad wie in InvokeAI: thumbnails/<unterordner>/<name>.webp */
function thumbnailFilePath(outputDir, subfolder, imageName) {
  const parts = subfolderParts(subfolder);
  if (parts === null) throw new Error(`Ungültiger Unterordner: ${subfolder}`);
  return path.join(outputDir, 'thumbnails', ...parts, `${path.parse(imageName).name}.webp`);
}

/**
 * Alle Bilddateien unter outputDir, auch in Unterordnern. Übersprungen werden
 * thumbnails/ im Wurzelordner, die .delete_*-Journale von InvokeAI und
 * symbolische Links (folgt InvokeAI auch nicht).
 * @returns {Promise<Map<string, {fileName, subfolder, imagePath, rel}>>} nach relativem Pfad
 */
async function scanImageFiles(outputDir) {
  const files = new Map();
  async function walk(dir, sub) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const e of entries) {
      if (e.name.startsWith('.delete_')) continue;
      if (!sub && e.name === 'thumbnails') continue;
      if (e.isSymbolicLink()) continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        await walk(full, relImagePath(sub, e.name));
      } else if (e.isFile() && IMAGE_FILE_RE.test(e.name)) {
        const rel = relImagePath(sub, e.name);
        files.set(rel, { fileName: e.name, subfolder: sub, imagePath: full, rel });
      }
    }
  }
  await walk(outputDir, '');
  return files;
}

/**
 * Gleicht die Bild-Tabellen mit den Dateien ab.
 * - removedEntries / missingImages: DB-Eintrag ohne Datei
 * - misplacedEntries: Datei existiert, aber nicht im Unterordner aus der DB.
 *   Diese Einträge werden NICHT zum Löschen vorgeschlagen.
 * - missingEntries: Datei ohne DB-Eintrag
 */
async function compareImages(db, outputDir, { tableNames = ['images'], imageColumn = 'image_name' } = {}) {
  if (!isSafeIdentifier(imageColumn)) throw new Error(`Ungültiger Spaltenname: ${imageColumn}`);

  const files = await scanImageFiles(outputDir);
  const byName = new Map();
  for (const f of files.values()) {
    if (!byName.has(f.fileName)) byName.set(f.fileName, []);
    byName.get(f.fileName).push(f);
  }

  const results = { missingImages: [], removedEntries: [], missingEntries: [], misplacedEntries: [] };
  const dbNames = new Set();
  const referenced = new Set();

  for (const tableName of tableNames) {
    if (!isSafeIdentifier(tableName)) continue;
    const cols = (await dbAll(db, `PRAGMA table_info(${tableName})`)).map((c) => c.name);
    if (!cols.includes(imageColumn)) continue;
    const hasSub = cols.includes('image_subfolder');

    const rows = await dbAll(
      db,
      `SELECT rowid AS row_id, ${imageColumn} AS image_ref${hasSub ? ', image_subfolder' : ''} FROM ${tableName}`
    );
    for (const row of rows) {
      if (!row.image_ref) continue;
      const name = path.basename(row.image_ref);
      const rel = relImagePath(hasSub ? row.image_subfolder || '' : '', name);
      dbNames.add(name);

      if (files.has(rel)) {
        referenced.add(rel);
        continue;
      }
      const elsewhere = byName.get(name);
      if (elsewhere) {
        results.misplacedEntries.push({
          table: tableName,
          rowId: row.row_id,
          imagePath: rel,
          foundAt: elsewhere.map((f) => f.rel),
        });
        elsewhere.forEach((f) => referenced.add(f.rel));
        continue;
      }
      const entry = { table: tableName, rowId: row.row_id, imagePath: rel };
      results.missingImages.push(entry);
      results.removedEntries.push({ ...entry });
    }
  }

  for (const f of files.values()) {
    // Ein Name, den die DB schon kennt, wäre beim Einfügen ein Duplikat (image_name ist Primärschlüssel).
    if (referenced.has(f.rel) || dbNames.has(f.fileName)) continue;
    results.missingEntries.push({ imagePath: f.imagePath, fileName: f.fileName, subfolder: f.subfolder });
  }
  return results;
}

/**
 * Fügt einen Bild-Eintrag ein. Spalten, die die DB nicht hat (ältere
 * InvokeAI-Versionen), werden ausgelassen.
 * @param {Set<string>} columns Spalten der Tabelle
 */
async function insertImageEntry(db, tableName, imageColumn, columns, entry) {
  if (!isSafeIdentifier(tableName) || !isSafeIdentifier(imageColumn)) {
    throw new Error('Ungültiger Tabellen- oder Spaltenname');
  }
  const values = {
    [imageColumn]: entry.fileName,
    image_origin: 'internal',
    image_category: 'general',
    width: entry.width,
    height: entry.height,
  };
  if (entry.hasWorkflow) values.has_workflow = 1;
  if (entry.metadata) values.metadata = entry.metadata;
  if (entry.subfolder) values.image_subfolder = entry.subfolder;
  if (entry.ownerUserId) values.user_id = entry.ownerUserId;

  const names = Object.keys(values).filter((c) => c === imageColumn || columns.has(c));
  if (entry.subfolder && !columns.has('image_subfolder')) {
    throw new Error(`${entry.fileName} liegt im Unterordner ${entry.subfolder}, die DB kennt aber keine Unterordner`);
  }
  const sql = `INSERT INTO ${tableName} (${names.join(', ')}) VALUES (${names.map(() => '?').join(', ')})`;
  return dbRun(db, sql, names.map((c) => values[c]));
}

/** Prüft, ob es das Konto gibt und es aktiv ist. */
async function checkOwner(db, userId) {
  if (userId === SYSTEM_USER_ID) return;
  const row = await dbGet(db, 'SELECT is_active FROM users WHERE user_id = ?', [userId]);
  if (!row) throw new Error(`Benutzer ${userId} gibt es in dieser Datenbank nicht`);
  if (!row.is_active) throw new Error(`Benutzer ${userId} ist deaktiviert`);
}

/**
 * Löscht Einträge in einer Transaktion. Foreign Keys sind an, damit
 * board_images, image_embeddings usw. mit gelöscht werden wie in InvokeAI.
 */
async function removeEntries(db, entries) {
  const byTable = {};
  for (const e of entries) {
    if (!isSafeIdentifier(e.table)) throw new Error(`Ungültiger Tabellenname: ${e.table}`);
    (byTable[e.table] = byTable[e.table] || []).push(e.rowId);
  }

  await dbExec(db, 'PRAGMA foreign_keys = ON');
  await dbExec(db, 'BEGIN IMMEDIATE');
  let removed = 0;
  try {
    for (const [table, rowIds] of Object.entries(byTable)) {
      // In Blöcken, SQLite begrenzt die Zahl der Parameter.
      for (let i = 0; i < rowIds.length; i += 500) {
        const chunk = rowIds.slice(i, i + 500);
        const res = await dbRun(db, `DELETE FROM ${table} WHERE rowid IN (${chunk.map(() => '?').join(',')})`, chunk);
        removed += res.changes;
      }
    }
    await dbExec(db, 'COMMIT');
  } catch (err) {
    await dbExec(db, 'ROLLBACK').catch(() => {});
    throw err;
  }
  return removed;
}

/** Hat die models-Tabelle updated_at? (Ohne Trigger in v7 selbst setzen.) */
async function modelsHasUpdatedAt(db) {
  const cols = (await dbAll(db, 'PRAGMA table_info(models)')).map((c) => c.name);
  return cols.includes('updated_at');
}

module.exports = {
  SYSTEM_USER_ID,
  SQL_NOW,
  dbAll,
  dbGet,
  dbRun,
  dbExec,
  dbClose,
  openDb,
  databaseInUse,
  inspectSchema,
  listUsers,
  scanImageFiles,
  compareImages,
  insertImageEntry,
  checkOwner,
  removeEntries,
  modelsHasUpdatedAt,
  imageFilePath,
  thumbnailFilePath,
  subfolderParts,
};
