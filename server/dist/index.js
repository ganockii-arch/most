/**
 * МОСТ — сервер связи.
 * Node >= 22.5 (встроенный node:sqlite, БЕЗ нативных модулей и node-gyp).
 *  - WebSocket-сигнализация для знакомства пиров (агент ↔ оператор)      → /ws
 *  - REST API: пользователи, агенты, сеансы, события, политики, статистика → /api/*
 *  - Раздача статики клиента-оператора (STATIC_DIR) c SPA-fallback.
 * Пароли хранятся только как salt:SHA-256. Журнал пишется с обеих сторон.
 */
import http from "node:http";
import dgram from "node:dgram";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import { WebSocketServer, WebSocket } from "ws";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT ?? 8787);
const DB_PATH = process.env.DB_PATH ?? path.join(__dirname, "..", "data", "most.db");
const STATIC_DIR = process.env.STATIC_DIR ?? "";
const TOKEN_TTL_MS = 12 * 3600_000;
/* ─────────────────────────────── SQLite ─────────────────────────────── */
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
const db = new DatabaseSync(DB_PATH);
db.exec(`PRAGMA journal_mode = WAL;`);
db.exec(`
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT, login TEXT UNIQUE NOT NULL,
  pass TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'operator',
  blocked INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS agents(
  uid TEXT PRIMARY KEY, name TEXT, os TEXT, version TEXT,
  last_seen INTEGER, blocked INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS sessions(
  id INTEGER PRIMARY KEY AUTOINCREMENT, agent_uid TEXT NOT NULL, operator TEXT NOT NULL,
  started INTEGER NOT NULL, ended INTEGER, duration INTEGER,
  status TEXT NOT NULL DEFAULT 'active', meta TEXT
);
CREATE TABLE IF NOT EXISTS events(
  id INTEGER PRIMARY KEY AUTOINCREMENT, sid INTEGER, ts INTEGER NOT NULL,
  kind TEXT NOT NULL, text TEXT
);
CREATE TABLE IF NOT EXISTS policies( key TEXT PRIMARY KEY, value TEXT NOT NULL );
`);
const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");
const salted = (pass) => {
    const salt = crypto.randomBytes(8).toString("hex");
    return `${salt}:${sha256(salt + pass)}`;
};
const checkPass = (stored, pass) => {
    const [salt, hash] = stored.split(":");
    return !!salt && sha256(salt + pass) === hash;
};
const stmtUserByLogin = db.prepare("SELECT * FROM users WHERE login = ?");
if (!stmtUserByLogin.get("admin")) {
    db.prepare("INSERT INTO users(login, pass, role, created) VALUES (?,?,?,?)")
        .run("admin", salted("most-2026"), "admin", Date.now());
}
const defPolicies = {
    require_accept: "1",
    unattended_allowed: "1",
    max_session_min: "480",
    record_by_default: "0",
    file_transfer: "1",
    chat: "1",
    ip_whitelist: "",
};
const insPol = db.prepare("INSERT OR IGNORE INTO policies(key, value) VALUES (?,?)");
for (const [k, v] of Object.entries(defPolicies))
    insPol.run(k, v);
