const DB_NAME = "LiquidTabDB";
const DB_VERSION = 3;
const ASSET_STORE = "assets";
const SAVE_DELAY = 280;
const REF_WIDTH = 1920;
const PERF_START = performance.now();
const PERF_ENABLED = (() => {
    try { return localStorage.getItem("liquid_debug") === "1"; } catch { return false; }
})();

function perfMark(name) {
    if (!PERF_ENABLED) return;
    console.log(`[liquid] ${name.padEnd(14)} ${(performance.now() - PERF_START).toFixed(1)} ms  (script arrancó a los ${PERF_START.toFixed(1)} ms)`);
}

const DEFAULT_CONFIG = {
    schemaVersion: 5,
    unifiedCoords: true,
    language: "es",
    userName: "Naxu",
    themeColor: "#f5f5f7",
    clockColor: "#ffffff",
    clockFormat: "12h",
    backgroundPlaceholderDataUrl: "",
    cardColor: "#ffffff",
    textEffect: "solid",
    showWelcome: true,
    showWelcomeDateTime: true,
    showSearchBar: true,
    showBigClock: false,
    showBigClockDate: true,
    cardOpacity: 14,
    breatheEnabled: false,
    bgMovementEnabled: false,
    bookmarksVisible: true,
    notesVisible: false,
    photoVisible: true,
    githubVisible: true,
    dimmerOpacity: 32,
    photoMode: "text",
    photoAspectRatio: "16:9",
    notesText: "",
    favCols: 3,
    favRows: 3,
    backgroundFrame: { panX: 0, panY: 0, scale: 1 },
    layouts: {}
};

const DEFAULT_BOOKMARKS = [];
const PHOTOS_KEY = "liquid_photos";
const PHOTO_RATIOS = ["1:1", "16:9"];

const translations = {
    es: {
        greeting: "Bienvenido,", searchPlaceholder: "Buscar en Google", bookmarksTitle: "FAVORITOS",
        bookmarksSubtitle: "Tus sitios", notesLabel: "NOTAS", todayLabel: "Hoy",
        adaptiveEffect: "Adaptable (Auto)", welcomeToggleLabel: "Mensaje de bienvenida",
        welcomeDateTimeToggleLabel: "Fecha y hora en bienvenida",
        searchBarToggleLabel: "Barra de búsqueda",
        bigClockToggleLabel: "Reloj grande",
        bigClockDateToggleLabel: "Mostrar fecha sobre el reloj",
        clockColorLabel: "Color del reloj",
        customClockColor: "Personalizado",
        clockFormatLabel: "Formato de hora",
        clockFormat12: "12 horas",
        clockFormat24: "24 horas",
        notesPlaceholder: "Una idea por línea...", widgetLabel: "WIDGET",
        comingSoon: "Próximamente", lockedBadge: "BLOQUEADO", settingsEyebrow: "LIQUIDTAB",
        settingsTitle: "Ajustes de la extensión", appearanceTitle: "Apariencia", languageLabel: "Idioma",
        effectLabel: "Efecto de texto", solidEffect: "Sólido", baseColorLabel: "Color base", glassColorLabel: "Color del vidrio",
        glassOpacityLabel: "Opacidad del vidrio", glowLabel: "Resplandor", widgetsTitle: "Widgets",
        bookmarksLabel: "Marcadores", favColsLabel: "Columnas máx. Favoritos", favRowsLabel: "Filas máx. Favoritos",
        notesToggleLabel: "Notas", photoToggleLabel: "Widgets de foto",
        githubLabel: "Botón GitHub", backgroundTitle: "Fondo", wallpaperLabel: "Imagen o video",
        uploadLabel: "Subir", removeBackground: "Quitar fondo y usar negro", dimmerLabel: "Oscuridad",
        aliveBackgroundLabel: "Fondo vivo", systemTitle: "Sistema", enterEditLabel: "Entrar en modo edición",
        resetLabel: "Restablecer todo", editStatus: "MODO EDICIÓN",
        editHint: "Arrastra para mover · rueda para escalar · clic derecho para capas",
        stickerUpload: "+ Sticker", doneLabel: "Listo", framePreviewTitle: "Encuadrar fondo",
        frameInstructions: "Arrastra para encuadrar y usa el control para acercar.", zoomLabel: "Zoom",
        cancelLabel: "Cancelar", applyLabel: "Aplicar fondo", bookmarkDialogTitle: "Marcador",
        bookmarkNameLabel: "Nombre", bookmarkUrlLabel: "Dirección web", deleteLabel: "Eliminar",
        saveLabel: "Guardar", bringFront: "Traer al frente", raiseLayer: "Subir una capa",
        lowerLayer: "Bajar una capa", sendBack: "Enviar atrás", bookmarkAdded: "Marcador guardado",
        invalidUrl: "Introduce una dirección http o https válida.", unsupportedFile: "Formato de archivo no compatible.",
        fileTooLarge: "El archivo supera el límite de 100 MB.", mediaError: "No se pudo guardar el archivo.",
        tabGlass: "Efecto de vidrio", tabWidgets: "Widgets", tabGallery: "Galería", tabSystem: "Fondo e idioma",
        glassTitle: "Efecto de vidrio", clockTitle: "Reloj",
        galleryTitle: "Galería", galleryHint: "Añade varias fotos y colócalas libremente en el lienzo.",
        galleryAdd: "+ Agregar widget de foto", galleryAddUrl: "Añadir URL", galleryEmpty: "Todavía no hay fotos.",
        galleryDelete: "Eliminar widget de foto", galleryUrlLabel: "URL de imagen",
        photoAdded: "Widget de foto añadido", photoRemoved: "Widget de foto eliminado",
        invalidImage: "No se pudo cargar esa imagen."
    },
    en: {
        greeting: "WELCOME,", searchPlaceholder: "Search Google", bookmarksTitle: "FAVORITES",
        bookmarksSubtitle: "Your sites", notesLabel: "NOTES", todayLabel: "Today",
        adaptiveEffect: "Adaptive (Auto)", welcomeToggleLabel: "Welcome message",
        welcomeDateTimeToggleLabel: "Date and time in welcome",
        searchBarToggleLabel: "Search bar",
        bigClockToggleLabel: "Large clock",
        bigClockDateToggleLabel: "Show date above clock",
        clockColorLabel: "Clock color",
        customClockColor: "Custom",
        clockFormatLabel: "Time format",
        clockFormat12: "12-hour",
        clockFormat24: "24-hour",
        notesPlaceholder: "One thought per line...", widgetLabel: "WIDGET",
        comingSoon: "Coming soon", lockedBadge: "LOCKED", settingsEyebrow: "LIQUIDTAB",
        settingsTitle: "Extension settings", appearanceTitle: "Appearance", languageLabel: "Language",
        effectLabel: "Text effect", solidEffect: "Solid", baseColorLabel: "Base color", glassColorLabel: "Glass color",
        glassOpacityLabel: "Glass opacity", glowLabel: "Glow", widgetsTitle: "Widgets",
        bookmarksLabel: "Bookmarks", favColsLabel: "Max favorite columns", favRowsLabel: "Max favorite rows",
        notesToggleLabel: "Notes", photoToggleLabel: "Photo widgets",
        githubLabel: "GitHub button", backgroundTitle: "Background", wallpaperLabel: "Image or video",
        uploadLabel: "Upload", removeBackground: "Remove background and use black", dimmerLabel: "Darkness",
        aliveBackgroundLabel: "Living background", systemTitle: "System", enterEditLabel: "Enter edit mode",
        resetLabel: "Reset all", editStatus: "EDIT MODE",
        editHint: "Drag to move · wheel to scale · right-click for layers",
        stickerUpload: "+ Sticker", doneLabel: "Done", framePreviewTitle: "Frame background",
        frameInstructions: "Drag to frame and use the slider to zoom.", zoomLabel: "Zoom",
        cancelLabel: "Cancel", applyLabel: "Apply background", bookmarkDialogTitle: "Bookmark",
        bookmarkNameLabel: "Name", bookmarkUrlLabel: "Web address", deleteLabel: "Delete",
        saveLabel: "Save", bringFront: "Bring to front", raiseLayer: "Raise one layer",
        lowerLayer: "Lower one layer", sendBack: "Send behind", bookmarkAdded: "Bookmark saved",
        invalidUrl: "Enter a valid http or https address.", unsupportedFile: "Unsupported file format.",
        fileTooLarge: "The file is larger than 100 MB.", mediaError: "The file could not be saved.",
        tabGlass: "Glass effect", tabWidgets: "Widgets", tabGallery: "Gallery", tabSystem: "Background & language",
        glassTitle: "Glass effect", clockTitle: "Clock",
        galleryTitle: "Gallery", galleryHint: "Add several photos and place them freely on the canvas.",
        galleryAdd: "+ Add photo widget", galleryAddUrl: "Add URL", galleryEmpty: "No photos yet.",
        galleryDelete: "Delete photo widget", galleryUrlLabel: "Image URL",
        photoAdded: "Photo widget added", photoRemoved: "Photo widget removed",
        invalidImage: "That image could not be loaded."
    }
};

function readJson(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.warn(`Ignoring invalid stored value for ${key}.`, error);
        return fallback;
    }
}

function getViewportScale() {
    return window.innerWidth / REF_WIDTH;
}

function yPositionToPercent(pixelY) {
    const scaledViewportHeight = window.innerHeight * getViewportScale();
    if (!scaledViewportHeight) return 50;
    return 50 + ((pixelY - window.innerHeight / 2) / scaledViewportHeight) * 100;
}

function migrateLegacyCoordinates(configValue, stickerValue) {
    if (!configValue || typeof configValue !== "object" || Array.isArray(configValue)) {
        return { config: configValue, stickers: stickerValue, migrated: false };
    }

    let migrated = configValue.unifiedCoords !== true || configValue.schemaVersion !== 5;
    const migratedConfig = {
        ...configValue,
        schemaVersion: 5,
        unifiedCoords: true,
        layouts: { ...(configValue.layouts && typeof configValue.layouts === "object" ? configValue.layouts : {}) }
    };

    const migrateItem = item => {
        if (!item || typeof item !== "object") return false;
        if (item.coordVersion === 2 && Number.isFinite(Number(item.scale))) return false;

        const legacyScale = Math.max(0.25, Number(item.scale) || 1);
        let xPct = Number.isFinite(Number(item.xPct)) ? Number(item.xPct) : null;
        const existingYPercent = Number.isFinite(Number(item.yPct)) ? Number(item.yPct) : null;
        let yPct = null;
        if (xPct !== null && existingYPercent !== null) {
            yPct = yPositionToPercent(existingYPercent / 100 * window.innerHeight);
        }
        if ((xPct === null || yPct === null)
            && Number.isFinite(Number(item.offsetX)) && Number.isFinite(Number(item.offsetY))
            && Number(item.baseVw) > 0 && Number(item.baseVh) > 0) {
            xPct = (window.innerWidth / 2
                + Number(item.offsetX) * window.innerWidth / Number(item.baseVw)) / window.innerWidth * 100;
            const oldY = window.innerHeight / 2
                + Number(item.offsetY) * window.innerHeight / Number(item.baseVh);
            yPct = yPositionToPercent(oldY);
        } else if (xPct === null || yPct === null) {
            const oldX = Number(item.x);
            const oldY = Number(item.y);
            if (Number.isFinite(oldX) && Number.isFinite(oldY)) {
                xPct = oldX / window.innerWidth * 100;
                yPct = yPositionToPercent(oldY);
            }
        }

        if (!Number.isFinite(Number(item.baseWidth)) && Number(item.width) > 0) {
            item.baseWidth = Number(item.width) / legacyScale;
        }
        if (!Number.isFinite(Number(item.baseHeight)) && Number(item.height) > 0) {
            item.baseHeight = Number(item.height) / legacyScale;
        }
        if (Number.isFinite(xPct) && Number.isFinite(yPct)) {
            item.xPct = xPct;
            item.yPct = yPct;
            item.positioned = true;
        } else {
            delete item.xPct;
            delete item.yPct;
            item.positioned = false;
        }
        item.scale = legacyScale;
        item.unifiedCoords = true;
        item.coordVersion = 2;
        delete item.x;
        delete item.y;
        delete item.offsetX;
        delete item.offsetY;
        delete item.baseVw;
        delete item.baseVh;
        delete item.width;
        delete item.height;
        delete item.left;
        delete item.top;
        return true;
    };

    Object.values(migratedConfig.layouts).forEach(layout => {
        if (!layout || typeof layout !== "object") return;
        if (migrateItem(layout)) migrated = true;
    });

    let migratedStickers = stickerValue;
    if (Array.isArray(stickerValue)) {
        migratedStickers = stickerValue.map(sticker => {
            if (!sticker || typeof sticker !== "object") return sticker;
            const migratedSticker = { ...sticker };
            if (migrateItem(migratedSticker)) migrated = true;
            return migratedSticker;
        });
    }
    return { config: migratedConfig, stickers: migratedStickers, migrated };
}

const earlyOrStoredConfig = window.__LIQUID_EARLY_CONFIG__ || readJson("liquidConfig", {});
const earlyOrStoredStickers = readJson("liquid_stickers", []);
const hasUnmigratedStickers = Array.isArray(earlyOrStoredStickers) && earlyOrStoredStickers.some(sticker => (
    sticker && typeof sticker === "object" && sticker.coordVersion !== 2
));
const migration = localStorage.getItem("liquidConfig") === null && !hasUnmigratedStickers
    ? { config: earlyOrStoredConfig, stickers: earlyOrStoredStickers, migrated: false }
    : migrateLegacyCoordinates(earlyOrStoredConfig || {}, earlyOrStoredStickers);
