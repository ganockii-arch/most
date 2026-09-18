"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/** МОСТ Агент — безопасный мост renderer ↔ main (contextBridge, без nodeIntegration). */
const electron_1 = require("electron");
/* desktopCapturer.getSources исполняется в MAIN-процессе (monitors:sources):
   прямой вызов в renderer зависал под EDR. Таймаут 8 с, чтобы окно не висло вечно. */
electron_1.contextBridge.exposeInMainWorld("electronDesktopCapturer", {
    getSources: (_opts) => Promise.race([
        electron_1.ipcRenderer.invoke("monitors:sources"),
        new Promise((_res, rej) => setTimeout(() => rej(new Error("monitors:sources: таймаут 8 с")), 8000)),
    ]),
});
electron_1.contextBridge.exposeInMainWorld("most", {
    version: "1.0.0",
    settings: {
        get: () => electron_1.ipcRenderer.invoke("settings:get"),
        set: (patch) => electron_1.ipcRenderer.invoke("settings:set", patch),
    },
    paths: () => electron_1.ipcRenderer.invoke("paths:get"),
    host: () => electron_1.ipcRenderer.invoke("host:info"),
    monitors: () => electron_1.ipcRenderer.invoke("monitors:list"),
    /* ввод и системные действия — исполняются в main-процессе (win32.ts) */
    input: (ev) => electron_1.ipcRenderer.send("input:inject", ev),
    cad: () => electron_1.ipcRenderer.send("sys:cad"),
    sysAction: (a) => electron_1.ipcRenderer.send("sys:action", a),
    /* файлы и запись */
    saveFile: (name, base64, dir) => electron_1.ipcRenderer.invoke("file:save", name, base64, dir),
    openFileDialog: () => electron_1.ipcRenderer.invoke("file:open"),
    readFileBase64: (p) => electron_1.ipcRenderer.invoke("file:read", p),
    showInFolder: (p) => electron_1.ipcRenderer.invoke("file:reveal", p),
    /* окно / трей / автозапуск */
    window: (cmd) => electron_1.ipcRenderer.send("window:cmd", cmd),
    autostart: (on) => electron_1.ipcRenderer.invoke("autostart:set", on),
    setTrayText: (s) => electron_1.ipcRenderer.send("tray:text", s),
    requestAttention: (msg) => electron_1.ipcRenderer.send("ui:attention", msg),
    onIncoming: (cb) => electron_1.ipcRenderer.on("agent:incoming", (_e, d) => cb(d)),
    quit: () => electron_1.ipcRenderer.send("app:quit"),
});
