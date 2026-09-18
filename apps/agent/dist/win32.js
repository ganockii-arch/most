"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.screenBounds = screenBounds;
exports.inject = inject;
exports.sendCAD = sendCAD;
exports.systemAction = systemAction;
exports.hostInfo = hostInfo;
/**
 * МОСТ Агент — инъекция мыши и клавиатуры в Windows через Win32 SendInput.
 * koffi — только prebuilt-бинари, БЕЗ node-gyp и нативной компиляции.
 * Координаты приходят от оператора НОРМИРОВАННЫМИ (0..1) — масштабируем под
 * виртуальный рабочий стол (все мониторы, GetSystemMetrics SM_*VIRTUALSCREEN).
 *
 * macOS/Linux: архитектура заложена (интерфейс inject/systemAction), реализации
 * подключаются отдельными модулями (например uiohook-napi, prebuilt).
 */
const koffi_1 = __importDefault(require("koffi"));
const node_os_1 = __importDefault(require("node:os"));
const IS_WIN = process.platform === "win32";
const X64 = process.arch === "x64" || process.arch === "arm64";
const INPUT_SIZE = X64 ? 40 : 28;
const UNI_OFF = X64 ? 8 : 4; // смещение union внутри INPUT
const MOUSEEVENTF_MOVE = 0x0001, LEFTDOWN = 0x0002, LEFTUP = 0x0004, RIGHTDOWN = 0x0008, RIGHTUP = 0x0010, MIDDLEDOWN = 0x0020, MIDDLEUP = 0x0040, XDOWN = 0x0080, XUP = 0x0100, WHEEL = 0x0800, HWHEEL = 0x1000, ABSOLUTE = 0x8000, VIRTUALDESKTOP = 0x4000;
const INPUT_MOUSE = 0, INPUT_KEYBOARD = 1;
const KEYEVENTF_EXTENDEDKEY = 0x0001, KEYEVENTF_KEYUP = 0x0002, KEYEVENTF_SCANCODE = 0x0008;
const SM_XVIRTUALSCREEN = 76, SM_YVIRTUALSCREEN = 77, SM_CXVIRTUALSCREEN = 78, SM_CYVIRTUALSCREEN = 79;
const WHEEL_DELTA = 120;
let SendInput = null, GetSystemMetrics = null, MapVirtualKeyW = null;
if (IS_WIN) {
    try {
        const user32 = koffi_1.default.load("user32.dll");
        /* koffi не знает алиас UINT — используем стандартные C-типы */
        SendInput = user32.func("uint32_t SendInput(uint32_t cInputs, void *pInputs, int cbSize)");
        GetSystemMetrics = user32.func("int GetSystemMetrics(int nIndex)");
        MapVirtualKeyW = user32.func("uint32_t MapVirtualKeyW(uint32_t uCode, uint32_t uMapType)");
    }
    catch (e) {
        console.error("[most] не удалось загрузить user32.dll:", e);
    }
}
function screenBounds() {
    if (!IS_WIN || !GetSystemMetrics)
        return { x: 0, y: 0, w: 1920, h: 1080 };
    return {
        x: GetSystemMetrics(SM_XVIRTUALSCREEN), y: GetSystemMetrics(SM_YVIRTUALSCREEN),
        w: GetSystemMetrics(SM_CXVIRTUALSCREEN) || 1920, h: GetSystemMetrics(SM_CYVIRTUALSCREEN) || 1080,
    };
}
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const toAbs = (v) => Math.round(clamp01(v) * 65535);
function mouseInput(dx, dy, data, flags) {
    const b = Buffer.alloc(INPUT_SIZE);
    b.writeUInt32LE(INPUT_MOUSE, 0);
    b.writeInt32LE(dx, UNI_OFF);
    b.writeInt32LE(dy, UNI_OFF + 4);
    b.writeUInt32LE(data >>> 0, UNI_OFF + 8);
    b.writeUInt32LE(flags >>> 0, UNI_OFF + 12);
    b.writeUInt32LE(0, UNI_OFF + 16); // time
    if (X64)
        b.writeBigUInt64LE(0n, UNI_OFF + 24);
    else
        b.writeUInt32LE(0, UNI_OFF + 20);
    return b;
}
function keyInput(vk, scan, flags) {
    const b = Buffer.alloc(INPUT_SIZE);
    b.writeUInt32LE(INPUT_KEYBOARD, 0);
    b.writeUInt16LE(vk & 0xffff, UNI_OFF);
    b.writeUInt16LE(scan & 0xffff, UNI_OFF + 2);
    b.writeUInt32LE(flags >>> 0, UNI_OFF + 4);
    b.writeUInt32LE(0, UNI_OFF + 8); // time
    if (X64)
        b.writeBigUInt64LE(0n, UNI_OFF + 16);
    else
        b.writeUInt32LE(0, UNI_OFF + 12);
    return b;
}
function send(buf) {
    if (!IS_WIN || !SendInput) {
        if (IS_WIN)
            console.warn("[most] SendInput недоступен");
        return;
    }
    SendInput(1, buf, INPUT_SIZE);
}
const BUTTON_FLAGS = {
    0: [LEFTDOWN, LEFTUP], 1: [MIDDLEDOWN, MIDDLEUP], 2: [RIGHTDOWN, RIGHTUP],
    3: [XDOWN, XUP], 4: [XDOWN, XUP],
};
/* KeyboardEvent.code → virtual key (основные коды Windows) */
const VK = {
    Backspace: 0x08, Tab: 0x09, Enter: 0x0d, ShiftLeft: 0x10, ShiftRight: 0x10,
    ControlLeft: 0x11, ControlRight: 0x11, AltLeft: 0x12, AltRight: 0x12,
    Pause: 0x13, CapsLock: 0x14, Escape: 0x1b, Space: 0x20,
    PageUp: 0x21, PageDown: 0x22, End: 0x23, Home: 0x24,
    ArrowLeft: 0x25, ArrowUp: 0x26, ArrowRight: 0x27, ArrowDown: 0x28,
    PrintScreen: 0x2c, Insert: 0x2d, Delete: 0x2e,
    MetaLeft: 0x5b, MetaRight: 0x5c, ContextMenu: 0x5d,
    NumLock: 0x90, ScrollLock: 0x91,
    Semicolon: 0xba, Equal: 0xbb, Comma: 0xbc, Minus: 0xbd, Period: 0xbe,
    Slash: 0xbf, Backquote: 0xc0, BracketLeft: 0xdb, Backslash: 0xdc,
    BracketRight: 0xdd, Quote: 0xde,
};
for (let i = 0; i < 26; i++)
    VK["Key" + String.fromCharCode(65 + i)] = 0x41 + i;