const savedConfig = migration.config;
const config = {
    ...DEFAULT_CONFIG,
    ...(savedConfig && typeof savedConfig === "object" ? savedConfig : {}),
    backgroundFrame: { ...DEFAULT_CONFIG.backgroundFrame, ...(savedConfig?.backgroundFrame || {}) },
    layouts: { ...DEFAULT_CONFIG.layouts, ...(savedConfig?.layouts || {}) }
};
config.schemaVersion = 5;
config.unifiedCoords = true;
const legacyBackgroundFrame = savedConfig?.backgroundFrame || {};
config.backgroundFrame = {
    panX: Number.isFinite(Number(legacyBackgroundFrame.panX))
        ? Number(legacyBackgroundFrame.panX)
        : (Number(legacyBackgroundFrame.x) || 0),
    panY: Number.isFinite(Number(legacyBackgroundFrame.panY))
        ? Number(legacyBackgroundFrame.panY)
        : (Number(legacyBackgroundFrame.y) || 0),
    scale: Math.max(0.2, Math.min(5, Number(legacyBackgroundFrame.scale) || 1))
};
if (config.userName === "User" || config.userName === "Usuario") config.userName = "Naxu";
config.favCols = Math.max(1, Math.min(15, Math.floor(Number(config.favCols) || DEFAULT_CONFIG.favCols)));
config.favRows = Math.max(1, Math.min(15, Math.floor(Number(config.favRows) || DEFAULT_CONFIG.favRows)));
if (!["1:1", "16:9"].includes(config.photoAspectRatio)) config.photoAspectRatio = DEFAULT_CONFIG.photoAspectRatio;
if (config.clockColor !== "auto" && !/^#[0-9a-f]{6}$/i.test(config.clockColor)) config.clockColor = DEFAULT_CONFIG.clockColor;
if (!["12h", "24h"].includes(config.clockFormat)) config.clockFormat = DEFAULT_CONFIG.clockFormat;
if (!["solid", "auto"].includes(config.textEffect)) config.textEffect = DEFAULT_CONFIG.textEffect;

const savedBookmarks = readJson("liquid_bookmarks", DEFAULT_BOOKMARKS);
const bookmarks = Array.isArray(savedBookmarks) ? savedBookmarks : [];
const savedPhotos = readJson(PHOTOS_KEY, []);
const photos = Array.isArray(savedPhotos)
    ? savedPhotos.filter(photo => photo && typeof photo === "object" && typeof photo.id === "string")
    : [];
const storedStickers = migration.stickers;
const stickers = Array.isArray(storedStickers) ? storedStickers : [];

function findPhotoById(id) {
    return photos.find(photo => photo.id === id) || null;
}

function layoutSourceForId(id) {
    if (id.startsWith("sticker-")) return stickers.find(sticker => sticker.id === id) || null;
    return findPhotoById(id) || config.layouts[id];
}

function persistLayoutForId(id, layout) {
    if (id.startsWith("sticker-")) {
        const sticker = stickers.find(entry => entry.id === id);
        if (!sticker) return;
        Object.assign(sticker, layout);
        saveStickers();
        return;
    }
    const photo = findPhotoById(id);
    if (photo) {
        Object.assign(photo, layout);
        savePhotos();
        return;
    }
    config.layouts[id] = { ...config.layouts[id], ...layout };
}
if (migration.migrated) {
    try {
        localStorage.setItem("liquid_stickers", JSON.stringify(stickers));
        localStorage.setItem("liquidConfig", JSON.stringify(config));
    } catch (error) {
        console.warn("Could not persist the LiquidTab local-storage migration.", error);
    }
}

const ui = {
    bgLayer: document.getElementById("bg-layer"),
    name: document.getElementById("user-name"),
    currentDate: document.getElementById("current-date"),
    currentTime: document.getElementById("current-time"),
    searchWidget: document.getElementById("search-widget"),
    bigClockWidget: document.getElementById("big-clock-widget"),
    bigClockTime: document.getElementById("big-clock-time"),
    bigClockDate: document.getElementById("big-clock-date"),
    notesDate: document.getElementById("notes-date"),
    notesInput: document.getElementById("notes-input"),
    galleryList: document.getElementById("gallery-list"),
    galleryAdd: document.getElementById("gallery-add"),
    galleryInput: document.getElementById("gallery-input"),
    galleryUrlInput: document.getElementById("gallery-url-input"),
    galleryUrlAdd: document.getElementById("gallery-url-add"),
    settingsBody: document.getElementById("settings-body"),
    livePreview: document.getElementById("live-preview"),
    livePreviewStage: document.getElementById("live-preview-stage"),
    livePreviewName: document.getElementById("live-preview-name"),
    livePreviewDate: document.getElementById("live-preview-date"),
    livePreviewTime: document.getElementById("live-preview-time"),
    livePreviewGrid: document.getElementById("live-preview-grid"),
    livePreviewExtras: document.getElementById("live-preview-extras"),
    bookmarksWidget: document.getElementById("bookmarks-widget"),
    bookmarksGrid: document.getElementById("bookmarks-grid"),
    notesWidget: document.getElementById("notes-widget"),
    githubButton: document.getElementById("github-btn"),
    settingsModal: document.getElementById("settings-modal"),
    settingsButton: document.getElementById("settings-toggle"),
    closeSettings: document.getElementById("close-settings"),
    language: document.getElementById("language-select"),
    textEffect: document.getElementById("text-effect-select"),
    textColor: document.getElementById("color-picker"),
    clockColor: document.getElementById("clock-color-picker"),
    clockColorMode: document.getElementById("clock-color-mode"),
    clockFormat: document.getElementById("clock-format-select"),
    cardColor: document.getElementById("card-color-picker"),
    cardOpacity: document.getElementById("card-opacity"),
    breathe: document.getElementById("toggle-breathe"),
    showBookmarks: document.getElementById("toggle-bookmarks"),
    showWelcome: document.getElementById("toggle-welcome"),
    showWelcomeDateTime: document.getElementById("toggle-welcome-date-time"),
    showSearchBar: document.getElementById("toggle-search-bar"),
    showBigClock: document.getElementById("toggle-big-clock"),
    showBigClockDate: document.getElementById("toggle-big-clock-date"),
    favCols: document.getElementById("fav-cols"),
    favRows: document.getElementById("fav-rows"),
    showNotes: document.getElementById("toggle-notes"),
    showPhoto: document.getElementById("toggle-photo"),
    showGithub: document.getElementById("toggle-github"),
    dimmer: document.getElementById("bg-dimmer"),
    bgMovement: document.getElementById("toggle-bg-movement"),
    backgroundInput: document.getElementById("background-input"),
    removeBackground: document.getElementById("remove-background"),
    editButton: document.getElementById("btn-edit-mode"),
    editToolbar: document.getElementById("edit-toolbar"),
    saveLayout: document.getElementById("save-layout"),
    cancelLayout: document.getElementById("cancel-layout"),
    stickerInput: document.getElementById("sticker-input"),
    resetButton: document.getElementById("reset-config"),
    frameModal: document.getElementById("frame-modal"),
    framePreview: document.getElementById("frame-preview"),
    frameImage: document.getElementById("frame-image"),
    frameVideo: document.getElementById("frame-video"),
    frameZoom: document.getElementById("frame-zoom"),
    applyBackground: document.getElementById("apply-background"),
    cancelFrame: document.getElementById("cancel-frame"),
    cancelFrameButton: document.getElementById("cancel-frame-button"),
    bookmarkModal: document.getElementById("bookmark-modal"),
    bookmarkTitle: document.getElementById("bm-title"),
    bookmarkUrl: document.getElementById("bm-url"),
    bookmarkSave: document.getElementById("bm-save"),
    bookmarkDelete: document.getElementById("bm-delete"),
    bookmarkCancel: document.getElementById("bm-cancel"),
    bookmarkClose: document.getElementById("close-bookmark"),
    layerMenu: document.getElementById("layer-menu"),
    layerDelete: document.querySelector('[data-layer-action="delete"]'),
    liveRegion: document.getElementById("live-region")
};

const objectUrls = new Map();
const elementLayouts = new WeakMap();
const stickerAlphaCache = new WeakMap();
const stickerAlphaPending = new WeakSet();
const stickerAlphaRequests = new Map();
const stickerPassThroughPointers = new Map();
let stickerAlphaWorker = null;
let stickerAlphaRequestId = 0;
let isEditMode = false;
let draftLayout = null;
let editSnapshots = null;
let activeBookmarkIndex = null;
let activeLayerItem = null;
let pendingStickerClick = null;
let pendingBackgroundFile = null;
let pendingFrameUrl = null;
let galleryRatio = "1:1";
let settingsScrollTimer = 0;
let frameDraft = { ...config.backgroundFrame };
let frameDrag = null;
let saveTimer = null;
let adaptiveTextColor = "#f5f5f7";

function t(key) {
    return translations[config.language]?.[key] || translations.es[key] || key;
}

function announce(message) {
    ui.liveRegion.textContent = "";
    requestAnimationFrame(() => { ui.liveRegion.textContent = message; });
}

function saveConfigNow() {
    window.clearTimeout(saveTimer);
    try {
        localStorage.setItem("liquidConfig", JSON.stringify(config));
    } catch (error) {
        console.warn("Could not save LiquidTab preferences.", error);
        announce(t("mediaError"));
    }
}

function scheduleConfigSave() {
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(saveConfigNow, SAVE_DELAY);
}

function saveBookmarks() {
    localStorage.setItem("liquid_bookmarks", JSON.stringify(bookmarks));
}

function saveStickers() {
    localStorage.setItem("liquid_stickers", JSON.stringify(stickers));
}

let databasePromise = null;

function openDatabase() {
    if (databasePromise) return databasePromise;
    databasePromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = () => {
            const database = request.result;
            if (!database.objectStoreNames.contains(ASSET_STORE)) database.createObjectStore(ASSET_STORE);
        };
        request.onsuccess = () => {
            const database = request.result;
            const forget = () => { if (databasePromise) databasePromise = null; };
            database.onversionchange = () => { database.close(); forget(); };
            database.onclose = forget;
            resolve(database);
        };
        request.onerror = () => { databasePromise = null; reject(request.error); };
    });
    return databasePromise;
}

function startTransaction(database, storeName, mode, action) {
    return new Promise((resolve, reject) => {
        if (!database.objectStoreNames.contains(storeName)) {
            resolve(null);
            return;
        }
        const transaction = database.transaction(storeName, mode);
        let result = null;
        try {
            result = action(transaction.objectStore(storeName));
        } catch (error) {
            reject(error);
            return;
        }
        let value;
        if (result && typeof result === "object" && "onsuccess" in result) {
            result.onsuccess = () => { value = result.result; };
            result.onerror = () => reject(result.error);
        }
        transaction.oncomplete = () => resolve(value);
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error || new Error("IndexedDB transaction aborted"));
    });
}

async function runTransaction(storeName, mode, action) {
    const database = await openDatabase();
    return startTransaction(database, storeName, mode, action);
}

async function readAssets(keys) {
    const records = new Map();
    if (!keys.length) return records;
    const database = await openDatabase();
    if (!database.objectStoreNames.contains(ASSET_STORE)) return records;
    await new Promise((resolve, reject) => {
        const transaction = database.transaction(ASSET_STORE, "readonly");
        const store = transaction.objectStore(ASSET_STORE);
        keys.forEach(key => {
            const request = store.get(key);
            request.onsuccess = () => { if (request.result) records.set(key, request.result); };
        });
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error || new Error("IndexedDB transaction aborted"));
    });
    return records;
}

function writeAsset(key, blob, name = "") {
    return runTransaction(ASSET_STORE, "readwrite", store => store.put({
        blob,
        name,
        type: blob.type,
        mimeType: blob.type,
        updatedAt: Date.now()
    }, key));
}

function readAsset(key) {
    return runTransaction(ASSET_STORE, "readonly", store => store.get(key));
}

function deleteAsset(key) {
    return runTransaction(ASSET_STORE, "readwrite", store => store.delete(key));
}

async function readLegacyBackground() {
    try {
        const legacy = await runTransaction("backgrounds", "readonly", store => store.get("current_bg"));
        if (!legacy) return null;
        const blob = legacy.blob instanceof Blob ? legacy.blob : legacy;
        await writeAsset("background", blob, "legacy-background");
        return { blob, type: blob.type };
    } catch (error) {
        console.warn("Could not migrate the saved background.", error);
        return null;
    }
}

async function clearMedia() {
    const database = await openDatabase();
    const stores = [ASSET_STORE, "backgrounds"].filter(name => database.objectStoreNames.contains(name));
    await new Promise((resolve, reject) => {
        if (!stores.length) { resolve(); return; }
        const transaction = database.transaction(stores, "readwrite");
        stores.forEach(name => transaction.objectStore(name).clear());
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
    });
}

function makeObjectUrl(key, blob) {
    const previousUrl = objectUrls.get(key);
    if (previousUrl) URL.revokeObjectURL(previousUrl);
    const nextUrl = URL.createObjectURL(blob);
    objectUrls.set(key, nextUrl);
    return nextUrl;
}

function releaseObjectUrl(key) {
    const url = objectUrls.get(key);
    if (url) URL.revokeObjectURL(url);
    objectUrls.delete(key);
}

function updateLanguage() {
    const dictionary = translations[config.language] || translations.es;
    document.documentElement.lang = config.language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const value = dictionary[element.dataset.i18n];
        if (value) element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const value = dictionary[element.dataset.i18nPlaceholder];
        if (value) element.placeholder = value;
    });
}