/* ─────────────────────────── HTTP + REST API ────────────────────────── */
const tokens = new Map();
function send(res, code, obj) {
    const body = JSON.stringify(obj);
    res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" });
    res.end(body);
}
function readBody(req) {
    return new Promise((resolve, reject) => {
        let raw = "";
        req.on("data", (c) => (raw += c));
        req.on("end", () => {
            try {
                resolve(raw ? JSON.parse(raw) : {});
            }
            catch {
                reject(new Error("bad json"));
            }
        });
        req.on("error", reject);
    });
}
function authed(req) {
    const h = req.headers.authorization ?? "";
    const tok = h.startsWith("Bearer ") ? h.slice(7) : "";
    const s = tokens.get(tok);
    if (!s)
        return null;
    if (s.exp < Date.now()) {
        tokens.delete(tok);
        return null;
    }
    return s.login;
}
const MIME = {
    ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
    ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
    ".ico": "image/x-icon", ".webm": "video/webm", ".woff2": "font/woff2",
};
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", `http://${req.headers.host}`);
    const p = url.pathname;
    if (req.method === "OPTIONS") {
        res.writeHead(204, {
            "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type,Authorization",
        });
        return res.end();
    }
    try {
        /* health */
        if (p === "/api/health")
            return send(res, 200, { ok: true, name: "most-signal", v: "1.0.0", peers: peers.size });
        /* login */
        if (p === "/api/auth/login" && req.method === "POST") {
            const { login, pass } = await readBody(req);
            const row = stmtUserByLogin.get(String(login ?? ""));
            if (!row || row.blocked || !checkPass(row.pass, String(pass ?? "")))
                return send(res, 401, { error: "Неверный логин или пароль" });
            const tok = crypto.randomBytes(24).toString("hex");
            tokens.set(tok, { login: row.login, exp: Date.now() + TOKEN_TTL_MS });
            return send(res, 200, { token: tok, login: row.login, role: row.role });
        }
        if (!p.startsWith("/api/"))
            return serveStatic(req, res, url);
        const who = authed(req);
        if (!who)
            return send(res, 401, { error: "Требуется авторизация" });
        /* ── агенты ── */
        if (p === "/api/agents" && req.method === "GET")
            return send(res, 200, db.prepare("SELECT * FROM agents ORDER BY last_seen DESC").all()
                .map((a) => ({ ...a, online: peers.has(String(a.uid)) })));
        if (p === "/api/agents/register" && req.method === "POST") {
            const { uid, name, os, version } = await readBody(req);
            db.prepare(`INSERT INTO agents(uid,name,os,version,last_seen) VALUES(?,?,?,?,?)
                  ON CONFLICT(uid) DO UPDATE SET name=?,os=?,version=?,last_seen=?`)
                .run(uid, name, os, version, Date.now(), name, os, version, Date.now());
            return send(res, 200, { ok: true });
        }
        if (p === "/api/agents/block" && req.method === "POST") {
            const { uid, blocked } = await readBody(req);
            db.prepare("UPDATE agents SET blocked=? WHERE uid=?").run(blocked ? 1 : 0, String(uid));
            return send(res, 200, { ok: true });
        }
        /* ── пользователи ── */
        if (p === "/api/users" && req.method === "GET")
            return send(res, 200, db.prepare("SELECT id,login,role,blocked,created FROM users ORDER BY id").all());
        if (p === "/api/users/block" && req.method === "POST") {
            const { id, blocked } = await readBody(req);
            db.prepare("UPDATE users SET blocked=? WHERE id=? AND login<>'admin'").run(blocked ? 1 : 0, Number(id));
            return send(res, 200, { ok: true });
        }
        /* ── сеансы ── */
        if (p === "/api/sessions" && req.method === "GET") {
            const q = url.searchParams.get("agent") ?? "";
            const rows = q
                ? db.prepare("SELECT * FROM sessions WHERE agent_uid LIKE ? ORDER BY id DESC LIMIT 500").all(`%${q}%`)
                : db.prepare("SELECT * FROM sessions ORDER BY id DESC LIMIT 500").all();
            return send(res, 200, rows);
        }
        if (p === "/api/sessions" && req.method === "POST") {
            const { agent_uid, operator, meta } = await readBody(req);
            const r = db.prepare("INSERT INTO sessions(agent_uid, operator, started, meta) VALUES(?,?,?,?)")
                .run(String(agent_uid), String(operator), Date.now(), JSON.stringify(meta ?? {}));
            logEvent(Number(r.lastInsertRowid), "start", `Сеанс начат: агент ${agent_uid}, оператор ${operator}`);
            return send(res, 200, { sid: Number(r.lastInsertRowid) });
        }
        const mEnd = p.match(/^\/api\/sessions\/(\d+)\/end$/);
        if (mEnd && req.method === "POST") {
            const sid = Number(mEnd[1]);
            const row = db.prepare("SELECT started FROM sessions WHERE id=?").get(sid);
            const dur = row ? Math.round((Date.now() - row.started) / 1000) : 0;
            db.prepare("UPDATE sessions SET ended=?, duration=?, status='closed' WHERE id=?").run(Date.now(), dur, sid);
            logEvent(sid, "end", `Сеанс завершён, длительность ${dur} c`);
            return send(res, 200, { ok: true, duration: dur });
        }
        /* ── события ── */
        if (p === "/api/events" && req.method === "GET") {
            const sid = url.searchParams.get("sid");
            const rows = sid
                ? db.prepare("SELECT * FROM events WHERE sid=? ORDER BY id DESC LIMIT 500").all(Number(sid))
                : db.prepare("SELECT * FROM events ORDER BY id DESC LIMIT 500").all();
            return send(res, 200, rows);
        }
        if (p === "/api/events" && req.method === "POST") {
            const { sid, kind, text } = await readBody(req);
            const r = logEvent(Number(sid ?? 0), String(kind), String(text ?? ""));
            return send(res, 200, { id: r });
        }
        /* ── политики ── */
        if (p === "/api/policies" && req.method === "GET") {
            const rows = db.prepare("SELECT key, value FROM policies").all();
            return send(res, 200, Object.fromEntries(rows.map((r) => [r.key, r.value])));
        }
        if (p === "/api/policies" && req.method === "PUT") {
            const body = await readBody(req);
            const up = db.prepare("INSERT INTO policies(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=?");
            for (const [k, v] of Object.entries(body))
                up.run(k, String(v), String(v));
            return send(res, 200, { ok: true });
        }
        /* ── статистика для админки ── */
        if (p === "/api/stats/overview" && req.method === "GET") {
            const now = Date.now(), day = 86_400_000;
            const today0 = new Date();
            today0.setHours(0, 0, 0, 0);
            const sessToday = db.prepare("SELECT COUNT(*) c FROM sessions WHERE started>=?").get(+today0).c;
            const minToday = db.prepare("SELECT COALESCE(SUM(duration),0) s FROM sessions WHERE started>=?").get(+today0).s;
            const series = [];
            for (let i = 13; i >= 0; i--) {
                const a = +today0 - i * day, b = a + day;
                const r = db.prepare("SELECT COUNT(*) c, COALESCE(SUM(duration),0) s FROM sessions WHERE started>=? AND started<?").get(a, b);
                series.push({ d: new Date(a).toISOString().slice(5, 10), sessions: r.c, minutes: Math.round(r.s / 60) });
            }
            return send(res, 200, {
                online_agents: [...peers.values()].filter((x) => x.role === "agent").length,
                online_operators: [...peers.values()].filter((x) => x.role === "operator").length,
                sessions_today: sessToday,
                minutes_today: Math.round(minToday / 60),
                sessions_total: db.prepare("SELECT COUNT(*) c FROM sessions").get().c,
                agents_total: db.prepare("SELECT COUNT(*) c FROM agents").get().c,
                series,
            });
        }
        return send(res, 404, { error: "Not found" });
    }
    catch (e) {
        return send(res, 500, { error: e?.message ?? "server error" });
    }
});
function logEvent(sid, kind, text) {
    const r = db.prepare("INSERT INTO events(sid, ts, kind, text) VALUES(?,?,?,?)").run(sid, Date.now(), kind, text);
    return Number(r.lastInsertRowid);
}
function serveStatic(req, res, url) {
    if (!STATIC_DIR)
        return send(res, 404, { error: "Статика не настроена (STATIC_DIR)" });
    let file = path.join(STATIC_DIR, decodeURIComponent(url.pathname));
    if (!file.startsWith(path.resolve(STATIC_DIR))) {
        res.writeHead(403);
        return res.end("forbidden");
    }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory())
        file = path.join(STATIC_DIR, "index.html");
    if (!fs.existsSync(file))
        return send(res, 404, { error: "Not found" });
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] ?? "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
}
const peers = new Map();
const genAgentId = () => {
    for (;;) {
        const id = String(Math.floor(100_000_000 + Math.random() * 900_000_000));
        if (!peers.has(id))
            return id;
    }
};
const wss = new WebSocketServer({ server, path: "/ws" });
wss.on("connection", (ws) => {
    let me = null;
    const to = (id, msg) => peers.get(id)?.ws.send(JSON.stringify(msg));
    /* снятие busy у пары оператор↔агент (decline / session-end / разрыв WS) */
    const releasePair = (id) => {
        const a = peers.get(id);
        if (!a || !a.partner) {
            if (a) {
                a.busy = false;
            }
            return;
        }
        const bId = a.partner;
        a.busy = false;
        a.partner = null;
        const b = peers.get(bId);
        if (b) {
            b.busy = false;
            b.partner = null;
        }
    };
    const heartbeat = setInterval(() => { if (ws.readyState === WebSocket.OPEN)
        ws.ping(); }, 25_000);
    ws.on("message", (raw) => {
        let m;
        try {
            m = JSON.parse(raw.toString());
        }
        catch {
            return;
        }
        switch (m.t) {
            case "hello": {
                if (m.role === "agent") {
                    const id = m.uid && !peers.has(String(m.uid)) ? String(m.uid) : genAgentId();
                    me = { ws, role: "agent", id, name: m.name ?? "Агент", busy: false, partner: null };
                    peers.set(id, me);
                    db.prepare(`INSERT INTO agents(uid,name,os,version,last_seen) VALUES(?,?,?,?,?)
                      ON CONFLICT(uid) DO UPDATE SET name=?,os=?,version=?,last_seen=?`)
                        .run(id, m.name ?? "Агент", m.os ?? "", m.version ?? "", Date.now(), m.name ?? "Агент", m.os ?? "", m.version ?? "", Date.now());
                    ws.send(JSON.stringify({ t: "hello-ok", id, v: "most-signal/1.0.0" }));
                }
                else {
                    const id = "op-" + crypto.randomBytes(3).toString("hex");
                    me = { ws, role: "operator", id, name: m.name ?? "Оператор", busy: false, partner: null };
                    peers.set(id, me);
                    ws.send(JSON.stringify({ t: "hello-ok", id, v: "most-signal/1.0.0" }));
                }
                break;
            }
            case "ping":
                ws.send(JSON.stringify({ t: "pong", ts: m.ts ?? Date.now() }));
                break;
            case "call": {
                if (!me)
                    return;
                const agent = peers.get(String(m.to));
                if (!agent || agent.role !== "agent")
                    return ws.send(JSON.stringify({ t: "error", msg: "Агент не в сети или ID неверен" }));
                const row = db.prepare("SELECT blocked FROM agents WHERE uid=?").get(agent.id);
                if (row?.blocked)
                    return ws.send(JSON.stringify({ t: "error", msg: "Агент заблокирован администратором" }));
                if (agent.busy)
                    return ws.send(JSON.stringify({ t: "busy" }));
                me.busy = true;
                agent.busy = true;
                me.partner = agent.id;
                agent.partner = me.id; // запоминаем пару
                logEvent(0, "call", `Запрос подключения: оператор ${me.id} → агент ${agent.id}`);
                to(agent.id, { t: "call", from: me.id, pass: m.pass ?? "", name: me.name });
                break;
            }
            case "accept":
                if (me) {
                    to(String(m.to), { t: "accept" });
                    logEvent(0, "accept", `Агент ${me.id} принял запрос`);
                }
                break;
            case "decline":
                if (me) {
                    to(String(m.to), { t: "decline", reason: m.reason });
                    releasePair(me.id);
                }
                break;
            case "offer":
            case "answer":
            case "ice":
                if (me)
                    to(String(m.to), { t: m.t, sdp: m.sdp, cand: m.cand });
                break;
            case "session-start": {
                if (!me || me.role !== "agent")
                    return;
                const r = db.prepare("INSERT INTO sessions(agent_uid, operator, started, meta) VALUES(?,?,?,?)")
                    .run(me.id, String(m.op ?? ""), Date.now(), JSON.stringify(m.meta ?? {}));
                const sid = Number(r.lastInsertRowid);
                logEvent(sid, "start", `Сеанс начат (агент ${me.id}, оператор ${m.op})`);
                ws.send(JSON.stringify({ t: "session-ack", sid }));
                to(String(m.op), { t: "session-ack", sid });
                break;
            }
            case "session-end": {
                if (!me)
                    return;
                const row = db.prepare("SELECT started FROM sessions WHERE id=?").get(Number(m.sid));
                if (row) {
                    const dur = Math.round((Date.now() - row.started) / 1000);
                    db.prepare("UPDATE sessions SET ended=?, duration=?, status='closed' WHERE id=?").run(Date.now(), dur, Number(m.sid));
                    logEvent(Number(m.sid), "end", `Сеанс завершён: ${m.reason ?? ""} (${dur} c)`);
                }
                releasePair(me.id); // сеанс закрыт — оба пира снова свободны
                break;
            }
            case "event":
                logEvent(Number(m.sid ?? 0), String(m.kind ?? "info"), String(m.text ?? ""));
                break;
        }
    });
    ws.on("close", () => {
        clearInterval(heartbeat);
        if (me) {
            releasePair(me.id); // разрыв WS любого из пары снимает busy у обоих
            if (me.role === "agent")
                db.prepare("UPDATE agents SET last_seen=? WHERE uid=?").run(Date.now(), me.id);
            logEvent(0, me.role === "agent" ? "offline" : "op-offline", `${me.role === "agent" ? "Агент" : "Оператор"} ${me.id} отключился`);
            peers.delete(me.id);
        }
    });
    ws.on("error", () => ws.close());
});
/* ──────────────────── Встроенный STUN (UDP 3478, RFC 5389) ────────────────────
   Отвечает на Binding-Request (0x0001) пакетом Binding-Success с атрибутом
   XOR-MAPPED-ADDRESS (magic cookie 0x2112A442). Позволяет строить P2P в LAN/за NAT
   без внешнего STUN-сервера и без coturn. */