for (let i = 0; i <= 9; i++)
    VK["Digit" + i] = 0x30 + i;
for (let i = 1; i <= 12; i++)
    VK["F" + i] = 0x6f + i;
const EXTENDED = new Set(["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", "Insert", "Delete",
    "Home", "End", "PageUp", "PageDown", "Enter", "MetaLeft", "MetaRight", "ControlRight", "AltRight", "PrintScreen"]);
function inject(ev) {
    if (!IS_WIN) {
        console.log(`[most] (демо-инжекшен вне Windows) ${ev.k}`, ev.code ?? "");
        return;
    }
    switch (ev.k) {
        case "move":
            send(mouseInput(toAbs(ev.x), toAbs(ev.y), 0, MOUSEEVENTF_MOVE | ABSOLUTE | VIRTUALDESKTOP));
            break;
        case "down":
        case "up":
        case "dbl": {
            const [dn, up] = BUTTON_FLAGS[ev.b] ?? BUTTON_FLAGS[0];
            send(mouseInput(toAbs(ev.x), toAbs(ev.y), 0, MOUSEEVENTF_MOVE | ABSOLUTE | VIRTUALDESKTOP));
            send(mouseInput(0, 0, 0, ev.k === "up" ? up : dn));
            if (ev.k === "dbl")
                send(mouseInput(0, 0, 0, dn));
            break;
        }
        case "wheel": {
            send(mouseInput(toAbs(ev.x), toAbs(ev.y), 0, MOUSEEVENTF_MOVE | ABSOLUTE | VIRTUALDESKTOP));
            if (ev.dy)
                send(mouseInput(0, 0, Math.round(ev.dy * WHEEL_DELTA), WHEEL));
            if (ev.dx)
                send(mouseInput(0, 0, Math.round(ev.dx * WHEEL_DELTA), HWHEEL));
            break;
        }
        case "key": {
            let vk = VK[ev.code];
            if (!vk && ev.code.startsWith("Numpad")) {
                const d = ev.code.slice(6);
                vk = /^[0-9]$/.test(d) ? 0x60 + Number(d)
                    : d === "Add" ? 0x6b : d === "Subtract" ? 0x6d : d === "Multiply" ? 0x6a
                        : d === "Divide" ? 0x6f : d === "Decimal" ? 0x6e : d === "Enter" ? 0x0d : 0;
            }
            if (!vk && ev.key && ev.key.length === 1) {
                const up = ev.key.toUpperCase();
                if (/^[A-ZА-ЯЁ]$/.test(up))
                    vk = up.charCodeAt(0) > 127 ? 0 : up.charCodeAt(0); // латиница напрямую
            }
            if (!vk)
                return; // нераспознанный код — безопасно игнорируем
            let flags = 0;
            if (EXTENDED.has(ev.code))
                flags |= KEYEVENTF_EXTENDEDKEY;
            if (!ev.down)
                flags |= KEYEVENTF_KEYUP;
            const scan = MapVirtualKeyW ? MapVirtualKeyW(vk, 0) : 0;
            send(keyInput(vk, scan, flags));
            // Кириллица: VK не различает раскладки, отправляем скан-код через KEYEVENTF_SCANCODE
            if (ev.key && /[а-яёА-ЯЁ]/.test(ev.key) && ev.down && !ev.repeat) {
                // печатаем через VK_PACKET (универсальный путь для Unicode-символов)
                send(keyInput(0, ev.key.charCodeAt(0), KEYEVENTF_SCANCODE | 0x0004)); // 0x0004 = UNICODE
                send(keyInput(0, ev.key.charCodeAt(0), KEYEVENTF_SCANCODE | 0x0004 | KEYEVENTF_KEYUP));
            }
            break;
        }
    }
}
/** Ctrl+Alt+Del: пытаемся SendInput (работает при запуске с правами пользователя).
 *  Точка расширения: SAS-служба (SendSAS) для доменных политик — см. README. */