function setBackgroundPlaceholder(dataUrl, active = false) {
    const isValid = typeof dataUrl === "string"
        && /^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(dataUrl);
    if (isValid) {
        document.documentElement.style.setProperty("--background-placeholder-image", `url("${dataUrl}")`);
    } else {
        document.documentElement.style.removeProperty("--background-placeholder-image");
    }
    document.body.classList.toggle("background-placeholder-active", Boolean(active && isValid));
}

function createBackgroundPlaceholder(media) {
    const sourceWidth = media instanceof HTMLImageElement ? media.naturalWidth : media.videoWidth;
    const sourceHeight = media instanceof HTMLImageElement ? media.naturalHeight : media.videoHeight;
    if (!sourceWidth || !sourceHeight) return "";
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 18;
    const context = canvas.getContext("2d");
    if (!context) return "";
    const scale = Math.max(canvas.width / sourceWidth, canvas.height / sourceHeight);
    const width = sourceWidth * scale;
    const height = sourceHeight * scale;
    try {
        context.drawImage(media, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
        return canvas.toDataURL("image/webp", 0.35);
    } catch (error) {
        console.warn("Could not create a lightweight background placeholder.", error);
        return "";
    }
}

let clockFormatters = null;

function getClockFormatters() {
    const key = `${config.language}|${config.clockFormat}`;
    if (clockFormatters?.key === key) return clockFormatters;
    const locale = config.language === "es" ? "es-MX" : "en-US";
    const is24Hour = config.clockFormat === "24h";
    clockFormatters = {
        key,
        date: new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric" }),
        compactDate: new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short" }),
        time: new Intl.DateTimeFormat(locale, {
            hour: is24Hour ? "2-digit" : "numeric",
            minute: "2-digit",
            hourCycle: is24Hour ? "h23" : "h12"
        }),
        notes: new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" })
    };
    return clockFormatters;
}

function compactDateLabel(now) {
    const parts = getClockFormatters().compactDate.formatToParts(now);
    const pick = type => (parts.find(part => part.type === type)?.value || "").replace(/\.$/, "");
    const capitalize = value => (value ? value.charAt(0).toUpperCase() + value.slice(1) : "");
    return [capitalize(pick("weekday")), pick("day"), capitalize(pick("month"))].filter(Boolean).join(" ");
}

function updateClock() {
    const now = new Date();
    const formatters = getClockFormatters();
    const is24Hour = config.clockFormat === "24h";
    ui.currentDate.textContent = formatters.date.format(now);
    const timeParts = formatters.time.formatToParts(now);
    const hour = timeParts.find(part => part.type === "hour")?.value || "0";
    const minute = timeParts.find(part => part.type === "minute")?.value || "00";
    const dayPeriod = timeParts.find(part => part.type === "dayPeriod")?.value;
    ui.bigClockTime.textContent = `${hour}:${minute}`;
    ui.bigClockDate.textContent = compactDateLabel(now);
    if (ui.livePreviewTime) ui.livePreviewTime.textContent = `${hour}:${minute}`;
    if (ui.livePreviewDate) ui.livePreviewDate.textContent = compactDateLabel(now);
    ui.currentTime.replaceChildren(document.createTextNode(`${hour}:${minute}`));
    if (!is24Hour && dayPeriod) {
        const period = document.createElement("span");
        period.className = "clock-day-period";
        period.textContent = dayPeriod;
        ui.currentTime.append(" ", period);
    }
    ui.notesDate.textContent = formatters.notes.format(now);
}

function syncLivePreviewBackdrop() {
    if (!ui.livePreviewStage) return;
    const media = ui.bgLayer.querySelector(".background-media");
    let dataUrl = "";
    if (media) {
        const width = 480;
        const height = 132;
        const sourceWidth = media instanceof HTMLVideoElement ? media.videoWidth : media.naturalWidth;
        const sourceHeight = media instanceof HTMLVideoElement ? media.videoHeight : media.naturalHeight;
        const ready = media instanceof HTMLVideoElement
            ? media.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA
            : media.complete && sourceWidth > 0;
        if (ready && sourceWidth > 0 && sourceHeight > 0) {
            try {
                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;
                const context = canvas.getContext("2d");
                const cover = Math.max(width / sourceWidth, height / sourceHeight);
                const drawWidth = sourceWidth * cover;
                const drawHeight = sourceHeight * cover;
                context.drawImage(media, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
                dataUrl = canvas.toDataURL("image/webp", 0.72);
            } catch (error) {
                console.warn("Could not capture the background for the live preview.", error);
            }
        }
    }
    if (dataUrl) {
        ui.livePreviewStage.style.backgroundImage = `url("${dataUrl}"), radial-gradient(120% 100% at 50% 0%, #2a2f45 0%, #0b0b0e 70%)`;
    } else {
        ui.livePreviewStage.style.removeProperty("background-image");
    }
}

function renderLivePreviewExtras() {
    if (!ui.livePreviewExtras) return;
    const fragment = document.createDocumentFragment();
    const clamp = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));
    if (config.photoVisible) {
        photos.forEach(photo => {
            const source = photoThumbnailSource(photo);
            if (!source) return;
            const image = document.createElement("img");
            image.className = "live-preview-extra live-preview-extra-photo";
            image.alt = "";
            image.src = source;
            image.style.left = `${clamp(photo.xPct, 2, 92)}%`;
            image.style.top = `${clamp(photo.yPct, 4, 90)}%`;
            image.style.width = `${clamp((Number(photo.baseWidth) || 320) * 0.12, 16, 44)}px`;
            image.style.aspectRatio = photo.aspectRatio === "16:9" ? "16 / 9" : "1 / 1";
            fragment.appendChild(image);
        });
    }
    stickers.forEach(sticker => {
        const source = objectUrls.get(sticker.id);
        if (!source) return;
        const image = document.createElement("img");
        image.className = "live-preview-extra live-preview-extra-sticker";
        image.alt = "";
        image.src = source;
        image.style.left = `${clamp(sticker.xPct, 2, 92)}%`;
        image.style.top = `${clamp(sticker.yPct, 4, 90)}%`;
        image.style.width = `${clamp((Number(sticker.baseWidth) || 140) * (Number(sticker.scale) || 1) * 0.14, 10, 38)}px`;
        fragment.appendChild(image);
    });
    if (config.notesVisible) {
        const note = document.createElement("div");
        note.className = "live-preview-extra live-preview-note";
        note.textContent = (config.notesText || t("notesPlaceholder")).slice(0, 90);
        fragment.appendChild(note);
    }
    ui.livePreviewExtras.replaceChildren(fragment);
}

function renderLivePreview() {
    if (!ui.livePreview || !ui.livePreviewGrid) return;
    ui.livePreviewName.textContent = config.userName || "Naxu";
    ui.livePreview.classList.toggle("hide-welcome", !config.showWelcome);
    ui.livePreview.classList.toggle("hide-search", !config.showSearchBar);
    ui.livePreview.classList.toggle("hide-clock", !config.showBigClock);
    ui.livePreview.classList.toggle("hide-date", !config.showBigClockDate);
    ui.livePreview.classList.toggle("hide-bookmarks", !config.bookmarksVisible);
    const columns = Math.max(1, Math.min(6, Math.floor(Number(config.favCols) || 3)));
    const rows = Math.max(1, Math.min(3, Math.floor(Number(config.favRows) || 3)));
    const cells = columns * rows;
    if (ui.livePreviewGrid.childElementCount !== cells) {
        ui.livePreviewGrid.replaceChildren(...Array.from({ length: cells }, () => {
            const cell = document.createElement("span");
            cell.className = "live-preview-cell";
            return cell;
        }));
    }
    ui.livePreviewGrid.style.gridTemplateColumns = `repeat(${columns}, auto)`;
    ui.livePreviewGrid.style.justifyContent = "center";
    renderLivePreviewExtras();
}

function updateAdaptiveTextColor(media = ui.bgLayer.querySelector(".background-media")) {
    if (!media || (config.textEffect !== "auto" && config.clockColor !== "auto")) return;
    if (media instanceof HTMLImageElement && !media.complete) {
        media.addEventListener("load", () => updateAdaptiveTextColor(media), { once: true });
        return;
    }
    if (media instanceof HTMLVideoElement && media.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
        media.addEventListener("loadeddata", () => updateAdaptiveTextColor(media), { once: true });
        return;
    }
    try {
        const canvas = document.createElement("canvas");
        canvas.width = 16;
        canvas.height = 16;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) return;
        context.drawImage(media, 0, 0, 16, 16);
        const pixels = context.getImageData(0, 0, 16, 16).data;
        let luminance = 0;
        for (let index = 0; index < pixels.length; index += 4) {
            luminance += (0.2126 * pixels[index] + 0.7152 * pixels[index + 1] + 0.0722 * pixels[index + 2]) / 255;
        }
        adaptiveTextColor = luminance / (pixels.length / 4) > 0.5 ? "#111114" : "#ffffff";
    } catch (error) {
        console.warn("Could not sample the background for adaptive text color.", error);
        adaptiveTextColor = "#ffffff";
    }
    applyBigClockColor();
    if (config.textEffect !== "auto") return;
    document.body.classList.toggle("auto-text-dark", adaptiveTextColor === "#ffffff");
    document.body.classList.toggle("auto-text-light", adaptiveTextColor !== "#ffffff");
    document.documentElement.style.setProperty("--text-color", config.textEffect === "auto" ? adaptiveTextColor : config.themeColor);
    applyAdaptiveGlassContrast();
    ui.name.style.color = adaptiveTextColor;
}

function withAlpha(color, alpha) {
    const match = String(color).match(/^#([0-9a-f]{6})$/i);
    if (!match) return color;
    const channels = match[1].match(/../g).map(channel => Number.parseInt(channel, 16));
    return `rgba(${channels.join(", ")}, ${alpha})`;
}

function applyBigClockColor() {
    const color = config.clockColor === "auto" ? adaptiveTextColor : config.clockColor;
    ui.bigClockWidget.style.setProperty("--clock-color", color);
    ui.bigClockWidget.style.setProperty("--clock-color-soft", withAlpha(color, 0.55));
    document.documentElement.style.setProperty("--clock-color", color);
}

function applyAdaptiveGlassContrast() {
    const isAdaptiveLight = config.textEffect === "auto" && adaptiveTextColor !== "#ffffff";
    document.body.classList.toggle("auto-glass-light", isAdaptiveLight);
}

function applyTheme() {
    const textColor = config.textEffect === "auto" ? adaptiveTextColor : config.themeColor;
    const cardColor = config.cardColor || "#ffffff";
    const colorChannels = cardColor.match(/[0-9a-f]{2}/gi)?.map(channel => Number.parseInt(channel, 16)) || [255, 255, 255];
    const textColorChannels = textColor.match(/[0-9a-f]{2}/gi)?.map(channel => Number.parseInt(channel, 16)) || [245, 245, 247];
    document.documentElement.style.setProperty("--text-color", textColor);
    document.documentElement.style.setProperty("--card-color", cardColor);
    document.documentElement.style.setProperty("--card-rgb", colorChannels.join(", "));
    document.documentElement.style.setProperty("--search-placeholder-color", `rgba(${textColorChannels.join(", ")}, 0.65)`);
    document.documentElement.style.setProperty("--card-opacity", String(Number(config.cardOpacity) / 100));
    document.documentElement.style.setProperty("--dimmer-opacity", String(Number(config.dimmerOpacity) / 100));
    setBackgroundPlaceholder(
        config.backgroundPlaceholderDataUrl,
        document.body.classList.contains("background-placeholder-active")
    );
    document.body.classList.toggle("glass-glow", Boolean(config.breatheEnabled));
    document.body.classList.toggle("background-alive", Boolean(config.bgMovementEnabled));
    ui.name.className = "name-heading";
    ui.name.style.color = config.textEffect === "solid" || config.textEffect === "auto" ? textColor : "transparent";
    document.body.classList.toggle("auto-text-dark", config.textEffect === "auto" && adaptiveTextColor === "#ffffff");
    document.body.classList.toggle("auto-text-light", config.textEffect === "auto" && adaptiveTextColor !== "#ffffff");
    applyBigClockColor();
    applyAdaptiveGlassContrast();
    if (config.textEffect === "auto" || config.clockColor === "auto") updateAdaptiveTextColor();
}

function applyVisibility(applyLayouts = true) {
    document.getElementById("welcome-widget").classList.toggle("hidden", !config.showWelcome);
    document.querySelector(".date-line").classList.toggle("hidden", !config.showWelcomeDateTime);
    ui.searchWidget.classList.toggle("hidden", !config.showSearchBar);
    ui.bigClockWidget.classList.toggle("hidden", !config.showBigClock);
    ui.bigClockDate.classList.toggle("hidden", !config.showBigClockDate);
    ui.bookmarksWidget.classList.toggle("hidden", !config.bookmarksVisible);
    ui.notesWidget.classList.toggle("hidden", !config.notesVisible);
    syncPhotoVisibility();
    ui.githubButton.classList.toggle("hidden", !config.githubVisible);
    document.body.classList.remove(
        "boot-hide-welcome",
        "boot-hide-welcome-date",
        "boot-hide-clock-date",
        "boot-hide-search",
        "boot-hide-bookmarks",
        "boot-hide-notes",
        "boot-hide-photo",
        "boot-hide-github"
    );
    if (!isEditMode && applyLayouts) applySavedLayouts();
}

function updateBackgroundPlayback() {
    const video = ui.bgLayer.querySelector("video");
    if (!video) return;
    if (config.bgMovementEnabled && document.visibilityState === "visible") video.play().catch(() => {});
    else video.pause();
}

function syncSegmentedControls() {
    document.querySelectorAll(".segmented[data-segmented]").forEach(group => {
        const select = document.getElementById(group.dataset.segmented);
        if (!select) return;
        group.querySelectorAll("button[data-value]").forEach(button => {
            button.setAttribute("aria-pressed", String(button.dataset.value === select.value));
        });
    });
}

function syncRangeFill(input) {
    const minimum = Number(input.min) || 0;
    const maximum = Number(input.max) || 100;
    const value = Number(input.value) || 0;
    const filled = maximum > minimum ? ((value - minimum) / (maximum - minimum)) * 100 : 0;
    input.style.setProperty("--fill", `${filled}%`);
}

function bindRangeOutput(input) {
    if (!input) return;
    const output = document.createElement("output");
    output.className = "range-value";
    output.setAttribute("for", input.id);
    const update = () => { output.textContent = `${input.value}%`; };
    update();
    input.insertAdjacentElement("afterend", output);
    input.addEventListener("input", update);
}

function bindSettingsLivePreview() {
    const panel = document.querySelector(".settings-panel");
    if (!panel || !ui.settingsModal) return;
    let hideTimer = 0;
    const show = () => {
        window.clearTimeout(hideTimer);
        panel.classList.add("is-previewing");
    };
    const hide = () => {
        window.clearTimeout(hideTimer);
        hideTimer = window.setTimeout(() => panel.classList.remove("is-previewing"), 260);
    };
    ui.settingsModal.querySelectorAll('input[type="range"], input[type="color"]').forEach(input => {
        const isColor = input.type === "color";
        input.addEventListener("pointerdown", () => {
            show();
            if (isColor) panel.classList.add("is-color-picking");
        });
        input.addEventListener("input", () => { show(); hide(); });
        input.addEventListener("change", hide);
        input.addEventListener("focus", () => {
            show();
            if (isColor) panel.classList.add("is-color-picking");
        });
        input.addEventListener("blur", () => {
            hide();
            panel.classList.remove("is-color-picking");
        });
    });
    document.addEventListener("pointerdown", event => {
        if (!event.target.closest?.('input[type="color"]')) panel.classList.remove("is-color-picking");
    }, true);
    ui.settingsModal.addEventListener("pointerup", hide);
    ui.settingsModal.addEventListener("pointercancel", hide);
    [ui.cardOpacity, ui.dimmer].forEach(bindRangeOutput);
}

function activateSettingsTab(name) {
    document.querySelectorAll("[data-settings-tab]").forEach(tab => {
        const active = tab.dataset.settingsTab === name;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-settings-pane]").forEach(pane => {
        pane.classList.toggle("is-active", pane.dataset.settingsPane === name);
    });
    ui.livePreview?.classList.toggle("hidden", name === "gallery");
    if (ui.settingsBody) ui.settingsBody.scrollTop = 0;
}

