/**
 * МОСТ Агент — главный процесс Electron.
 * Окно + трей + автозапуск + IPC (файлы, запись, ввод через win32.ts).
 * Сетевая часть (WS + WebRTC) живёт в renderer (session.ts), ввод исполняется здесь.
 */
import {
  app, BrowserWindow, Tray, Menu, ipcMain, nativeImage, screen,
  dialog, shell, Notification, desktopCapturer,
} from "electron";
import * as path from "node:path";
import * as fs from "node:fs";
import { inject, sendCAD, systemAction, hostInfo } from "./win32";

const IS_DEV = !app.isPackaged;

/* корпоративный прокси не должен перехватывать локальные соединения (брокер, TURN в LAN) */
app.commandLine.appendSwitch("proxy-bypass-list", "<local>;127.*;10.*;192.168.*");
/* ICE на loopback не должен маскироваться mDNS-кандидатами (локальный P2P без STUN-сервера) */
app.commandLine.appendSwitch("disable-features", "WebRtcHideLocalIpsWithMdns");app.commandLine.appendSwitch("allow-loopback-peer-connection");/* ── настройки ── */
const settingsFile = () => path.join(app.getPath("userData"), "settings.json");
type Settings = {
  broker: string; stun: string; turnUrl: string; turnUser: string; turnCred: string;
  fps: number; quality: "low" | "medium" | "high";
  unattended: boolean; passHash: string;
  autostart: boolean; startMinimized: boolean;
  downloadsDir: string; recordingsDir: string;
  persistentId: string;
};
const DEFAULTS: Settings = {
  broker: "ws://127.0.0.1:8787/ws",
  stun: "stun:127.0.0.1:3478", // встроенный STUN сервера связи (UDP 3478, RFC 5389)
  turnUrl: "", turnUser: "", turnCred: "",
  fps: 30, quality: "medium",
  unattended: false, passHash: "",
  autostart: false, startMinimized: false,
  downloadsDir: path.join(app.getPath("downloads"), "МОСТ"),
  recordingsDir: path.join(app.getPath("documents"), "МОСТ-Записи"),
  persistentId: "",
};
let settings: Settings = { ...DEFAULTS };
try {
  if (fs.existsSync(settingsFile())) settings = { ...DEFAULTS, ...JSON.parse(fs.readFileSync(settingsFile(), "utf8")) };
} catch { /* повреждённые настройки — используем значения по умолчанию */ }
const saveSettings = () => {
  fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
  fs.writeFileSync(settingsFile(), JSON.stringify(settings, null, 2));
};

/* ── single instance ── */
if (!app.requestSingleInstanceLock()) { app.quit(); }
app.on("second-instance", () => { win?.show(); win?.focus(); });

let win: BrowserWindow | null = null;
let tray: Tray | null = null;
let trayText = "МОСТ Агент";

function trayIcon(): Electron.NativeImage {
  const candidates = [
    path.join(__dirname, "..", "build", "icon.png"),
    path.join(process.resourcesPath ?? "", "build", "icon.png"),
    path.join(__dirname, "..", "..", "build", "icon.png"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) { const img = nativeImage.createFromPath(c); if (!img.isEmpty()) return img.resize({ width: 16, height: 16 }); }
  }
  /* fallback: рисуем иконку 16×16 программно (RGBA) — трей создаётся ВСЕГДА */
  const S = 16;
  const px = Buffer.alloc(S * S * 4);
  const put = (x: number, y: number, r: number, g: number, b: number) => {
    if (x < 0 || y < 0 || x >= S || y >= S) return;
    const i = (y * S + x) * 4;
    px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = 255;
  };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) put(x, y, 14, 21, 38);        // фон
  for (let x = 2; x <= 13; x++) {                                                     // янтарная арка
    const t = (x - 2) / 11, lift = Math.round(6 * 4 * t * (1 - t));
    put(x, 11 - lift, 240, 166, 60); put(x, 10 - lift, 240, 166, 60);
  }
  for (let y = 11; y <= 13; y++) { put(2, y, 47, 211, 166); put(13, y, 47, 211, 166); } // опоры
  return nativeImage.createFromBuffer(px, { width: S, height: S });
}

function buildTrayMenu() {
  return Menu.buildFromTemplate([
    { label: trayText, enabled: false },
    { type: "separator" },
    { label: "Показать окно", click: () => { win?.show(); win?.focus(); } },
    {
      label: "Неконтролируемый доступ", type: "checkbox", checked: settings.unattended,
      click: (item) => { settings.unattended = item.checked; saveSettings(); win?.webContents.send("agent:incoming", { kind: "settings-changed" }); },
    },
    { label: "Автозапуск с ОС", type: "checkbox", checked: settings.autostart, click: (item) => setAutostart(item.checked) },
    { type: "separator" },
    { label: "Открыть папку записей", click: () => shell.openPath(settings.recordingsDir) },
    { label: "Выход", click: () => { app.quit(); } },
  ]);
}