const STUN_PORT = Number(process.env.STUN_PORT ?? 3478);
const STUN_MAGIC = 0x2112a442;
const stun = dgram.createSocket("udp4");
stun.on("message", (msg, rinfo) => {
    try {
        if (msg.length < 20)
            return;
        if (msg.readUInt16BE(0) !== 0x0001)
            return; // только Binding-Request
        const ip = rinfo.address.split(".").map(Number);
        if (ip.length !== 4 || ip.some((n) => Number.isNaN(n)))
            return; // IPv4 only
        const txid = msg.subarray(8, 20);
        const xport = (rinfo.port ^ (STUN_MAGIC >>> 16)) & 0xffff;
        const xaddr = (((ip[0] ^ ((STUN_MAGIC >>> 24) & 0xff)) << 24) |
            ((ip[1] ^ ((STUN_MAGIC >>> 16) & 0xff)) << 16) |
            ((ip[2] ^ ((STUN_MAGIC >>> 8) & 0xff)) << 8) |
            (ip[3] ^ (STUN_MAGIC & 0xff))) >>> 0;
        const res = Buffer.alloc(32); // 20 header + 12 (XOR-MAPPED-ADDRESS)
        res.writeUInt16BE(0x0101, 0); // Binding-Success-Response
        res.writeUInt16BE(12, 2); // длина атрибутов
        res.writeUInt32BE(STUN_MAGIC, 4);
        txid.copy(res, 8); // эхо transaction id
        res.writeUInt16BE(0x0020, 20); // XOR-MAPPED-ADDRESS
        res.writeUInt16BE(8, 22);
        res.writeUInt8(0x00, 24); // reserved
        res.writeUInt8(0x01, 25); // family: IPv4
        res.writeUInt16BE(xport, 26);
        res.writeUInt32BE(xaddr, 28);
        stun.send(res, rinfo.port, rinfo.address);
    }
    catch { /* повреждённые пакеты игнорируем */ }
});
stun.on("error", (e) => console.warn("[most] STUN-сокет недоступен:", e?.message));
stun.bind(STUN_PORT, "0.0.0.0", () => console.log(`STUN: udp 0.0.0.0:${STUN_PORT}`));
server.listen(PORT, "0.0.0.0", () => {
    console.log(`\n  ┌────────────────────────────────────────────┐`);
    console.log(`  │  МОСТ · сервер связи v1.0.0                │`);
    console.log(`  │  REST + статика : http://0.0.0.0:${PORT}      │`);
    console.log(`  │  Сигнализация   : ws://0.0.0.0:${PORT}/ws     │`);
    console.log(`  │  БД             : ${DB_PATH.slice(0, 24)}…  │`);
    console.log(`  └────────────────────────────────────────────┘\n`);
});
//# sourceMappingURL=index.js.map