function applyConfig({ applyLayouts = true } = {}) {
    updateLanguage();
    applyTheme();
    applyVisibility(applyLayouts);
    ui.name.textContent = config.userName || "Naxu";
    ui.name.dataset.text = ui.name.textContent;
    ui.notesInput.value = config.notesText || "";
    ui.language.value = config.language;
    ui.textEffect.value = config.textEffect;
    ui.textColor.value = config.themeColor;
    ui.clockColorMode.value = config.clockColor === "auto" ? "auto" : "custom";
    ui.clockColor.value = config.clockColor === "auto" ? DEFAULT_CONFIG.clockColor : config.clockColor;
    ui.clockFormat.value = config.clockFormat;
    ui.cardColor.value = config.cardColor || "#ffffff";
    ui.cardOpacity.value = config.cardOpacity;
    ui.dimmer.value = config.dimmerOpacity;
    ui.breathe.checked = Boolean(config.breatheEnabled);
    ui.showWelcome.checked = Boolean(config.showWelcome);
    ui.showWelcomeDateTime.checked = Boolean(config.showWelcomeDateTime);
    ui.showSearchBar.checked = Boolean(config.showSearchBar);
    ui.showBigClock.checked = Boolean(config.showBigClock);
    ui.showBigClockDate.checked = Boolean(config.showBigClockDate);
    ui.showBookmarks.checked = Boolean(config.bookmarksVisible);
    ui.favCols.value = String(config.favCols);
    ui.favRows.value = String(config.favRows);
    ui.showNotes.checked = Boolean(config.notesVisible);
    ui.showPhoto.checked = Boolean(config.photoVisible);
    ui.showGithub.checked = Boolean(config.githubVisible);
    ui.bgMovement.checked = Boolean(config.bgMovementEnabled);
    updateBackgroundPlayback();
    updateClock();
    renderLivePreview();
    syncSegmentedControls();
    [ui.cardOpacity, ui.dimmer].forEach(syncRangeFill);
    renderGallery();
}

function photoSize(aspectRatio) {
    return { width: 320, height: aspectRatio === "1:1" ? 320 : 180 };
}

function photoElementFor(id) {
    return document.querySelector(`.photo-item[data-item-id="${id}"]`);
}

function photoThumbnailSource(photo) {
    if (photo.url) return photo.url;
    return objectUrls.get(photo.assetKey || photo.id) || "";
}

function syncPhotoVisibility(item = null) {
    const targets = item ? [item] : Array.from(document.querySelectorAll(".photo-item"));
    targets.forEach(node => node.classList.toggle("hidden", !config.photoVisible));
}

function savePhotos() {
    try {
        localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
    } catch (error) {
        console.warn("Could not save the LiquidTab photo widgets.", error);
    }
}

function nextPhotoPlacement(index) {
    return { xPct: 58 + (index % 3) * 8, yPct: 28 + (index % 4) * 11 };
}

function normalizeImageUrl(value) {
    const raw = String(value || "").trim();
    if (!raw) throw new Error("Empty image URL");
    const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const url = new URL(candidate);
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname) throw new Error("Invalid image URL");
    return url.href;
}

function probeImage(source) {
    return new Promise((resolve, reject) => {
        const probe = new Image();
        probe.onload = () => resolve();
        probe.onerror = () => reject(new Error("Image could not be loaded"));
        probe.src = source;
    });
}

function markMediaReady(item, image) {
    const reveal = () => item.classList.add("is-ready");
    if (!image.src) { reveal(); return; }
    if (typeof image.decode === "function") {
        image.decode().then(reveal, reveal);
    } else {
        image.addEventListener("load", reveal, { once: true });
        image.addEventListener("error", reveal, { once: true });
    }
}

function renderPhotoElement(photo, record) {
    const previous = photoElementFor(photo.id);
    if (previous) previous.remove();
    const item = document.createElement("figure");
    item.className = "canvas-item photo-item";
    item.dataset.itemId = photo.id;
    item.dataset.aspect = PHOTO_RATIOS.includes(photo.aspectRatio) ? photo.aspectRatio : "1:1";
    item.classList.toggle("hidden", !config.photoVisible);
    const image = document.createElement("img");
    image.alt = "";
    image.decoding = "async";
    image.draggable = false;
    if (photo.url) {
        image.src = photo.url;
    } else if (record?.blob) {
        image.src = makeObjectUrl(photo.assetKey || photo.id, record.blob);
    }
    image.addEventListener("error", () => item.classList.add("photo-item-broken"), { once: true });
    image.addEventListener("load", () => item.classList.remove("photo-item-broken"), { once: true });
    item.appendChild(image);
    document.getElementById("canvas").appendChild(item);
    markMediaReady(item, image);
    applySavedLayout(item, photo);
    wireCanvasItem(item);
    if (isEditMode) {
        registerDraftItem(item);
        item.classList.add("editable-item");
        attachResizeHandles(item);
    }
    return item;
}

function addPhotoWidget(photo, record = null) {
    photos.push(photo);
    savePhotos();
    renderPhotoElement(photo, record);
    renderGallery();
    announce(t("photoAdded"));
    return photo;
}

async function addPhotoFromFile(file) {
    if (getSupportedKind(file, true) !== "image") { alert(t("unsupportedFile")); return null; }
    if (file.size > 100 * 1024 * 1024) { alert(t("fileTooLarge")); return null; }
    const id = `photo-${crypto.randomUUID()}`;
    const size = photoSize(galleryRatio);
    const placement = nextPhotoPlacement(photos.length);
    const photo = {
        id,
        assetKey: id,
        url: "",
        name: file.name,
        aspectRatio: galleryRatio,
        xPct: placement.xPct,
        yPct: placement.yPct,
        scale: 1,
        z: 200 + photos.length,
        baseWidth: size.width,
        baseHeight: size.height,
        unifiedCoords: true,
        coordVersion: 2,
        positioned: true
    };
    try {
        await writeAsset(id, file, file.name);
        return addPhotoWidget(photo, { blob: file });
    } catch (error) {
        console.error("Could not save a photo widget.", error);
        alert(t("mediaError"));
        return null;
    }
}

async function addPhotoFromUrl(value) {
    let url;
    try {
        url = normalizeImageUrl(value);
    } catch {
        alert(t("invalidUrl"));
        return null;
    }
    try {
        await probeImage(url);
    } catch {
        alert(t("invalidImage"));
        return null;
    }
    const size = photoSize(galleryRatio);
    const placement = nextPhotoPlacement(photos.length);
    const photo = {
        id: `photo-${crypto.randomUUID()}`,
        assetKey: "",
        url,
        name: new URL(url).hostname,
        aspectRatio: galleryRatio,
        xPct: placement.xPct,
        yPct: placement.yPct,
        scale: 1,
        z: 200 + photos.length,
        baseWidth: size.width,
        baseHeight: size.height,
        unifiedCoords: true,
        coordVersion: 2,
        positioned: true
    };
    return addPhotoWidget(photo);
}

async function removePhotoWidget(id) {
    const index = photos.findIndex(photo => photo.id === id);
    if (index < 0) return;
    const [photo] = photos.splice(index, 1);
    const item = photoElementFor(id);
    if (item) item.remove();
    draftLayout?.delete(id);
    editSnapshots?.delete(id);
    const assetKey = photo.assetKey;
    if (assetKey) {
        releaseObjectUrl(assetKey);
        await deleteAsset(assetKey).catch(error => console.warn("Could not delete a photo asset.", error));
    }
    savePhotos();
    renderGallery();
    announce(t("photoRemoved"));
}

function setPhotoAspectRatio(id, aspectRatio) {
    if (!PHOTO_RATIOS.includes(aspectRatio)) return;
    const photo = photos.find(entry => entry.id === id);
    if (!photo) return;
    const width = Number(photo.baseWidth) > 0 ? Number(photo.baseWidth) : photoSize(photo.aspectRatio).width;
    photo.aspectRatio = aspectRatio;
    photo.baseWidth = width;
    photo.baseHeight = Math.round(width * (aspectRatio === "1:1" ? 1 : 9 / 16));
    galleryRatio = aspectRatio;
    const item = photoElementFor(id);
    if (item) {
        item.dataset.aspect = aspectRatio;
        const draft = isEditMode ? draftLayout?.get(id) : null;
        if (draft) {
            draft.baseWidth = photo.baseWidth;
            draft.baseHeight = photo.baseHeight;
            draft.changed = true;
            applyElementTransform(item, draft);
        } else {
            applySavedLayout(item, photo);
        }
    }
    savePhotos();
    renderGallery();
}

function renderGallery() {
    if (!ui.galleryList) return;
    const fragment = document.createDocumentFragment();
    if (!photos.length) {
        const empty = document.createElement("p");
        empty.className = "gallery-empty";
        empty.textContent = t("galleryEmpty");
        fragment.appendChild(empty);
    }
    photos.forEach(photo => {
        const row = document.createElement("div");
        row.className = "gallery-item";
        row.dataset.galleryId = photo.id;

        const thumb = document.createElement("div");
        thumb.className = "gallery-thumb";
        const source = photoThumbnailSource(photo);
        if (source) {
            const image = document.createElement("img");
            image.alt = "";
            image.decoding = "async";
            image.src = source;
            thumb.appendChild(image);
            markMediaReady(image, image);
        }
        row.appendChild(thumb);

        const meta = document.createElement("div");
        meta.className = "gallery-meta";
        const name = document.createElement("span");
        name.className = "gallery-name";
        name.textContent = photo.name || (photo.url ? new URL(photo.url).hostname : "Foto");
        meta.appendChild(name);

        const segmented = document.createElement("span");
        segmented.className = "segmented";
        segmented.dataset.galleryAspect = photo.id;
        PHOTO_RATIOS.forEach(ratio => {
            const button = document.createElement("button");
            button.type = "button";
            button.dataset.ratio = ratio;
            button.textContent = ratio;
            button.setAttribute("aria-pressed", String((photo.aspectRatio || "1:1") === ratio));
            segmented.appendChild(button);
        });
        meta.appendChild(segmented);
        row.appendChild(meta);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "gallery-delete";
        remove.dataset.galleryDelete = photo.id;
        remove.setAttribute("aria-label", t("galleryDelete"));
        remove.textContent = "×";
        row.appendChild(remove);

        fragment.appendChild(row);
    });
    ui.galleryList.replaceChildren(fragment);
    renderLivePreviewExtras();
}

