# InvokeAI DB Tool

Ein Tool zur Verwaltung und Analyse von InvokeAI-Datenbankeinträgen und PNG-Metadaten.

## Funktionen

### Datenbank-Management
- **Synchronisierung**: Abgleich zwischen Datenbank und Ausgabeverzeichnis
- **Wiederherstellung**: Hinzufügen fehlender Datenbankeinträge für vorhandene Bilder
- **Bereinigung**: Entfernen von Datenbankeinträgen für nicht mehr existierende Bilder
- **Metadaten-Extraktion**: Automatische Extraktion und Speicherung von InvokeAI-Metadaten
- **Workflow-Erkennung**: Identifizierung und Kennzeichnung von Bildern mit Workflow-Informationen


## InvokeAI 7

Das Tool arbeitet mit Datenbanken von InvokeAI 7 (und weiterhin InvokeAI 6). Seit Version 7:

- **Bilder in Unterordnern**: Mit `image_subfolder_strategy` `date`, `type` oder `hash` liegen Bilder in Unterordnern
  des Output-Verzeichnisses (`images.image_subfolder`). Der Abgleich durchsucht den Ordner rekursiv und vergleicht jeden
  Eintrag mit `<unterordner>/<image_name>`. Thumbnails landen in `thumbnails/<unterordner>/`. Ein Eintrag, dessen Datei
  in einem anderen Unterordner liegt, wird gemeldet, aber nie zum Löschen angeboten.
- **Multiuser** ist Standard: Jedes Bild gehört einem Konto (`images.user_id`). Nicht-Admins sehen nur ihre eigenen
  Bilder, Admins alle. Beim Wiederherstellen wählen Sie den Besitzer; vorausgewählt ist der erste Admin.
- **Löschen** läuft in einer Transaktion mit eingeschalteten Foreign Keys, damit Board-Zuordnungen und andere Zeilen,
  die auf das Bild verweisen, wie in InvokeAI mit entfernt werden.
- **Model-Änderungen** setzen `updated_at` selbst; die Trigger dafür gibt es in InvokeAI 7 nicht mehr.
- Das Tool zeigt an, welche Art Datenbank es gefunden hat, und warnt, wenn InvokeAI sie anscheinend gerade offen hat.
  InvokeAI vor Änderungen beenden.
- Unterstützt wird nur die SQLite-Datenbank, keine per `db_url` eingestellte MySQL/MariaDB-Datenbank.

Für InvokeAI 6 gibt es außerdem den Branch `v6`.

## Installation

### Voraussetzungen
- Node.js (empfohlen: Version 14 oder höher)
- npm oder yarn
- Electron

### Installation

```bash
# Repository klonen
git clone https://github.com/Pfannkuchensack/sqlite_invokeai_db_tool.git
cd sqlite_invokeai_db_tool

# Abhängigkeiten installieren
npm install

# Anwendung starten
npm start
```

### Paketerstellung

```bash
# Für Windows
npm run package-win
# oder
npm run make
```

## Verwendung

### Hauptanwendung

1. Starte die Anwendung mit `npm start` oder verwende die kompilierte Version
2. Wähle die SQLite-Datenbankdatei von InvokeAI aus
3. Wähle das Ausgabeverzeichnis, in dem die Bilder gespeichert sind
4. Nutze die verschiedenen Funktionen zur Synchronisierung und Verwaltung


## Technische Details

### Metadaten-Erkennung

Das Tool erkennt verschiedene Arten von InvokeAI-Metadaten in PNG-Dateien:

- **invokeai_metadata**: Enthält allgemeine Informationen über die Bildgenerierung
- **invokeai_graph**: Enthält den Verarbeitungsgraphen mit Knoten und Verbindungen
- **invokeai_workflow**: Enthält Workflow-Informationen für die Wiederverwendung

### Bildklassifizierung

Bilder werden basierend auf ihren Metadaten klassifiziert:

- **Finale Bilder**: Bilder mit `invokeai_metadata`
- **Zwischenbilder**: Bilder mit ausschließlich `is_intermediate=true` Knoten
- **Unbekannte Bilder**: Bilder ohne erkennbare InvokeAI-Metadaten

## Lizenz

Apache-2.0. Siehe [LICENSE](LICENSE) und [NOTICE](NOTICE).

## Autor

Pfannkuchensack