function sendCAD() {
    if (!IS_WIN)
        return console.log("[most] CAD недоступен вне Windows");
    const dn = (vk, ext = false) => send(keyInput(vk, 0, ext ? KEYEVENTF_EXTENDEDKEY : 0));
    const up = (vk, ext = false) => send(keyInput(vk, 0, (ext ? KEYEVENTF_EXTENDEDKEY : 0) | KEYEVENTF_KEYUP));
    dn(0x11);
    dn(0x12);
    dn(0x2e);
    up(0x2e);
    up(0x12);
    up(0x11);
}
function systemAction(action) {
    if (!IS_WIN)
        return console.log("[most] системное действие вне Windows:", action);
    const { execFile } = require("node:child_process");
    if (action === "lock")
        execFile("rundll32.exe", ["user32.dll,LockWorkStation"]);
    else if (action === "taskmgr")
        execFile("taskmgr.exe", []);
    else if (action === "logout")
        execFile("shutdown", ["/l"]);
}
function hostInfo() {
    return {
        platform: process.platform, arch: process.arch, hostname: node_os_1.default.hostname(),
        cpus: node_os_1.default.cpus()[0]?.model ?? "?", mem: Math.round(node_os_1.default.totalmem() / 1073741824) + " ГБ",
        release: node_os_1.default.release(), win: IS_WIN,
    };
}