function migrateLegacyPhoto(records) {
    if (photos.length) return;
    const legacy = records.get("photo");
    if (!legacy?.blob) return;
    const legacyLayout = config.layouts.photo || {};
    const aspectRatio = PHOTO_RATIOS.includes(config.photoAspectRatio) ? config.photoAspectRatio : "16:9";
    const size = photoSize(aspectRatio);
    photos.push({
        id: `photo-${crypto.randomUUID()}`,
        assetKey: "photo",
        url: "",
        name: legacy.name || "Foto",
        aspectRatio,
        xPct: Number.isFinite(Number(legacyLayout.xPct)) ? Number(legacyLayout.xPct) : 46,
        yPct: Number.isFinite(Number(legacyLayout.yPct)) ? Number(legacyLayout.yPct) : 50,
        scale: Math.max(0.25, Number(legacyLayout.scale) || 1),
        z: Number(legacyLayout.z) || 200,
        baseWidth: Number(legacyLayout.baseWidth) > 0 ? Number(legacyLayout.baseWidth) : size.width,
        baseHeight: Number(legacyLayout.baseHeight) > 0 ? Number(legacyLayout.baseHeight) : size.height,
        unifiedCoords: true,
        coordVersion: 2,
        positioned: true
    });
    savePhotos();
}

function setBackgroundFrame(media, frame) {
    const panX = Number(frame.panX) || 0;
    const panY = Number(frame.panY) || 0;
    const scale = Math.max(0.2, Math.min(5, Number(frame.scale) || 1));
    media.style.transform = `translate3d(${panX * 100}%, ${panY * 100}%, 0) scale(${scale})`;
}

async function showBackground(blob, type = blob?.type || "") {
    const current = ui.bgLayer.firstElementChild;
    if (current) current.remove();
    releaseObjectUrl("background");
    if (!blob) {
        const hadPlaceholder = Boolean(config.backgroundPlaceholderDataUrl);
        config.backgroundPlaceholderDataUrl = "";
        setBackgroundPlaceholder("", false);
        if (hadPlaceholder) scheduleConfigSave();
        if (config.clockColor === "auto") {
            adaptiveTextColor = "#ffffff";
            applyBigClockColor();
        }
        return;
    }

    const isVideo = type.startsWith("video/") || blob.type.startsWith("video/");
    const media = document.createElement(isVideo ? "video" : "img");
    media.className = "background-media";
    media.setAttribute("aria-hidden", "true");
    if (isVideo) {
        media.muted = true;
        media.loop = true;
        media.playsInline = true;
        media.autoplay = true;
    } else {
        media.alt = "";
        media.decoding = "async";
    }
    media.src = makeObjectUrl("background", blob);
    setBackgroundFrame(media, config.backgroundFrame);
    setBackgroundPlaceholder(config.backgroundPlaceholderDataUrl, true);
    const motionLayer = document.createElement("div");
    motionLayer.className = "background-motion";
    motionLayer.appendChild(media);
    ui.bgLayer.replaceChildren(motionLayer);
    if (isVideo) {
        media.pause();
        await new Promise(resolve => {
            if (media.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
                resolve();
                return;
            }
            media.addEventListener("loadeddata", resolve, { once: true });
            media.addEventListener("error", resolve, { once: true });
        });
        updateBackgroundPlayback();
    } else if (typeof media.decode === "function") {
        await media.decode().catch(error => {
            console.warn("Could not decode the saved background image.", error);
        });
    }
    if (!config.backgroundPlaceholderDataUrl) {
        config.backgroundPlaceholderDataUrl = createBackgroundPlaceholder(media);
        if (config.backgroundPlaceholderDataUrl) scheduleConfigSave();
    }
    setBackgroundPlaceholder(config.backgroundPlaceholderDataUrl, false);
    if (config.textEffect === "auto" || config.clockColor === "auto") updateAdaptiveTextColor(media);
}

async function loadBackground(record) {
    if (record?.blob) {
        await showBackground(record.blob, record.mimeType || record.type || record.blob.type);
        return;
    }
    const legacy = await readLegacyBackground();
    if (legacy?.blob) await showBackground(legacy.blob, legacy.type);
    else await showBackground(null);
}

function getSupportedKind(file, includePhoto = false) {
    const mime = file.type.toLowerCase();
    const extension = file.name.split(".").pop().toLowerCase();
    const imageTypes = ["image/png", "image/jpeg", "image/webp", "image/gif"];
    const videoTypes = ["video/mp4", "video/webm"];
    if (imageTypes.includes(mime) || (!mime && ["png", "jpg", "jpeg", "webp", "gif"].includes(extension))) return "image";
    if (!includePhoto && (videoTypes.includes(mime) || (!mime && ["mp4", "webm"].includes(extension)))) return "video";
    return null;
}

function setPreviewTransform() {
    const transform = `translate3d(${frameDraft.panX * 100}%, ${frameDraft.panY * 100}%, 0) scale(${frameDraft.scale})`;
    ui.frameImage.style.transform = transform;
    ui.frameVideo.style.transform = transform;
}

function releaseFramePreview() {
    ui.frameVideo.pause();
    ui.frameVideo.removeAttribute("src");
    ui.frameVideo.load();
    ui.frameImage.removeAttribute("src");
    ui.frameImage.classList.add("hidden");
    ui.frameVideo.classList.add("hidden");
    if (pendingFrameUrl) URL.revokeObjectURL(pendingFrameUrl);
    pendingFrameUrl = null;
    pendingBackgroundFile = null;
    ui.frameModal.classList.add("hidden");
}

function openFramePreview(file) {
    const kind = getSupportedKind(file);
    if (!kind) { alert(t("unsupportedFile")); return; }
    if (file.size > 100 * 1024 * 1024) { alert(t("fileTooLarge")); return; }
    pendingBackgroundFile = file;
    frameDraft = { panX: 0, panY: 0, scale: 1 };
    pendingFrameUrl = URL.createObjectURL(file);
    const ratio = window.innerWidth / window.innerHeight;
    ui.framePreview.style.aspectRatio = `${window.innerWidth} / ${window.innerHeight}`;
    ui.framePreview.style.width = `${Math.min(window.innerWidth * 0.88, window.innerHeight * 0.76 * ratio)}px`;
    ui.frameZoom.value = String(Math.round(frameDraft.scale * 100));
    if (kind === "video") {
        ui.frameImage.classList.add("hidden");
        ui.frameVideo.classList.remove("hidden");
        ui.frameVideo.autoplay = true;
        ui.frameVideo.loop = true;
        ui.frameVideo.muted = true;
        ui.frameVideo.playsInline = true;
        ui.frameVideo.src = pendingFrameUrl;
        const playPreview = () => ui.frameVideo.play().catch(() => {});
        if (ui.frameVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) playPreview();
        else ui.frameVideo.addEventListener("loadeddata", playPreview, { once: true });
    } else {
        ui.frameVideo.classList.add("hidden");
        ui.frameVideo.pause();
        ui.frameImage.classList.remove("hidden");
        ui.frameImage.src = pendingFrameUrl;
    }
    setPreviewTransform();
    ui.settingsModal.classList.add("hidden");
    ui.frameModal.classList.remove("hidden");
}

async function applyBackgroundFile() {
    if (!pendingBackgroundFile) return;
    try {
        const previewMedia = ui.frameVideo.classList.contains("hidden") ? ui.frameImage : ui.frameVideo;
        const placeholderDataUrl = createBackgroundPlaceholder(previewMedia);
        await writeAsset("background", pendingBackgroundFile, pendingBackgroundFile.name);
        config.backgroundPlaceholderDataUrl = placeholderDataUrl;
        config.backgroundFrame = { ...frameDraft };
        saveConfigNow();
        setBackgroundPlaceholder(config.backgroundPlaceholderDataUrl, true);
        const blob = pendingBackgroundFile;
        await showBackground(blob, blob.type);
        releaseFramePreview();
    } catch (error) {
        console.error("Could not save the selected background.", error);
        alert(t("mediaError"));
    }
}

function updateBookmarkButton(button, bookmark, index) {
    button.className = `bookmark-tile${bookmark ? " has-bookmark" : " empty-bookmark"}`;
    button.type = "button";
    button.setAttribute("aria-label", bookmark ? `${bookmark.title}, ${bookmark.url}` : `${t("saveLabel")} ${index + 1}`);
    const icon = document.createElement("span");
    icon.className = "bookmark-icon";
    const glyph = document.createElement("span");
    glyph.className = "bookmark-glyph";
    glyph.textContent = bookmark ? (bookmark.title.trim().charAt(0).toUpperCase() || "•") : "+";
    icon.appendChild(glyph);
    if (bookmark) addBookmarkFavicon(icon, bookmark.url);
    button.appendChild(icon);
}

function addBookmarkFavicon(icon, bookmarkUrl) {
    const pageUrl = new URL(bookmarkUrl);
    const domain = pageUrl.hostname;
    const fallbackUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
    const chromeRuntime = globalThis.chrome?.runtime;
    const canUseChromeFavicon = typeof chromeRuntime?.getURL === "function";
    const faviconUrl = canUseChromeFavicon
        ? chromeRuntime.getURL(`/_favicon/?pageUrl=${encodeURIComponent(pageUrl.href)}&size=64`)
        : fallbackUrl;
    let usingFallback = !canUseChromeFavicon;
    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";
    image.onerror = () => {
        if (!usingFallback) {
            usingFallback = true;
            image.src = fallbackUrl;
        } else {
            image.remove();
        }
    };
    image.src = faviconUrl;
    icon.appendChild(image);
}

function renderBookmarks() {
    const capacity = config.favCols * config.favRows;
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < capacity; index += 1) {
        const bookmark = bookmarks[index];
        const button = document.createElement("button");
        updateBookmarkButton(button, bookmark, index);
        if (bookmark) {
            button.addEventListener("click", () => {
                if (isEditMode) openBookmarkDialog(index);
                else window.location.assign(bookmark.url);
            });
            button.addEventListener("contextmenu", event => {
                if (isEditMode) return;
                event.preventDefault();
                openBookmarkDialog(index);
            });
        } else {
            button.addEventListener("click", () => openBookmarkDialog(index));
        }
        fragment.appendChild(button);
    }
    ui.bookmarksGrid.replaceChildren(fragment);
    document.documentElement.style.setProperty("--fav-cols", String(config.favCols));
    document.documentElement.style.setProperty("--fav-rows", String(config.favRows));
    ui.bookmarksGrid.style.setProperty("--fav-cols", String(config.favCols));
    ui.bookmarksGrid.style.setProperty("--fav-rows", String(config.favRows));
}

function refreshBookmarkGridSize() {
    const item = ui.bookmarksWidget;
    const layout = getItemLayout(item);
    applyElementTransform(item, layout);
}

function normalizeBookmarkUrl(value) {
    const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    const url = new URL(candidate);
    if (!(["http:", "https:"].includes(url.protocol)) || !url.hostname) throw new Error("Invalid bookmark URL");
    return url.href;
}

function openBookmarkDialog(index) {
    activeBookmarkIndex = index;
    const bookmark = bookmarks[index];
    ui.bookmarkTitle.value = bookmark?.title || "";
    ui.bookmarkUrl.value = bookmark?.url || "";
    ui.bookmarkDelete.classList.toggle("hidden", !bookmark);
    ui.bookmarkModal.classList.remove("hidden");
    ui.bookmarkTitle.focus();
}

function closeBookmarkDialog() {
    ui.bookmarkModal.classList.add("hidden");
    activeBookmarkIndex = null;
}

function getStoredLayout(item) {
    return layoutSourceForId(item.dataset.itemId);
}

function getItemLayout(item) {
    const id = item.dataset.itemId;
    const draft = isEditMode ? draftLayout?.get(id) : null;
    if (draft) return draft;
    const cached = elementLayouts.get(item);
    if (cached) return cached;

    const stored = getStoredLayout(item) || {};
    const rect = item.getBoundingClientRect();
    const layout = {
        xPct: Number.isFinite(Number(stored.xPct)) ? Number(stored.xPct) : rect.left / window.innerWidth * 100,
        yPct: Number.isFinite(Number(stored.yPct)) ? Number(stored.yPct) : yPositionToPercent(rect.top),
        scale: Math.max(0.25, Number(stored.scale) || 1),
        z: Number(stored.z) || Number(getComputedStyle(item).zIndex) || 10,
        unifiedCoords: true,
        coordVersion: 2,
        positioned: stored.positioned !== false
    };
    if (Number(stored.baseWidth) > 0) layout.baseWidth = Number(stored.baseWidth);
    if (Number(stored.baseHeight) > 0) layout.baseHeight = Number(stored.baseHeight);
    elementLayouts.set(item, layout);
    return layout;
}

function applyElementTransform(el, item) {
    const xPct = Number.isFinite(Number(item.xPct)) ? Number(item.xPct) : 0;
    const yPct = Number.isFinite(Number(item.yPct)) ? Number(item.yPct) : 0;
    const scale = Math.max(0.25, Number(item.scale) || 1);
    const viewportScale = getViewportScale();
    const baseWidth = Number(item.baseWidth) || 0;
    const baseHeight = Number(item.baseHeight) || baseWidth;
    el.style.position = "fixed";
    el.style.left = `${xPct}%`;
    el.style.top = `${window.innerHeight / 2 + ((yPct - 50) / 100) * window.innerHeight * viewportScale}px`;
    el.style.right = "auto";
    el.style.bottom = "auto";
    el.style.transformOrigin = "top left";
    if (el.classList.contains("sticker-item") && baseWidth > 0) {
        // Fold the user scale into the layout size so the bitmap is decoded at its
        // final resolution instead of being upscaled from a small composited layer.
        el.style.width = `${baseWidth * scale}px`;
        el.style.height = `${baseHeight * scale}px`;
        el.style.transform = `scale(${viewportScale})`;
    } else {
        el.style.transform = `scale(${scale * viewportScale})`;
        if (baseWidth > 0) el.style.width = `${baseWidth}px`;
        if (Number(item.baseHeight) > 0) el.style.height = `${Number(item.baseHeight)}px`;
    }
    el.style.zIndex = String(Number(item.z) || 10);
    el.dataset.xPct = String(xPct);
    el.dataset.yPct = String(yPct);
    el.dataset.scale = String(scale);
    el.dataset.positioned = String(item.positioned !== false);
    el.classList.toggle("bookmark-layout-fixed", el.dataset.itemId === "bookmarks");
}