function createTray() {
  try {
    tray = new Tray(trayIcon()); // иконка гарантированно непустая: файл build/icon.png либо программная
    tray.setToolTip(trayText);
    tray.setContextMenu(buildTrayMenu());
    tray.on("double-click", () => { win?.show(); win?.focus(); });
  } catch (e) { console.warn("[most] трей недоступен:", e); }
}

function setAutostart(on: boolean) {
  settings.autostart = on; saveSettings();
  app.setLoginItemSettings({ openAtLogin: on, openAsHidden: true, args: ["--hidden"] });
}

function createWindow() {
  win = new BrowserWindow({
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
  win.on("close", (e) => { if (!(app as any).quitting) { e.preventDefault(); win?.hide(); } });
  win.on("closed", () => { win = null; });
}

app.whenReady().then(() => {
  fs.mkdirSync(settings.downloadsDir, { recursive: true });
  fs.mkdirSync(settings.recordingsDir, { recursive: true });
  createWindow();
  createTray();
});
(app as any).quitting = false;
app.on("before-quit", () => { (app as any).quitting = true; });
app.on("window-all-closed", () => { /* живём в трее */ });

/* ─────────────────────────── IPC-обработчики ─────────────────────────── */
ipcMain.handle("settings:get", () => settings);
ipcMain.handle("settings:set", (_e, patch: Partial<Settings>) => {
  settings = { ...settings, ...patch };
  saveSettings();
  tray?.setContextMenu(buildTrayMenu());
  return settings;
});
ipcMain.handle("paths:get", () => ({ downloads: settings.downloadsDir, recordings: settings.recordingsDir }));
ipcMain.handle("host:info", () => hostInfo());
ipcMain.handle("monitors:list", () =>
  screen.getAllDisplays().map((d, i) => ({ id: i, label: `Монитор ${i + 1} · ${d.size.width}×${d.size.height}`, ...d.bounds })));
/* desktopCapturer.getSources перенесён в main-процесс: в рендерере он зависал под EDR.
   Возвращаем только сериализуемые поля (NativeImage не проходит structuredClone). */
ipcMain.handle("monitors:sources", async () => {
  const srcs = await desktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 160, height: 90 } });
  return srcs.map((s) => ({ id: s.id, name: s.name, display_id: s.display_id }));
});

/* ввод (win32 SendInput) исполняется в main-процессе */
ipcMain.on("input:inject", (_e, ev) => { try { inject(ev); } catch (err) { console.error("[most] inject:", err); } });
ipcMain.on("sys:cad", () => sendCAD());
ipcMain.on("sys:action", (_e, a) => systemAction(a));

ipcMain.handle("file:save", (_e, name: string, base64: string, dir: "downloads" | "recordings") => {
  const base = dir === "recordings" ? settings.recordingsDir : settings.downloadsDir;
  fs.mkdirSync(base, { recursive: true });
  const safe = path.basename(String(name)).replace(/[<>:"/\\|?*]/g, "_") || "file.bin";
  const full = path.join(base, safe);
  fs.writeFileSync(full, Buffer.from(base64, "base64"));
  return full;
});
ipcMain.handle("file:open", async () => {
  if (!win) return null;
  const r = await dialog.showOpenDialog(win, { properties: ["openFile"] });
  if (r.canceled || !r.filePaths[0]) return null;
  const p = r.filePaths[0];
  const st = fs.statSync(p);
  return { path: p, name: path.basename(p), size: st.size };
});
ipcMain.handle("file:read", (_e, p: string) => fs.readFileSync(p).toString("base64"));
ipcMain.handle("file:reveal", (_e, p: string) => shell.showItemInFolder(p));

ipcMain.handle("autostart:set", (_e, on: boolean) => setAutostart(!!on));
ipcMain.on("tray:text", (_e, s: string) => {
  trayText = `МОСТ Агент · ${s}`;
  tray?.setToolTip(trayText);
  tray?.setContextMenu(buildTrayMenu());
});
ipcMain.on("ui:attention", (_e, msg: string) => {
  /* модалка «Принять/Отклонить» обязана быть видна: показываем окно поверх и мигаем */
  if (win) {
    win.show();
    win.setAlwaysOnTop(true, "screen-saver");
    win.focus();
    win.flashFrame(true);
    setTimeout(() => win && !win.isDestroyed() && win.setAlwaysOnTop(false), 4000);
  }
  try { new Notification({ title: "МОСТ Агент", body: String(msg) }).show(); } catch { /* без уведомлений */ }
});
ipcMain.on("window:cmd", (_e, cmd: string) => {
  if (cmd === "show") { win?.show(); win?.focus(); }
  else if (cmd === "hide") win?.hide();
  else if (cmd === "minimize") win?.minimize();
  else if (cmd === "close") win?.hide();
});
ipcMain.on("app:quit", () => app.quit());
