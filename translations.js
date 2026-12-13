// Übersetzungen für die App
const translationsjs = {
  de: {
    // Allgemein
    appTitle: 'Tool für InvokeAI DB',
    ready: 'Bereit',
    
    // Setup-Bereich
    dbLabel: 'InvokeAI DB:',
    outputDirLabel: 'Output Verzeichnis:',
    selectButton: 'Auswählen',
    syncButton: 'InvokeAI DB synchronisieren',
    syncThumbnailsButton: 'Thumbnails synchronisieren',
    
    // Tabs
    missingImagesTab: 'Fehlende Bilder',
    removedEntriesTab: 'Zu löschende Einträge',
    missingEntriesTab: 'Fehlende DB-Einträge',
    
    // Ergebnisse
    missingImagesTitle: 'Fehlende Bilder',
    removedEntriesTitle: 'Zu löschende Einträge',
    missingEntriesTitle: 'Fehlende DB-Einträge',
    missingThumbnailsTitle: 'Fehlende Thumbnails',
    restoreImagesButton: 'Bilder wiederherstellen',
    removeEntriesButton: 'Einträge löschen',
    restoreDbEntriesButton: 'DB-Einträge wiederherstellen',
    restoreThumbnailsButton: 'Thumbnails wiederherstellen',
    noMissingImages: 'Keine fehlenden Bilder gefunden.',
    noRemovedEntries: 'Keine zu löschenden Einträge gefunden.',
    noMissingEntries: 'Keine fehlenden DB-Einträge gefunden.',
    noMissingThumbnails: 'Keine fehlenden Thumbnails gefunden.',
    resultItemFormat: 'Tabelle: {table}, ID: {rowId}, Bild: {imagePath}',
    missingEntryFormat: 'Datei: {fileName}',

    // InvokeAI 7
    dbInfoV7: 'InvokeAI-7-Datenbank: Bilder in Unterordnern und Besitzer werden berücksichtigt.',
    dbInfoV6Users: 'InvokeAI-6-Datenbank mit Benutzerkonten.',
    dbInfoOld: 'Ältere InvokeAI-Datenbank (ohne Unterordner und Benutzer).',
    dbInUseWarning: 'InvokeAI hat die Datenbank anscheinend gerade offen. Bitte InvokeAI beenden, bevor Sie Einträge ändern.',
    ownerLabel: 'Besitzer wiederhergestellter Bilder:',
    ownerHint: 'Nicht-Admins sehen in InvokeAI nur ihre eigenen Bilder, Admins sehen alle.',
    ownerAdminSuffix: '(Admin)',
    ownerInactiveSuffix: '(deaktiviert)',
    ownerSystemOption: 'system (nur für Admins sichtbar)',
    misplacedInfo: '{count} Einträge zeigen auf einen anderen Unterordner als die Datei; sie werden nicht gelöscht.',
    confirmRestoreEntries: 'Möchten Sie wirklich {count} DB-Einträge wiederherstellen?',
    
    // Status-Meldungen
    syncingStatus: 'Synchronisiere InvokeAI DB mit Ausgabeverzeichnis...',
    tableNameError: 'Bitte geben Sie mindestens einen Tabellennamen ein.',
    imageColumnError: 'Bitte geben Sie den Namen der Bildspalte ein.',
    noColumnSpecified: 'Bitte geben Sie einen Bildspaltenname ein.',
    syncCompleted: 'Synchronisierung abgeschlossen.',
    restoringImages: 'Stelle fehlende Bilder wieder her...',
    noImagesToRestore: 'Keine fehlenden Bilder zum Wiederherstellen.',
    removingEntries: 'Lösche Einträge aus der Datenbank...',
    noEntriesToRemove: 'Keine Einträge zum Löschen.',
    confirmDelete: 'Möchten Sie wirklich {count} Einträge aus der Datenbank löschen?',
    restoringDbEntries: 'Stelle fehlende DB-Einträge wieder her...',
    noDbEntriesToRestore: 'Keine fehlenden DB-Einträge zum Wiederherstellen.',
    syncingThumbnails: 'Synchronisiere Thumbnails mit Ausgabeverzeichnis...',
    restoringThumbnails: 'Stelle fehlende Thumbnails wieder her...',
    noThumbnailsToRestore: 'Keine fehlenden Thumbnails zum Wiederherstellen.',
    confirmRestoreThumbnails: 'Möchten Sie wirklich {count} fehlende Thumbnails wiederherstellen?',
    
    // Model-Pfad-Verwaltung
    modelManagementTitle: 'Model-Pfad-Verwaltung',
    loadModelsButton: 'Models laden',
    updatePathsButton: 'Pfade aktualisieren',
    pathReplacementTitle: 'Pfad-Ersetzung',
    oldPathLabel: 'Alter Pfad (oder Teil):',
    newPathLabel: 'Neuer Pfad (oder Teil):',
    oldPathPlaceholder: 'z.B. C:\\old\\path oder old_folder',
    newPathPlaceholder: 'z.B. D:\\new\\path oder new_folder',
    modelPathLabel: 'Pfad:',
    noModelPath: 'Kein Pfad',
    modelDbTypeLabel: 'DB-Typ:',
    modelConfigTypeLabel: 'Config-Typ:',
    unnamedModel: 'Unbenannt',
    unknownValue: 'Unbekannt',
    modelsLoaded: '{count} Models geladen.',
    pathsUpdatedCount: '({count} Pfade aktualisiert)',
    errorLoadingModels: 'Fehler beim Laden der Models: {msg}',
    errorUpdatingPaths: 'Fehler beim Aktualisieren der Pfade: {msg}',
    errorUpdatingTypes: 'Fehler beim Aktualisieren der Model-Types: {msg}',
    modelsTitle: 'Models',
    loadingModels: 'Lade Models...',
    updatingPaths: 'Aktualisiere Pfade...',
    noModelsFound: 'Keine Models gefunden.',
    pathsUpdated: 'Pfade wurden erfolgreich aktualisiert.',
    noPathsToUpdate: 'Keine Pfade zum Aktualisieren gefunden.',
    confirmUpdatePaths: 'Möchten Sie wirklich {count} Model-Pfade aktualisieren?',
    oldPathRequired: 'Bitte geben Sie den alten Pfad ein.',
    newPathRequired: 'Bitte geben Sie den neuen Pfad ein.',
    
    // Model Type Management
    modelTypeManagementTitle: 'Model-Type-Verwaltung',
    updateTypesButton: 'Ausgewählte Types aktualisieren',
    newTypePlaceholder: 'z.B. main',
    selectModelsHint: 'Wählen Sie die Models aus, deren config-type geändert werden soll:',
    newTypeLabel: 'Neuer Type:',
    updatingTypes: 'Aktualisiere Model-Types...',
    typesUpdated: 'Model-Types wurden erfolgreich aktualisiert.',
    noModelsSelected: 'Bitte wählen Sie mindestens ein Model aus.',
    confirmUpdateTypes: 'Möchten Sie wirklich den config-type von {count} ausgewählten Models zu "{newType}" ändern?',
    newTypeRequired: 'Bitte geben Sie den neuen Type ein.',
    
    // Sprachauswahl
    languageLabel: 'Sprache:',
    languageDE: 'Deutsch',
    languageEN: 'Englisch'
  },
  en: {
    // General
    appTitle: 'Tool for InvokeAI DB',
    ready: 'Ready',
    
    // Setup area
    dbLabel: 'InvokeAI DB:',
    outputDirLabel: 'Output Directory:',
    selectButton: 'Select',
    syncButton: 'Synchronize InvokeAI DB',
    syncThumbnailsButton: 'Synchronize Thumbnails',
    
    // Tabs
    missingImagesTab: 'Missing Images',
    removedEntriesTab: 'Entries to Delete',
    missingEntriesTab: 'Missing DB Entries',
    
    // Results
    missingImagesTitle: 'Missing Images',
    removedEntriesTitle: 'Entries to Delete',
    missingEntriesTitle: 'Missing DB Entries',
    missingThumbnailsTitle: 'Missing Thumbnails',
    restoreImagesButton: 'Restore Images',
    removeEntriesButton: 'Delete Entries',
    restoreDbEntriesButton: 'Restore DB Entries',
    restoreThumbnailsButton: 'Restore Thumbnails',
    noMissingImages: 'No missing images found.',
    noRemovedEntries: 'No entries to delete found.',
    noMissingEntries: 'No missing DB entries found.',
    noMissingThumbnails: 'No missing thumbnails found.',
    resultItemFormat: 'Table: {table}, ID: {rowId}, Image: {imagePath}',
    missingEntryFormat: 'File: {fileName}',

    // InvokeAI 7
    dbInfoV7: 'InvokeAI 7 database: images in subfolders and image owners are taken into account.',
    dbInfoV6Users: 'InvokeAI 6 database with user accounts.',
    dbInfoOld: 'Older InvokeAI database (no subfolders, no users).',
    dbInUseWarning: 'InvokeAI seems to have the database open. Please stop InvokeAI before changing entries.',
    ownerLabel: 'Owner of restored images:',
    ownerHint: 'In InvokeAI, non-admin users only see their own images; admins see all.',
    ownerAdminSuffix: '(admin)',
    ownerInactiveSuffix: '(disabled)',
    ownerSystemOption: 'system (visible to admins only)',
    misplacedInfo: '{count} entries point to a different subfolder than their file; they are not deleted.',
    confirmRestoreEntries: 'Do you really want to restore {count} DB entries?',
    
    // Status messages
    syncingStatus: 'Synchronizing InvokeAI DB with output directory...',
    tableNameError: 'Please enter at least one table name.',
    imageColumnError: 'Please enter the name of the image column.',
    noColumnSpecified: 'Please enter an image column name.',
    syncCompleted: 'Synchronization completed.',
    restoringImages: 'Restoring missing images...',
    noImagesToRestore: 'No missing images to restore.',
    removingEntries: 'Deleting entries from the database...',
    noEntriesToRemove: 'No entries to delete.',
    confirmDelete: 'Do you really want to delete {count} entries from the database?',
    restoringDbEntries: 'Restoring missing DB entries...',
    noDbEntriesToRestore: 'No missing DB entries to restore.',
    syncingThumbnails: 'Synchronizing thumbnails with output directory...',
    restoringThumbnails: 'Restoring missing thumbnails...',
    noThumbnailsToRestore: 'No missing thumbnails to restore.',
    confirmRestoreThumbnails: 'Do you really want to restore {count} missing thumbnails?',
    
    // Model Path Management
    modelManagementTitle: 'Model Path Management',
    loadModelsButton: 'Load Models',
    updatePathsButton: 'Update Paths',
    pathReplacementTitle: 'Path Replacement',
    oldPathLabel: 'Old Path (or part):',
    newPathLabel: 'New Path (or part):',
    oldPathPlaceholder: 'e.g. C:\\old\\path or old_folder',
    newPathPlaceholder: 'e.g. D:\\new\\path or new_folder',
    modelPathLabel: 'Path:',
    noModelPath: 'No path',
    modelDbTypeLabel: 'DB type:',
    modelConfigTypeLabel: 'Config type:',
    unnamedModel: 'Unnamed',
    unknownValue: 'Unknown',
    modelsLoaded: '{count} models loaded.',
    pathsUpdatedCount: '({count} paths updated)',
    errorLoadingModels: 'Error loading models: {msg}',
    errorUpdatingPaths: 'Error updating paths: {msg}',
    errorUpdatingTypes: 'Error updating model types: {msg}',
    modelsTitle: 'Models',
    loadingModels: 'Loading models...',
    updatingPaths: 'Updating paths...',
    noModelsFound: 'No models found.',
    pathsUpdated: 'Paths updated successfully.',
    noPathsToUpdate: 'No paths to update found.',
    confirmUpdatePaths: 'Do you really want to update {count} model paths?',
    oldPathRequired: 'Please enter the old path.',
    newPathRequired: 'Please enter the new path.',
    
    // Model Type Management
    modelTypeManagementTitle: 'Model Type Management',
    updateTypesButton: 'Update Selected Types',
    newTypePlaceholder: 'e.g. main',
    selectModelsHint: 'Select the models whose config-type should be changed:',
    newTypeLabel: 'New Type:',
    updatingTypes: 'Updating model types...',
    typesUpdated: 'Model types updated successfully.',
    noModelsSelected: 'Please select at least one model.',
    confirmUpdateTypes: 'Do you really want to change the config-type of {count} selected models to "{newType}"?',
    newTypeRequired: 'Please enter the new type.',
    
    // Language selection
    languageLabel: 'Language:',
    languageDE: 'German',
    languageEN: 'English'
  }
};

// Stelle sicher, dass die Übersetzungen sowohl für Node.js als auch für den Browser verfügbar sind
if (typeof module !== 'undefined' && module.exports) {
  module.exports = translationsjs;
}

// Für direkten Zugriff im Browser
if (typeof window !== 'undefined') {
  window.appTranslations = translationsjs;
}