function applySavedLayout(item, layout, fallbackRect = null, measure = true) {
    const source = layout && typeof layout === "object" ? layout : {};
    if (Number(source.baseWidth) > 0) item.style.width = `${Number(source.baseWidth)}px`;
    if (Number(source.baseHeight) > 0) item.style.height = `${Number(source.baseHeight)}px`;
    const previous = elementLayouts.get(item);
    const rect = fallbackRect || item.getBoundingClientRect();
    const resolved = {
        xPct: Number.isFinite(Number(source.xPct)) ? Number(source.xPct)
            : previous?.xPct ?? rect.left / window.innerWidth * 100,
        yPct: Number.isFinite(Number(source.yPct)) ? Number(source.yPct)
            : previous?.yPct ?? rect.top / window.innerHeight * 100,
        scale: Math.max(0.25, Number(source.scale) || previous?.scale || 1),
        z: Number(source.z) || 10,
        unifiedCoords: true,
        coordVersion: 2,
        positioned: source.positioned !== false
    };
    if (!Number.isFinite(Number(source.yPct)) && !previous) {
        resolved.yPct = yPositionToPercent(rect.top);
    }
    if (Number(source.baseWidth) > 0) resolved.baseWidth = Number(source.baseWidth);
    if (Number(source.baseHeight) > 0) resolved.baseHeight = Number(source.baseHeight);
    elementLayouts.set(item, resolved);
    applyElementTransform(item, resolved);
    if (measure) storeMeasuredSize(item);
}

function storeMeasuredSize(item) {
    const appliedRect = item.getBoundingClientRect();
    item.dataset.width = String(appliedRect.width);
    item.dataset.height = String(appliedRect.height);
}

function attachResizeHandles(item) {
    if (item.querySelector(".resize-handle")) return;
    ["nw", "ne", "sw", "se"].forEach(position => {
        const handle = document.createElement("button");
        handle.type = "button";
        handle.className = `resize-handle resize-${position}`;
        handle.dataset.resize = position;
        handle.setAttribute("aria-label", "Resize widget");
        handle.addEventListener("pointerdown", event => event.stopPropagation());
        handle.addEventListener("mousedown", event => event.stopPropagation());
        item.appendChild(handle);
    });
}

function persistItemLayout(item) {
    const layout = getItemLayout(item);
    const id = item.dataset.itemId;
    layout.z = Number(item.style.zIndex) || layout.z;
    if (isEditMode && draftLayout) {
        const draft = draftLayout.get(id);
        if (draft) {
            const previousZ = draft.z;
            draft.z = layout.z;
            draft.scale = layout.scale || draft.scale || 1;
            draft.xPct = layout.xPct;
            draft.yPct = layout.yPct;
            draft.positioned = true;
            draft.changed ||= draft.z !== previousZ;
            draft.layerChanged ||= item.dataset.layerChanged === "true";
        }
        delete item.dataset.layoutDirty;
        return;
    }

    if (id.startsWith("sticker-")) {
        const sticker = stickers.find(entry => entry.id === id);
        if (sticker) sticker.z = layout.z;
        saveStickers();
    } else {
        persistLayoutForId(id, { z: layout.z });
        scheduleConfigSave();
    }
    delete item.dataset.layoutDirty;
}

function wireCanvasItem(item) {
    if (item.dataset.editWired) return;
    item.dataset.editWired = "true";
    item.addEventListener("pointerdown", event => {
        if (!isEditMode || event.button !== 0) return;
        const resizeHandle = event.target.closest(".resize-handle");
        if (!resizeHandle && event.target.closest('input, textarea, button, a, [contenteditable="true"]')) return;
        event.preventDefault();
        item.setPointerCapture(event.pointerId);
        const startX = event.clientX;
        const startY = event.clientY;
        const draft = draftLayout.get(item.dataset.itemId);
        if (!draft) return;
        const initialXPct = draft.xPct;
        const initialYPct = draft.yPct;
        const initialScale = draft.scale;
        const direction = resizeHandle?.dataset.resize;
        item.classList.add("is-moving");
        const move = moveEvent => {
            if (direction) {
                const horizontal = moveEvent.clientX - startX;
                const vertical = moveEvent.clientY - startY;
                const signedDelta = (horizontal * (direction.includes("e") ? 1 : -1)
                    + vertical * (direction.includes("s") ? 1 : -1)) / 300;
                draft.scale = Math.max(0.25, initialScale * (1 + signedDelta));
                draft.changed ||= draft.scale !== initialScale;
            } else {
                draft.xPct = initialXPct + ((moveEvent.clientX - startX) / window.innerWidth) * 100;
                draft.yPct = initialYPct
                    + ((moveEvent.clientY - startY) / (window.innerHeight * getViewportScale())) * 100;
                draft.changed ||= draft.xPct !== initialXPct || draft.yPct !== initialYPct;
            }
            draft.positioned = true;
            applyElementTransform(item, draft);
            item.dataset.layoutDirty = "true";
            persistItemLayout(item);
        };
        const finish = () => {
            item.removeEventListener("pointermove", move);
            item.removeEventListener("pointerup", finish);
            item.removeEventListener("pointercancel", finish);
            item.classList.remove("is-moving");
        };
        item.addEventListener("pointermove", move);
        item.addEventListener("pointerup", finish, { once: true });
        item.addEventListener("pointercancel", finish, { once: true });
    }, true);
    item.addEventListener("wheel", event => {
        if (!isEditMode || event.target.closest("input, textarea")) return;
        event.preventDefault();
        const factor = event.deltaY < 0 ? 1.08 : 0.92;
        const draft = draftLayout.get(item.dataset.itemId);
        if (!draft) return;
        draft.scale = Math.max(0.25, draft.scale * factor);
        draft.changed = true;
        applyElementTransform(item, draft);
        item.dataset.layoutDirty = "true";
        persistItemLayout(item);
    }, { passive: false });
}

function captureEditSnapshot(item) {
    const dataset = {};
    ["xPct", "yPct", "width", "height", "scale", "positioned", "layoutDirty", "sizeChanged", "positionChanged", "layerChanged"]
        .forEach(key => { dataset[key] = item.dataset[key]; });
    editSnapshots.set(item.dataset.itemId, {
        style: item.getAttribute("style"),
        layout: { ...getItemLayout(item) },
        bookmarkFixed: item.classList.contains("bookmark-layout-fixed"),
        dataset
    });
}

function registerDraftItem(item) {
    if (!draftLayout || !editSnapshots) return;
    const id = item.dataset.itemId;
    const saved = getItemLayout(item);
    captureEditSnapshot(item);
    draftLayout.set(id, {
        ...saved,
        changed: false,
        positionChanged: false,
        layerChanged: false
    });
}

function enterEditMode() {
    if (isEditMode) return;
    const items = Array.from(document.querySelectorAll(".canvas-item:not(.hidden)"));
    draftLayout = new Map();
    editSnapshots = new Map();
    items.forEach(registerDraftItem);
    isEditMode = true;
    document.body.classList.add("editing");
    ui.settingsModal.classList.add("hidden");
    ui.editToolbar.classList.remove("hidden");
    items.forEach(item => {
        applyElementTransform(item, draftLayout.get(item.dataset.itemId));
        item.classList.add("editable-item");
        attachResizeHandles(item);
        wireCanvasItem(item);
    });
}

function commitDraftLayout() {
    let stickersChanged = false;
    draftLayout.forEach((draft, id) => {
        if (!draft.changed) return;
        const layout = {
            xPct: draft.xPct,
            yPct: draft.yPct,
            scale: draft.scale,
            z: draft.z,
            unifiedCoords: true,
            coordVersion: 2,
            positioned: true
        };
        if (Number(draft.baseWidth) > 0) layout.baseWidth = draft.baseWidth;
        if (Number(draft.baseHeight) > 0) layout.baseHeight = draft.baseHeight;
        if (id.startsWith("sticker-")) {
            const sticker = stickers.find(entry => entry.id === id);
            if (sticker) {
                Object.assign(sticker, layout);
                stickersChanged = true;
            }
        } else {
            persistLayoutForId(id, layout);
        }
    });
    if (stickersChanged) saveStickers();
    saveConfigNow();
}

async function persistLayoutToChromeStorage() {
    const storage = globalThis.chrome?.storage?.local;
    if (!storage?.set) return;
    await storage.set({
        liquidConfig: JSON.stringify(config),
        liquid_bookmarks: JSON.stringify(bookmarks),
        liquid_stickers: JSON.stringify(stickers),
        [PHOTOS_KEY]: JSON.stringify(photos)
    });
}

async function exitEditMode(saveDraft) {
    if (!isEditMode) return;
    if (saveDraft) {
        commitDraftLayout();
        try {
            await persistLayoutToChromeStorage();
        } catch (error) {
            console.error("Could not sync the saved layout to chrome.storage.local.", error);
            alert(t("mediaError"));
            return;
        }
    }
    document.body.classList.add("layout-restoring");
    isEditMode = false;
    document.body.classList.remove("editing");
    ui.editToolbar.classList.add("hidden");
    ui.layerMenu.classList.add("hidden");
    document.querySelectorAll(".canvas-item").forEach(item => {
        const id = item.dataset.itemId;
        const snapshot = editSnapshots?.get(id);
        const draft = draftLayout?.get(id);
        const layout = layoutSourceForId(id);
        item.classList.remove("editable-item", "is-moving");
        item.querySelectorAll(".resize-handle").forEach(handle => handle.remove());
        if (!saveDraft || !draft?.changed || !layout) {
            if (snapshot?.style === null || snapshot?.style === undefined) item.removeAttribute("style");
            else item.setAttribute("style", snapshot.style);
            item.classList.toggle("bookmark-layout-fixed", Boolean(snapshot?.bookmarkFixed));
            if (snapshot) {
                elementLayouts.set(item, snapshot.layout);
                Object.entries(snapshot.dataset).forEach(([key, value]) => {
                    if (value === undefined) delete item.dataset[key];
                    else item.dataset[key] = value;
                });
            }
        } else {
            applySavedLayout(item, layout);
        }
        ["layoutDirty", "sizeChanged", "positionChanged", "layerChanged"].forEach(key => delete item.dataset[key]);
    });
    draftLayout = null;
    editSnapshots = null;
    requestAnimationFrame(() => document.body.classList.remove("layout-restoring"));
}

function cancelEditMode() {
    exitEditMode(false);
}

function openLayerMenu(item, event) {
    activeLayerItem = item;
    const canDelete = item.classList.contains("sticker-item");
    ui.layerDelete.classList.toggle("hidden", !canDelete);
    ui.layerMenu.style.left = `${Math.min(event.clientX, window.innerWidth - 190)}px`;
    ui.layerMenu.style.top = `${Math.min(event.clientY, window.innerHeight - 210)}px`;
    ui.layerMenu.classList.remove("hidden");
}

function updateLayer(action) {
    if (!activeLayerItem) return;
    const current = Number(activeLayerItem.style.zIndex) || 10;
    const layers = Array.from(document.querySelectorAll(".canvas-item")).map(item => Number(item.style.zIndex) || 10);
    if (action === "front") activeLayerItem.style.zIndex = String(Math.max(...layers, 10) + 1);
    if (action === "up") activeLayerItem.style.zIndex = String(current + 1);
    if (action === "down") activeLayerItem.style.zIndex = String(Math.max(1, current - 1));
    if (action === "back") activeLayerItem.style.zIndex = "1";
    if (action === "delete" && activeLayerItem.classList.contains("sticker-item")) {
        const id = activeLayerItem.dataset.itemId;
        activeLayerItem.remove();
        draftLayout?.delete(id);
        editSnapshots?.delete(id);
        const index = stickers.findIndex(sticker => sticker.id === id);
        if (index >= 0) stickers.splice(index, 1);
        deleteAsset(id).catch(error => console.warn("Could not delete sticker asset.", error));
        releaseObjectUrl(id);
        saveStickers();
    } else {
        activeLayerItem.dataset.layerChanged = "true";
        persistItemLayout(activeLayerItem);
    }
    ui.layerMenu.classList.add("hidden");
}

async function renderSticker(sticker, blob) {
    const record = blob ? { blob } : await readAsset(sticker.id).catch(() => null);
    if (!record?.blob) return;
    const item = document.createElement("div");
    item.className = "canvas-item sticker-item";
    item.dataset.itemId = sticker.id;
    item.setAttribute("aria-label", sticker.name || "Sticker");
    const image = document.createElement("img");
    image.alt = sticker.name || "Sticker";
    image.decoding = "async";
    const needsAlpha = !sticker.trim;
    if (needsAlpha) {
        image.addEventListener("load", () => cacheStickerAlpha(image, record.blob), { once: true });
    }
    image.src = makeObjectUrl(sticker.id, record.blob);
    if (image.complete && needsAlpha) cacheStickerAlpha(image, record.blob);
    const media = document.createElement("div");
    media.className = "sticker-media";
    media.appendChild(image);
    item.appendChild(media);
    if (sticker.trim) applyStickerCrop(image, sticker.trim);
    document.getElementById("canvas").appendChild(item);
    markMediaReady(item, image);
    const migrateLayout = ["width", "height", "offsetX", "offsetY", "baseVw", "baseVh"].some(key => key in sticker);
    applySavedLayout(item, sticker);
    if (migrateLayout) saveStickers();
    wireCanvasItem(item);
    if (isEditMode) {
        registerDraftItem(item);
        item.classList.add("editable-item");
        attachResizeHandles(item);
    }
}

