"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * МОСТ Агент — главный процесс Electron.
 * Окно + трей + автозапуск + IPC (файлы, запись, ввод через win32.ts).
 * Сетевая часть (WS + WebRTC) живёт в renderer (session.ts), ввод исполняется здесь.
 */
const electron_1 = require("electron");
const path = __importStar(require("node:path"));
const fs = __importStar(require("node:fs"));
const win32_1 = require("./win32");
const IS_DEV = !electron_1.app.isPackaged;
/* корпоративный прокси не должен перехватывать локальные соединения (брокер, TURN в LAN) */
electron_1.app.commandLine.appendSwitch("proxy-bypass-list", "<local>;127.*;10.*;192.168.*");
/* ICE на loopback не должен маскироваться mDNS-кандидатами (локальный P2P без STUN-сервера) */
electron_1.app.commandLine.appendSwitch("disable-features", "WebRtcHideLocalIpsWithMdns");
electron_1.app.commandLine.appendSwitch("allow-loopback-peer-connection"); /* ── настройки ── */
const settingsFile = () => path.join(electron_1.app.getPath("userData"), "settings.json");
const DEFAULTS = {
    broker: "ws://127.0.0.1:8787/ws",
    stun: "stun:127.0.0.1:3478", // встроенный STUN сервера связи (UDP 3478, RFC 5389)
    turnUrl: "", turnUser: "", turnCred: "",
    fps: 30, quality: "medium",
    unattended: false, passHash: "",
    autostart: false, startMinimized: false,
    downloadsDir: path.join(electron_1.app.getPath("downloads"), "МОСТ"),
    recordingsDir: path.join(electron_1.app.getPath("documents"), "МОСТ-Записи"),
    persistentId: "",
};
let settings = { ...DEFAULTS };
try {
    if (fs.existsSync(settingsFile()))
        settings = { ...DEFAULTS, ...JSON.parse(fs.readFileSync(settingsFile(), "utf8")) };
}
catch { /* повреждённые настройки — используем значения по умолчанию */ }
const saveSettings = () => {
    fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
    fs.writeFileSync(settingsFile(), JSON.stringify(settings, null, 2));
};
/* ── single instance ── */
if (!electron_1.app.requestSingleInstanceLock()) {
    electron_1.app.quit();
}
electron_1.app.on("second-instance", () => { win?.show(); win?.focus(); });
let win = null;
let tray = null;
let trayText = "МОСТ Агент";
function trayIcon() {
    const candidates = [
        path.join(__dirname, "..", "build", "icon.png"),
        path.join(process.resourcesPath ?? "", "build", "icon.png"),
        path.join(__dirname, "..", "..", "build", "icon.png"),
    ];
    for (const c of candidates) {
        if (fs.existsSync(c)) {
            const img = electron_1.nativeImage.createFromPath(c);
            if (!img.isEmpty())
                return img.resize({ width: 16, height: 16 });
        }
    }
    /* fallback: рисуем иконку 16×16 программно (RGBA) — трей создаётся ВСЕГДА */
    const S = 16;
    const px = Buffer.alloc(S * S * 4);
    const put = (x, y, r, g, b) => {
        if (x < 0 || y < 0 || x >= S || y >= S)
            return;
        const i = (y * S + x) * 4;
        px[i] = r;
        px[i + 1] = g;
        px[i + 2] = b;
        px[i + 3] = 255;
    };
    for (let y = 0; y < S; y++)
        for (let x = 0; x < S; x++)
            put(x, y, 14, 21, 38); // фон
    for (let x = 2; x <= 13; x++) { // янтарная арка
        const t = (x - 2) / 11, lift = Math.round(6 * 4 * t * (1 - t));
        put(x, 11 - lift, 240, 166, 60);
        put(x, 10 - lift, 240, 166, 60);
    }
    for (let y = 11; y <= 13; y++) {
        put(2, y, 47, 211, 166);
        put(13, y, 47, 211, 166);
    } // опоры
    return electron_1.nativeImage.createFromBuffer(px, { width: S, height: S });
}
function buildTrayMenu() {
    return electron_1.Menu.buildFromTemplate([
        { label: trayText, enabled: false },
        { type: "separator" },
        { label: "Показать окно", click: () => { win?.show(); win?.focus(); } },
        {
            label: "Неконтролируемый доступ", type: "checkbox", checked: settings.unattended,
            click: (item) => { settings.unattended = item.checked; saveSettings(); win?.webContents.send("agent:incoming", { kind: "settings-changed" }); },
        },
        { label: "Автозапуск с ОС", type: "checkbox", checked: settings.autostart, click: (item) => setAutostart(item.checked) },
        { type: "separator" },
        { label: "Открыть папку записей", click: () => electron_1.shell.openPath(settings.recordingsDir) },
        { label: "Выход", click: () => { electron_1.app.quit(); } },
    ]);
}
function createTray() {
    try {
        tray = new electron_1.Tray(trayIcon()); // иконка гарантированно непустая: файл build/icon.png либо программная
        tray.setToolTip(trayText);
        tray.setContextMenu(buildTrayMenu());
        tray.on("double-click", () => { win?.show(); win?.focus(); });
    }
    catch (e) {
        console.warn("[most] трей недоступен:", e);
    }
}
function setAutostart(on) {
    settings.autostart = on;
    saveSettings();
    electron_1.app.setLoginItemSettings({ openAtLogin: on, openAsHidden: true, args: ["--hidden"] });
}
function createWindow() {
    win = new electron_1.BrowserWindow({
        width: 460, height: 720, minWidth: 400, minHeight: 600,
        title: "МОСТ Агент", backgroundColor: "#0B1220",
        show: !(settings.startMinimized || process.argv.includes("--hidden")),
        autoHideMenuBar: true,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true, nodeIntegration: false, sandbox: false,
        },
    });
    const ui = IS_DEV ? path.join(__dirname, "..", "src", "ui.html") : path.join(__dirname, "..", "src", "ui.html");
    win.loadFile(ui);
    win.on("close", (e) => { if (!electron_1.app.quitting) {
        e.preventDefault();
        win?.hide();
    } });
    win.on("closed", () => { win = null; });
}
electron_1.app.whenReady().then(() => {
    fs.mkdirSync(settings.downloadsDir, { recursive: true });
    fs.mkdirSync(settings.recordingsDir, { recursive: true });
    createWindow();
    createTray();
});
electron_1.app.quitting = false;
electron_1.app.on("before-quit", () => { electron_1.app.quitting = true; });
electron_1.app.on("window-all-closed", () => { });
/* ─────────────────────────── IPC-обработчики ─────────────────────────── */
electron_1.ipcMain.handle("settings:get", () => settings);
electron_1.ipcMain.handle("settings:set", (_e, patch) => {
    settings = { ...settings, ...patch };
    saveSettings();
    tray?.setContextMenu(buildTrayMenu());
    return settings;
});
electron_1.ipcMain.handle("paths:get", () => ({ downloads: settings.downloadsDir, recordings: settings.recordingsDir }));
electron_1.ipcMain.handle("host:info", () => (0, win32_1.hostInfo)());
electron_1.ipcMain.handle("monitors:list", () => electron_1.screen.getAllDisplays().map((d, i) => ({ id: i, label: `Монитор ${i + 1} · ${d.size.width}×${d.size.height}`, ...d.bounds })));
/* desktopCapturer.getSources перенесён в main-процесс: в рендерере он зависал под EDR.
   Возвращаем только сериализуемые поля (NativeImage не проходит structuredClone). */
