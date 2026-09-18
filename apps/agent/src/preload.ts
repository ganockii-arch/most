/** МОСТ Агент — безопасный мост renderer ↔ main (contextBridge, без nodeIntegration). */
import { contextBridge, ipcRenderer } from "electron";

/* desktopCapturer.getSources исполняется в MAIN-процессе (monitors:sources):
   прямой вызов в renderer зависал под EDR. Таймаут 8 с, чтобы окно не висло вечно. */
contextBridge.exposeInMainWorld("electronDesktopCapturer", {
  getSources: (_opts: { types: string[]; thumbnailSize?: { width: number; height: number } }) =>
    Promise.race([
      ipcRenderer.invoke("monitors:sources") as Promise<{ id: string; name: string; display_id: string }[]>,
      new Promise<never>((_res, rej) => setTimeout(() => rej(new Error("monitors:sources: таймаут 8 с")), 8000)),
    ]),
});

contextBridge.exposeInMainWorld("most", {
  version: "1.0.0",
  settings: {
    get: () => ipcRenderer.invoke("settings:get"),
    set: (patch: unknown) => ipcRenderer.invoke("settings:set", patch),
  },
  paths: () => ipcRenderer.invoke("paths:get"),
  host: () => ipcRenderer.invoke("host:info"),
  monitors: () => ipcRenderer.invoke("monitors:list"),
  /* ввод и системные действия — исполняются в main-процессе (win32.ts) */
  input: (ev: unknown) => ipcRenderer.send("input:inject", ev),
  cad: () => ipcRenderer.send("sys:cad"),
  sysAction: (a: "lock" | "taskmgr" | "logout") => ipcRenderer.send("sys:action", a),
  /* файлы и запись */
  saveFile: (name: string, base64: string, dir: "downloads" | "recordings") =>
    ipcRenderer.invoke("file:save", name, base64, dir),
  openFileDialog: () => ipcRenderer.invoke("file:open"),
  readFileBase64: (p: string) => ipcRenderer.invoke("file:read", p),
  showInFolder: (p: string) => ipcRenderer.invoke("file:reveal", p),
  /* окно / трей / автозапуск */
  window: (cmd: "show" | "hide" | "close" | "minimize") => ipcRenderer.send("window:cmd", cmd),
  autostart: (on: boolean) => ipcRenderer.invoke("autostart:set", on),
  setTrayText: (s: string) => ipcRenderer.send("tray:text", s),
  requestAttention: (msg: string) => ipcRenderer.send("ui:attention", msg),
  onIncoming: (cb: (d: unknown) => void) => ipcRenderer.on("agent:incoming", (_e, d) => cb(d)),
  quit: () => ipcRenderer.send("app:quit"),
});