async function addSticker(file) {
    if (getSupportedKind(file, true) !== "image") { alert(t("unsupportedFile")); return; }
    if (file.size > 100 * 1024 * 1024) { alert(t("fileTooLarge")); return; }
    const id = `sticker-${crypto.randomUUID()}`;
    const sticker = {
        id,
        name: file.name,
        xPct: 56,
        yPct: 26,
        scale: 1,
        baseWidth: 140,
        baseHeight: 140,
        z: 250,
        unifiedCoords: true,
        coordVersion: 2,
        positioned: true
    };
    try {
        await writeAsset(id, file, file.name);
        stickers.push(sticker);
        saveStickers();
        await renderSticker(sticker);
    } catch (error) {
        console.error("Could not save sticker.", error);
        alert(t("mediaError"));
    }
}

function alphaTrimBounds(pixels, width, height) {
    let minX = width;
    let minY = height;
    let maxX = -1;
    let maxY = -1;
    for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
            if (pixels[(y * width + x) * 4 + 3] <= 15) continue;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
        }
    }
    if (maxX < minX || maxY < minY) return null;
    const padding = Math.max(2, Math.round(Math.max(maxX - minX + 1, maxY - minY + 1) * 0.05));
    minX = Math.max(0, minX - padding);
    minY = Math.max(0, minY - padding);
    maxX = Math.min(width - 1, maxX + padding);
    maxY = Math.min(height - 1, maxY + padding);
    return {
        x: minX / width,
        y: minY / height,
        w: (maxX - minX + 1) / width,
        h: (maxY - minY + 1) / height
    };
}

function applyStickerCrop(image, trim) {
    if (!trim) return;
    image.style.position = "absolute";
    image.style.width = `${100 / trim.w}%`;
    image.style.height = `${100 / trim.h}%`;
    image.style.left = `${-trim.x / trim.w * 100}%`;
    image.style.top = `${-trim.y / trim.h * 100}%`;
    image.style.objectFit = "fill";
}

function applyStickerTrim(image, trim) {
    if (!trim) return;
    const item = image.closest(".sticker-item");
    if (!item) return;
    const sticker = stickers.find(entry => entry.id === item.dataset.itemId);
    if (!sticker) return;
    if (sticker.trim) {
        applyStickerCrop(image, sticker.trim);
        return;
    }
    const naturalWidth = image.naturalWidth;
    const naturalHeight = image.naturalHeight;
    if (!naturalWidth || !naturalHeight) return;
    const current = (isEditMode ? draftLayout?.get(sticker.id) : elementLayouts.get(item)) || sticker;
    const width = Number(current.baseWidth) || Number(sticker.baseWidth) || 140;
    const height = Number(current.baseHeight) || Number(sticker.baseHeight) || width;
    const scale = Math.max(0.25, Number(current.scale) || 1);
    const viewportScale = getViewportScale();
    const contain = Math.min(width / naturalWidth, height / naturalHeight);
    const displayedWidth = naturalWidth * contain;
    const displayedHeight = naturalHeight * contain;
    const offsetX = (width - displayedWidth) / 2;
    const offsetY = (height - displayedHeight) / 2;
    const visibleX = offsetX + trim.x * displayedWidth;
    const visibleY = offsetY + trim.y * displayedHeight;
    const visibleWidth = trim.w * displayedWidth;
    const visibleHeight = trim.h * displayedHeight;
    if (visibleWidth < 6 || visibleHeight < 6) return;
    const xPct = Number(current.xPct);
    const yPct = Number(current.yPct);
    const next = {
        baseWidth: visibleWidth,
        baseHeight: visibleHeight,
        xPct: (Number.isFinite(xPct) ? xPct : 50) + (scale * visibleX * viewportScale) / window.innerWidth * 100,
        yPct: (Number.isFinite(yPct) ? yPct : 50) + (scale * visibleY) / window.innerHeight * 100,
        trim: { ...trim }
    };
    Object.assign(sticker, next);
    const draft = isEditMode ? draftLayout?.get(sticker.id) : null;
    if (draft) Object.assign(draft, next, { changed: true });
    saveStickers();
    applyStickerCrop(image, sticker.trim);
    applySavedLayout(item, draft || sticker);
    const snapshot = editSnapshots?.get(sticker.id);
    if (snapshot) {
        snapshot.style = item.getAttribute("style");
        snapshot.layout = { ...(draft || sticker) };
    }
}

function cacheStickerAlpha(image, blob) {
    if (stickerAlphaCache.has(image) || stickerAlphaPending.has(image) || !image.naturalWidth || !image.naturalHeight) return;
    if (!(blob instanceof Blob)) return;
    stickerAlphaPending.add(image);
    let requestId = 0;
    try {
        if (!stickerAlphaWorker) {
            stickerAlphaWorker = new Worker("sticker-alpha-worker.js");
            stickerAlphaWorker.addEventListener("message", event => {
                const request = stickerAlphaRequests.get(event.data.id);
                if (!request) return;
                stickerAlphaRequests.delete(event.data.id);
                stickerAlphaPending.delete(request.image);
                if (event.data.error) {
                    console.warn("Could not cache a sticker alpha map in the worker.", event.data.error);
                    scheduleStickerAlphaFallback(request.image);
                    return;
                }
                stickerAlphaCache.set(request.image, {
                    alpha: new Uint8Array(event.data.alpha),
                    width: event.data.width,
                    height: event.data.height,
                    trim: event.data.trim
                });
                applyStickerTrim(request.image, event.data.trim);
            });
            stickerAlphaWorker.addEventListener("error", event => {
                console.error("Sticker alpha worker failed.", event.message);
                stickerAlphaWorker.terminate();
                stickerAlphaWorker = null;
                stickerAlphaRequests.forEach(request => {
                    stickerAlphaPending.delete(request.image);
                    scheduleStickerAlphaFallback(request.image);
                });
                stickerAlphaRequests.clear();
            });
        }
        requestId = ++stickerAlphaRequestId;
        stickerAlphaRequests.set(requestId, { image });
        stickerAlphaWorker.postMessage({ id: requestId, blob });
    } catch (error) {
        if (requestId) stickerAlphaRequests.delete(requestId);
        stickerAlphaPending.delete(image);
        console.warn("Could not start the sticker alpha worker.", error);
        scheduleStickerAlphaFallback(image);
    }
}

function scheduleStickerAlphaFallback(image) {
    const cache = () => {
        if (stickerAlphaCache.has(image) || !image.naturalWidth || !image.naturalHeight) return;
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) {
            console.warn("Could not create an alpha map for a sticker.");
            return;
        }
        try {
            context.drawImage(image, 0, 0);
            const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
            const trim = alphaTrimBounds(pixels, canvas.width, canvas.height);
            stickerAlphaCache.set(image, { pixels, width: canvas.width, height: canvas.height, trim });
            applyStickerTrim(image, trim);
        } catch (error) {
            console.warn("Could not cache a sticker alpha map.", error);
        }
    };
    if ("requestIdleCallback" in window) window.requestIdleCallback(cache, { timeout: 500 });
    else window.setTimeout(cache, 0);
}

function isTransparentStickerPixel(sticker, clientX, clientY) {
    const image = sticker.querySelector("img");
    const cached = image && stickerAlphaCache.get(image);
    if (!cached) return false;

    const bounds = image.getBoundingClientRect();
    const scale = Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight);
    const renderedWidth = image.naturalWidth * scale;
    const renderedHeight = image.naturalHeight * scale;
    const offsetX = (bounds.width - renderedWidth) / 2;
    const offsetY = (bounds.height - renderedHeight) / 2;
    const sourceX = Math.floor((clientX - bounds.left - offsetX) / scale);
    const sourceY = Math.floor((clientY - bounds.top - offsetY) / scale);
    if (sourceX < 0 || sourceY < 0 || sourceX >= image.naturalWidth || sourceY >= image.naturalHeight) return true;
    const alpha = cached.alpha
        ? cached.alpha[sourceY * cached.width + sourceX]
        : cached.pixels[(sourceY * cached.width + sourceX) * 4 + 3];
    return alpha <= 15;
}

function underlyingElementAt(sticker, event, keepPointerEventsDisabled) {
    const activeEntry = Array.from(stickerPassThroughPointers.values()).find(entry => entry.sticker === sticker);
    const originalPointerEvents = activeEntry?.originalPointerEvents ?? sticker.style.pointerEvents;
    sticker.style.pointerEvents = "none";
    const target = document.elementFromPoint(event.clientX, event.clientY);
    if (keepPointerEventsDisabled && event.pointerId !== undefined) {
        stickerPassThroughPointers.set(event.pointerId, { sticker, originalPointerEvents });
    } else if (!activeEntry) {
        sticker.style.pointerEvents = originalPointerEvents;
    }
    return target;
}

function forwardedEventOptions(event) {
    return {
        bubbles: true,
        cancelable: true,
        composed: true,
        view: window,
        detail: event.detail,
        screenX: event.screenX,
        screenY: event.screenY,
        clientX: event.clientX,
        clientY: event.clientY,
        ctrlKey: event.ctrlKey,
        shiftKey: event.shiftKey,
        altKey: event.altKey,
        metaKey: event.metaKey,
        button: event.button,
        buttons: event.buttons,
        ...(event.type.startsWith("pointer") ? {
            pointerId: event.pointerId,
            width: event.width,
            height: event.height,
            pressure: event.pressure,
            tangentialPressure: event.tangentialPressure,
            tiltX: event.tiltX,
            tiltY: event.tiltY,
            twist: event.twist,
            pointerType: event.pointerType,
            isPrimary: event.isPrimary
        } : {})
    };
}

function dispatchThroughSticker(event, sticker, keepPointerEventsDisabled = false) {
    const target = underlyingElementAt(sticker, event, keepPointerEventsDisabled);
    if (!target || target === sticker) return null;
    if (event.type === "pointerdown" && event.pointerType === "mouse") {
        window.clearTimeout(pendingStickerClick?.timer);
        pendingStickerClick = {
            target,
            timer: window.setTimeout(() => { pendingStickerClick = null; }, 700)
        };
    }
    const forwarded = event.type.startsWith("pointer")
        ? new PointerEvent(event.type, forwardedEventOptions(event))
        : new MouseEvent(event.type, forwardedEventOptions(event));
    target.dispatchEvent(forwarded);
    event.stopImmediatePropagation();
    return target;
}

function handleStickerPassThrough(event) {
    if (isEditMode) return;
    if (!(event.target instanceof Element)) return;
    if (event.target.closest(".resize-handle")) {
        if (event.type === "pointerdown" && event.isTrusted) {
            window.clearTimeout(pendingStickerClick?.timer);
            pendingStickerClick = null;
        }
        return;
    }
    const sticker = event.target.closest(".sticker-item");
    const shouldPassThrough = sticker
        && isTransparentStickerPixel(sticker, event.clientX, event.clientY);
    if (!shouldPassThrough) {
        if (event.type === "pointerdown" && event.isTrusted) {
            window.clearTimeout(pendingStickerClick?.timer);
            pendingStickerClick = null;
        }
        return;
    }
    dispatchThroughSticker(event, sticker, event.type === "pointerdown");
}

function bindStickerHitTesting() {
    document.addEventListener("pointerdown", handleStickerPassThrough, true);
    document.addEventListener("pointermove", handleStickerPassThrough, true);
    document.addEventListener("click", event => {
        if (!(event.target instanceof Element)) return;
        if (pendingStickerClick) {
            const { target, timer } = pendingStickerClick;
            window.clearTimeout(timer);
            pendingStickerClick = null;
            if (target.isConnected && !target.contains(event.target)) {
                const forwarded = new MouseEvent("click", forwardedEventOptions(event));
                target.dispatchEvent(forwarded);
                event.stopImmediatePropagation();
                return;
            }
        }
        handleStickerPassThrough(event);
    }, true);
    ["pointerup", "pointercancel"].forEach(type => {
        document.addEventListener(type, event => {
            const entry = stickerPassThroughPointers.get(event.pointerId);
            if (!entry) return;
            stickerPassThroughPointers.delete(event.pointerId);
            if (![...stickerPassThroughPointers.values()].some(active => active.sticker === entry.sticker)) {
                entry.sticker.style.pointerEvents = entry.originalPointerEvents;
            }
            if (type === "pointercancel") {
                window.clearTimeout(pendingStickerClick?.timer);
                pendingStickerClick = null;
            }
        }, true);
    });
}

function applySavedLayouts() {
    const items = Array.from(document.querySelectorAll(".canvas-item:not(.hidden)"));
    const initialRects = new Map(items.map(item => [item, item.getBoundingClientRect()]));
    items.forEach(item => {
        const id = item.dataset.itemId;
        applySavedLayout(item, layoutSourceForId(id), initialRects.get(item), false);
    });
    items.forEach(storeMeasuredSize);
}

let resizeFrame = 0;