electron_1.ipcMain.handle("monitors:sources", async () => {
    const srcs = await electron_1.desktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 160, height: 90 } });
    return srcs.map((s) => ({ id: s.id, name: s.name, display_id: s.display_id }));
});
/* ввод (win32 SendInput) исполняется в main-процессе */
electron_1.ipcMain.on("input:inject", (_e, ev) => { try {
    (0, win32_1.inject)(ev);
}
catch (err) {
    console.error("[most] inject:", err);
} });
electron_1.ipcMain.on("sys:cad", () => (0, win32_1.sendCAD)());
electron_1.ipcMain.on("sys:action", (_e, a) => (0, win32_1.systemAction)(a));
electron_1.ipcMain.handle("file:save", (_e, name, base64, dir) => {
    const base = dir === "recordings" ? settings.recordingsDir : settings.downloadsDir;
    fs.mkdirSync(base, { recursive: true });
    const safe = path.basename(String(name)).replace(/[<>:"/\\|?*]/g, "_") || "file.bin";
    const full = path.join(base, safe);
    fs.writeFileSync(full, Buffer.from(base64, "base64"));
    return full;
});
electron_1.ipcMain.handle("file:open", async () => {
    if (!win)
        return null;
    const r = await electron_1.dialog.showOpenDialog(win, { properties: ["openFile"] });
    if (r.canceled || !r.filePaths[0])
        return null;
    const p = r.filePaths[0];
    const st = fs.statSync(p);
    return { path: p, name: path.basename(p), size: st.size };
});
electron_1.ipcMain.handle("file:read", (_e, p) => fs.readFileSync(p).toString("base64"));
electron_1.ipcMain.handle("file:reveal", (_e, p) => electron_1.shell.showItemInFolder(p));
electron_1.ipcMain.handle("autostart:set", (_e, on) => setAutostart(!!on));
electron_1.ipcMain.on("tray:text", (_e, s) => {
    trayText = `МОСТ Агент · ${s}`;
    tray?.setToolTip(trayText);
    tray?.setContextMenu(buildTrayMenu());
});
electron_1.ipcMain.on("ui:attention", (_e, msg) => {
    /* модалка «Принять/Отклонить» обязана быть видна: показываем окно поверх и мигаем */
    if (win) {
        win.show();
        win.setAlwaysOnTop(true, "screen-saver");
        win.focus();
        win.flashFrame(true);
        setTimeout(() => win && !win.isDestroyed() && win.setAlwaysOnTop(false), 4000);
    }
    try {
        new electron_1.Notification({ title: "МОСТ Агент", body: String(msg) }).show();
    }
    catch { /* без уведомлений */ }
});
electron_1.ipcMain.on("window:cmd", (_e, cmd) => {
    if (cmd === "show") {
        win?.show();
        win?.focus();
    }
    else if (cmd === "hide")
        win?.hide();
    else if (cmd === "minimize")
        win?.minimize();
    else if (cmd === "close")
        win?.hide();
});
electron_1.ipcMain.on("app:quit", () => electron_1.app.quit());