function handleResize() {
    if (resizeFrame) return;
    resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        document.querySelectorAll(".canvas-item:not(.hidden)").forEach(item => {
            const layout = isEditMode ? draftLayout?.get(item.dataset.itemId) : elementLayouts.get(item);
            if (layout) applyElementTransform(item, layout);
        });
        const backgroundMedia = ui.bgLayer.querySelector(".background-media");
        if (backgroundMedia) setBackgroundFrame(backgroundMedia, config.backgroundFrame);
        if (!ui.frameModal.classList.contains("hidden") && pendingBackgroundFile) {
            ui.framePreview.style.aspectRatio = `${window.innerWidth} / ${window.innerHeight}`;
            ui.framePreview.style.width = `${Math.min(window.innerWidth * 0.88, window.innerHeight * 0.76 * (window.innerWidth / window.innerHeight))}px`;
        }
    });
}

function bindControls() {
    bindStickerHitTesting();
    bindSettingsLivePreview();
    ui.name.addEventListener("input", () => {
        config.userName = ui.name.textContent.trim().slice(0, 40) || "Naxu";
        ui.name.dataset.text = config.userName;
        scheduleConfigSave();
    });
    ui.notesInput.addEventListener("input", () => { config.notesText = ui.notesInput.value; scheduleConfigSave(); });
    document.querySelectorAll("[data-settings-tab]").forEach(tab => {
        tab.addEventListener("click", () => activateSettingsTab(tab.dataset.settingsTab));
    });
    document.querySelectorAll(".segmented[data-segmented]").forEach(group => {
        group.addEventListener("click", event => {
            const button = event.target.closest("button[data-value]");
            if (!button) return;
            const select = document.getElementById(group.dataset.segmented);
            if (!select) return;
            if (select.value !== button.dataset.value) {
                select.value = button.dataset.value;
                select.dispatchEvent(new Event("change", { bubbles: true }));
            }
            syncSegmentedControls();
        });
    });
    ui.galleryAdd.addEventListener("click", () => ui.galleryInput.click());
    ui.galleryInput.addEventListener("change", async event => {
        const files = Array.from(event.target.files);
        event.target.value = "";
        for (const file of files) await addPhotoFromFile(file);
    });
    ui.galleryUrlAdd.addEventListener("click", async () => {
        const value = ui.galleryUrlInput.value.trim();
        if (!value) { ui.galleryUrlInput.focus(); return; }
        const photo = await addPhotoFromUrl(value);
        if (photo) ui.galleryUrlInput.value = "";
    });
    ui.galleryUrlInput.addEventListener("keydown", event => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        ui.galleryUrlAdd.click();
    });
    ui.galleryList.addEventListener("click", event => {
        const ratioButton = event.target.closest("[data-ratio]");
        if (ratioButton) {
            const id = ratioButton.closest("[data-gallery-aspect]")?.dataset.galleryAspect;
            if (id) setPhotoAspectRatio(id, ratioButton.dataset.ratio);
            return;
        }
        const deleteButton = event.target.closest("[data-gallery-delete]");
        if (deleteButton) void removePhotoWidget(deleteButton.dataset.galleryDelete);
    });
    ui.settingsBody?.addEventListener("scroll", () => {
        ui.settingsBody.classList.add("is-scrolling");
        window.clearTimeout(settingsScrollTimer);
        settingsScrollTimer = window.setTimeout(() => {
            ui.settingsBody.classList.remove("is-scrolling");
        }, 900);
    }, { passive: true });

    ui.settingsButton.addEventListener("click", () => {
        syncLivePreviewBackdrop();
        ui.settingsModal.classList.remove("hidden");
    });
    ui.closeSettings.addEventListener("click", () => ui.settingsModal.classList.add("hidden"));
    ui.settingsModal.addEventListener("click", event => {
        if (event.target === ui.settingsModal) ui.settingsModal.classList.add("hidden");
    });
    ui.language.addEventListener("change", () => { config.language = ui.language.value; applyConfig(); scheduleConfigSave(); });
    [ui.favCols, ui.favRows].forEach((control, index) => {
        const key = index === 0 ? "favCols" : "favRows";
        const minimum = 1;
        const maximum = 15;
        control.addEventListener("change", () => {
            const value = Number(control.value);
            if (!Number.isFinite(value)) {
                control.value = String(config[key]);
                return;
            }
            config[key] = Math.max(minimum, Math.min(maximum, Math.floor(value)));
            control.value = String(config[key]);
            renderBookmarks();
            refreshBookmarkGridSize();
            renderLivePreview();
            scheduleConfigSave();
        });
    });
    ui.textEffect.addEventListener("change", () => { config.textEffect = ui.textEffect.value; applyTheme(); scheduleConfigSave(); });
    ui.textColor.addEventListener("input", () => { config.themeColor = ui.textColor.value; applyTheme(); scheduleConfigSave(); });
    ui.clockColorMode.addEventListener("change", () => {
        config.clockColor = ui.clockColorMode.value === "auto" ? "auto" : ui.clockColor.value;
        applyTheme();
        scheduleConfigSave();
    });
    ui.clockColor.addEventListener("input", () => {
        config.clockColor = ui.clockColor.value;
        ui.clockColorMode.value = "custom";
        applyTheme();
        scheduleConfigSave();
    });
    ui.clockFormat.addEventListener("change", () => {
        config.clockFormat = ui.clockFormat.value;
        updateClock();
        scheduleConfigSave();
    });
    ui.cardColor.addEventListener("input", () => { config.cardColor = ui.cardColor.value; applyTheme(); scheduleConfigSave(); });
    ui.cardOpacity.addEventListener("input", () => {
        config.cardOpacity = Number(ui.cardOpacity.value);
        document.documentElement.style.setProperty("--card-opacity", String(config.cardOpacity / 100));
        syncRangeFill(ui.cardOpacity);
        scheduleConfigSave();
    });
    ui.dimmer.addEventListener("input", () => {
        config.dimmerOpacity = Number(ui.dimmer.value);
        document.documentElement.style.setProperty("--dimmer-opacity", String(config.dimmerOpacity / 100));
        syncRangeFill(ui.dimmer);
        scheduleConfigSave();
    });
    [[ui.breathe, "breatheEnabled"], [ui.showWelcome, "showWelcome"], [ui.showWelcomeDateTime, "showWelcomeDateTime"], [ui.showSearchBar, "showSearchBar"], [ui.showBigClock, "showBigClock"], [ui.showBigClockDate, "showBigClockDate"], [ui.showBookmarks, "bookmarksVisible"], [ui.showNotes, "notesVisible"], [ui.showPhoto, "photoVisible"], [ui.showGithub, "githubVisible"], [ui.bgMovement, "bgMovementEnabled"]].forEach(([control, key]) => {
        control.addEventListener("change", () => {
            config[key] = control.checked;
            applyConfig();
            scheduleConfigSave();
        });
    });
    ui.backgroundInput.addEventListener("change", event => {
        const file = event.target.files[0];
        event.target.value = "";
        if (file) openFramePreview(file);
    });
    ui.removeBackground.addEventListener("click", async () => {
        await deleteAsset("background").catch(() => {});
        await runTransaction("backgrounds", "readwrite", store => store.delete("current_bg")).catch(() => {});
        config.backgroundFrame = { panX: 0, panY: 0, scale: 1 };
        config.backgroundPlaceholderDataUrl = "";
        saveConfigNow();
        await showBackground(null);
    });
    ui.applyBackground.addEventListener("click", applyBackgroundFile);
    ui.cancelFrame.addEventListener("click", releaseFramePreview);
    ui.cancelFrameButton.addEventListener("click", releaseFramePreview);
    ui.frameZoom.addEventListener("input", () => {
        frameDraft.scale = Math.max(0.2, Math.min(5, Number(ui.frameZoom.value) / 100));
        setPreviewTransform();
    });
    ui.framePreview.addEventListener("pointerdown", event => {
        if (event.button !== 0) return;
        frameDrag = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
        ui.framePreview.setPointerCapture(event.pointerId);
    });
    ui.framePreview.addEventListener("pointermove", event => {
        if (!frameDrag || frameDrag.pointerId !== event.pointerId) return;
        const rect = ui.framePreview.getBoundingClientRect();
        frameDraft.panX += (event.clientX - frameDrag.x) / rect.width;
        frameDraft.panY += (event.clientY - frameDrag.y) / rect.height;
        frameDrag.x = event.clientX;
        frameDrag.y = event.clientY;
        setPreviewTransform();
    });
    ["pointerup", "pointercancel"].forEach(type => ui.framePreview.addEventListener(type, () => { frameDrag = null; }));
    ui.framePreview.addEventListener("wheel", event => {
        event.preventDefault();
        frameDraft.scale = Math.max(0.2, Math.min(5, frameDraft.scale + (event.deltaY < 0 ? 0.08 : -0.08)));
        ui.frameZoom.value = String(Math.round(frameDraft.scale * 100));
        setPreviewTransform();
    }, { passive: false });

    ui.editButton.addEventListener("click", enterEditMode);
    ui.saveLayout.addEventListener("click", () => { void exitEditMode(true); });
    ui.cancelLayout.addEventListener("click", cancelEditMode);
    ui.stickerInput.addEventListener("change", async event => {
        const files = Array.from(event.target.files);
        event.target.value = "";
        for (const file of files) await addSticker(file);
    });
    ui.layerMenu.addEventListener("click", event => {
        const action = event.target.closest("[data-layer-action]")?.dataset.layerAction;
        if (action) updateLayer(action);
    });
    document.getElementById("canvas").addEventListener("contextmenu", event => {
        if (!isEditMode) return;
        const item = event.target.closest(".canvas-item");
        if (!item) return;
        event.preventDefault();
        openLayerMenu(item, event);
    });
    document.addEventListener("pointerdown", event => {
        if (!event.target.closest("#layer-menu") && !event.target.closest(".canvas-item")) ui.layerMenu.classList.add("hidden");
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            ui.layerMenu.classList.add("hidden");
            if (!ui.frameModal.classList.contains("hidden")) releaseFramePreview();
            else if (!ui.bookmarkModal.classList.contains("hidden")) closeBookmarkDialog();
            else ui.settingsModal.classList.add("hidden");
        }
    });
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", () => {
        updateBackgroundPlayback();
    });

    ui.bookmarkSave.addEventListener("click", () => {
        const title = ui.bookmarkTitle.value.trim();
        try {
            if (!title || activeBookmarkIndex === null) return;
            bookmarks[activeBookmarkIndex] = { title, url: normalizeBookmarkUrl(ui.bookmarkUrl.value.trim()) };
            saveBookmarks();
            renderBookmarks();
            closeBookmarkDialog();
            announce(t("bookmarkAdded"));
        } catch (error) {
            ui.bookmarkUrl.setCustomValidity(t("invalidUrl"));
            ui.bookmarkUrl.reportValidity();
        }
    });
    ui.bookmarkUrl.addEventListener("input", () => ui.bookmarkUrl.setCustomValidity(""));
    ui.bookmarkDelete.addEventListener("click", () => {
        if (activeBookmarkIndex === null) return;
        bookmarks[activeBookmarkIndex] = null;
        saveBookmarks();
        renderBookmarks();
        closeBookmarkDialog();
    });
    [ui.bookmarkCancel, ui.bookmarkClose].forEach(button => button.addEventListener("click", closeBookmarkDialog));
    ui.bookmarkModal.addEventListener("click", event => { if (event.target === ui.bookmarkModal) closeBookmarkDialog(); });
    ui.resetButton.addEventListener("click", async () => {
        const message = config.language === "es" ? "¿Restablecer LiquidTab y borrar sus archivos guardados?" : "Reset LiquidTab and delete its saved files?";
        if (!confirm(message)) return;
        try {
            await clearMedia();
            ["liquidConfig", "liquid_bookmarks", "liquid_stickers", PHOTOS_KEY].forEach(key => localStorage.removeItem(key));
            await globalThis.chrome?.storage?.local?.remove?.(["liquidConfig", "liquid_bookmarks", "liquid_stickers", PHOTOS_KEY]);
            location.reload();
        } catch (error) {
            console.error("Could not clear LiquidTab data.", error);
            alert(t("mediaError"));
        }
    });
}

async function loadInitialMedia() {
    let records = new Map();
    const photoAssets = photos.map(photo => photo.assetKey).filter(Boolean);
    try {
        records = await readAssets(["background", "photo", ...photoAssets, ...stickers.map(sticker => sticker.id)]);
    } catch (error) {
        console.warn("Could not read the saved LiquidTab media in one batch.", error);
    }
    perfMark("IndexedDB");
    migrateLegacyPhoto(records);
    const photoTargets = photos.map(photo => photo.assetKey || "photo");
    await Promise.all([
        loadBackground(records.get("background")).catch(error => {
            console.warn("Could not load the saved background.", error);
        }),
        ...photos.map(photo => {
            const record = records.get(photo.assetKey) || (photoTargets.includes("photo") ? records.get("photo") : null);
            return Promise.resolve(renderPhotoElement(photo, record)).catch(error => {
                console.warn("Could not render a saved photo widget.", error);
            });
        }),
        ...stickers.map(sticker => renderSticker(sticker, records.get(sticker.id)?.blob).catch(error => {
            console.warn("Could not render a saved sticker.", error);
        }))
    ]);
    renderGallery();
    renderLivePreview();
    perfMark("medios listos");
}

async function initApp() {
    perfMark("script listo");
    document.body.classList.add("layout-restoring");
    renderBookmarks();
    void loadInitialMedia();
    applyConfig({ applyLayouts: false });
    applySavedLayouts();
    perfMark("layout aplicado");
    requestAnimationFrame(() => requestAnimationFrame(() => {
        document.body.classList.remove("layout-restoring");
        perfMark("primer frame");
    }));
    bindControls();
    window.setInterval(updateClock, 30_000);
    document.getElementById("main-search-input").focus({ preventScroll: true });
}

document.addEventListener("DOMContentLoaded", initApp, { once: true });
