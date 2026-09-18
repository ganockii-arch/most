"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentSession = void 0;
const sha256hex = async (s) => {
    const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
};
const genPass = (n = 6) => {
    const abc = "23456789abcdefghjkmnpqrstuvwxyz";
    let s = "";
    const a = new Uint32Array(n);
    crypto.getRandomValues(a);
    for (let i = 0; i < n; i++)
        s += abc[a[i] % abc.length];
    return s;
};
const CHUNK = 64 * 1024; // байт на кусок (base64)
class AgentSession {
    hooks;
    ws = null;
    pc = null;
    dc = null;
    stream = null;
    rec = null;
    recChunks = [];
    statsTimer = null;
    opts = null;
    attempt = 0;
    reconnectT = null;
    manualClose = false;
    iceQ = [];
    opId = "";
    sid = 0;
    startedAt = 0;
    incoming = new Map();
    id = "";
    oneTimePass = genPass();
    constructor(hooks) {
        this.hooks = hooks;
    }
    /* ── подключение к брокеру (с автореконнектом каждые 3 с) ── */
    connect(s) {
        this.opts = s;
        this.manualClose = false;
        this.attempt = 0;
        if (this.reconnectT) {
            clearTimeout(this.reconnectT);
            this.reconnectT = null;
        }
        this.open();
    }
    open() {
        if (!this.opts)
            return;
        this.hooks.onState(this.attempt ? "reconnecting" : "connecting", { attempt: this.attempt });
        let ws;
        try {
            ws = new WebSocket(this.opts.broker);
        }
        catch {
            this.hooks.onLog("error", "Некорректный адрес брокера");
            this.scheduleReconnect();
            return;
        }
        this.ws = ws;
        ws.onopen = () => {
            this.attempt = 0;
            ws.send(JSON.stringify({ t: "hello", role: "agent", name: this.opts.name ?? "Агент", uid: this.opts.persistentId || undefined, os: "windows", version: window.most?.version ?? "1.0.0" }));
        };
        ws.onmessage = (e) => this.onSignal(JSON.parse(e.data));
        ws.onclose = () => { if (this.ws === ws)
            this.ws = null; this.scheduleReconnect(); };
        ws.onerror = () => this.hooks.onLog("error", "Ошибка соединения с брокером");
    }
    scheduleReconnect() {
        if (this.manualClose || !this.opts) {
            this.hooks.onState("offline");
            return;
        }
        this.attempt++;
        this.hooks.onState("reconnecting", { attempt: this.attempt });
        this.hooks.onLog("reconnect", `Связь с брокером потеряна — переподключение, попытка ${this.attempt} (через 3 с)`);
        this.reconnectT = window.setTimeout(() => { this.reconnectT = null; this.open(); }, 3000);
    }
    send(o) { if (this.ws?.readyState === WebSocket.OPEN)
        this.ws.send(JSON.stringify(o)); }
    dsend(o) { if (this.dc?.readyState === "open")
        this.dc.send(JSON.stringify(o)); }
    async onSignal(m) {
        switch (m.t) {
            case "hello-ok":
                this.id = m.id;
                this.oneTimePass = genPass(); // одноразовый пароль свежий на каждое подключение
                this.hooks.onState("online");
                this.hooks.onLog("online", `Агент в сети, ID ${m.id}`);
                window.most?.setTrayText?.(this.id);
                break;
            case "call": {
                this.opId = m.from;
                const settings = await window.most.settings.get();
                let ok = false;
                if (settings.unattended && settings.passHash) {
                    /* неконтролируемый доступ: хэш сверяется, ТОЛЬКО если постоянный пароль задан */
                    ok = (await sha256hex(String(m.pass))) === settings.passHash;
                    this.hooks.onLog("auth", ok ? "Неконтролируемый доступ: пароль верен" : "Неконтролируемый доступ: НЕВЕРНЫЙ пароль");
                    if (!ok) {
                        this.send({ t: "decline", to: m.from, reason: "Неверный пароль" });
                        break;
                    }
                }
                else {
                    /* пароль не задан (или режим выключен) — интерактивный запрос, как обычно */
                    this.hooks.onState("request", { from: m.from, name: m.name });
                    window.most?.requestAttention?.(`Запрос удалённого доступа от «${m.name ?? m.from}»`);
                    ok = await Promise.race([
                        this.hooks.prompt({ from: m.from, name: m.name ?? m.from }),
                        new Promise((res) => setTimeout(() => res(false), 30_000)),
                    ]);
                    if (!ok) {
                        this.send({ t: "decline", to: m.from, reason: "Отклонено на хосте" });
                        this.hooks.onLog("decline", `Запрос оператора ${m.from} отклонён`);
                        break;
                    }
                }
                this.send({ t: "accept", to: m.from });
                this.hooks.onLog("accept", `Доступ разрешён оператору ${m.from}`);
                break;
            }
            case "offer":
                await this.startAnswer(m.sdp);
                break;
            case "ice":
                /* trickle-гонка: пока экран захватывается и offer не применён — кандидаты в очередь */
                if (m.cand) {
                    if (this.pc && this.pc.remoteDescription) {
                        try {
                            await this.pc.addIceCandidate(m.cand);
                        }
                        catch { /* гонка trickle, не критично */ }
                    }
                    else
                        this.iceQ.push(m.cand);
                }
                break;
            case "session-ack":
                this.sid = m.sid;
                this.hooks.onLog("session", `Сеанс #${m.sid} зарегистрирован сервером`);
                break;
        }
    }
    /* ── WebRTC: ответ, захват экрана ── */
    async startAnswer(sdp) {
        this.hooks.onState("starting");
        this.hooks.onLog("offer", "Получен offer — захват экрана");
        const settings = await window.most.settings.get();
        // desktopCapturer исполняется в main-процессе (monitors:sources, таймаут 8 с).
        // Если недоступен/завис — берём весь экран без явного sourceId.
        let sourceId = settings.monitorId || undefined;
        if (!sourceId) {
            try {
                const sources = await window.electronDesktopCapturer?.getSources({ types: ["screen"], thumbnailSize: { width: 160, height: 90 } }) ?? [];
                sourceId = sources[0]?.id;
            }
            catch (e) {
                this.hooks.onLog("error", "desktopCapturer: " + (e?.message ?? e) + " — беру весь экран");
            }
        }
        const fps = Number(settings.fps ?? 30);
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({
                audio: false,
                video: {
                    mandatory: {
                        chromeMediaSource: "desktop",
                        ...(sourceId ? { chromeMediaSourceId: sourceId } : {}),
                    },
                },
            });
        }
        catch (e) {
            this.hooks.onLog("error", "Не удалось захватить экран: " + e?.message);
            this.send({ t: "decline", to: this.opId, reason: "Нет доступа к экрану" });
            this.hooks.onState("online");
            return;
        }
        this.hooks.onLog("capture", "Экран захвачен, строю P2P");
        const ice = [{ urls: settings.stun || "stun:127.0.0.1:3478" }];
        if (settings.turnUrl)
            ice.push({ urls: settings.turnUrl, username: settings.turnUser, credential: settings.turnCred });
        this.pc = new RTCPeerConnection({ iceServers: ice });
        const pc = this.pc, stream = this.stream;
        if (!stream || !pc)
            return; // guard: без потока/пира сеанс не стартует
        for (const tr of stream.getTracks())
            pc.addTrack(tr, stream);
        pc.ondatachannel = (e) => this.bindDataChannel(e.channel);
        pc.onicecandidate = (e) => this.send({ t: "ice", to: this.opId, cand: e.candidate?.toJSON() ?? null });
        pc.onconnectionstatechange = () => {
            const st = pc.connectionState;
            if (st === "connected")
                this.hooks.onLog("pc", "PC: connected");
            else if (st === "failed" || st === "disconnected")
                this.hooks.onLog("pc", `PC: ${st}`);
        };
        await pc.setRemoteDescription({ type: "offer", sdp });
        await this.flushIce(); // применить кандидатов оператора, пришедших до offer
        const ans = await pc.createAnswer();
        await pc.setLocalDescription(ans);
        this.send({ t: "answer", to: this.opId, sdp: ans.sdp });
        this.hooks.onLog("answer", "Answer отправлен");
        /* битрейт по качеству */
        const kbps = settings.quality === "low" ? 900 : settings.quality === "high" ? 8000 : 3500;
        for (const s of pc.getSenders()) {
            if (s.track?.kind === "video") {
                const p = s.getParameters();
                p.encodings = [{ maxBitrate: kbps * 1000, maxFramerate: fps }];
                s.setParameters(p).catch(() => { });
            }
        }
    }
    async flushIce() {
        const q = this.iceQ;
        this.iceQ = [];
        for (const c of q) {
            try {
                await this.pc?.addIceCandidate(c);
            }
            catch { /* гонка trickle */ }
        }
        this.hooks.onLog("ice", q.length ? `ICE применён (${q.length} кандидатов из очереди)` : "ICE применён");
    }
    bindDataChannel(dc) {
        this.dc = dc;
        dc.onopen = () => {
            this.hooks.onState("active");
            this.hooks.onDataChannel(true);
            this.startedAt = Date.now();
            const v = this.stream?.getVideoTracks()[0]?.getSettings();
            this.dsend({ t: "screen-info", w: v?.width ?? 1920, h: v?.height ?? 1080, mon: "primary" });
            this.send({ t: "session-start", op: this.opId, meta: { w: v?.width, h: v?.height } });
            this.hooks.onLog("dc", "DataChannel открыт");
            this.hooks.onLog("start", "Сеанс удалённого доступа активен");
            this.statsTimer = window.setInterval(() => this.pushStats(), 2000);
        };
        dc.onclose = () => { this.hooks.onDataChannel(false); this.endSession("DataChannel закрыт"); };
        dc.onmessage = (e) => this.onDc(e.data);
    }
    onDc(raw) {
        if (typeof raw !== "string")
            return;
        const m = JSON.parse(raw);
        switch (m.t) {
            case "input":
                window.most?.input?.(m);
                break;
            case "chat":
                this.hooks.onChat({ from: "operator", msg: m.msg, ts: m.ts });
                break;
            case "cad":
                window.most?.cad?.();
                this.hooks.onLog("cad", "Оператор запросил Ctrl+Alt+Del");
                break;
            case "sys":
                window.most?.sysAction?.(m.action);
                this.hooks.onLog("sys", `Системное действие: ${m.action}`);
                break;
            case "ping":
                this.dsend({ t: "pong", ts: m.ts });
                break;
            case "file-meta":
                this.incoming.set(m.fid, { meta: { name: m.name, size: m.size }, parts: [], got: 0 });
                this.hooks.onFile({ name: m.name, size: m.size, got: 0, dir: "to-host" });
                break;
            case "file-chunk": {
                const f = this.incoming.get(m.fid);
                if (!f)
                    return;
                f.parts[m.seq] = m.data;
                f.got += m.data.length;
                this.hooks.onFile({ name: f.meta.name, size: f.meta.size, got: f.got, dir: "to-host" });
                this.dsend({ t: "file-ack", fid: m.fid, seq: m.seq });
                break;
            }
            case "file-done": {
                const f = this.incoming.get(m.fid);
                if (!f)
                    return;
                Promise.resolve(window.most?.saveFile?.(f.meta.name, f.parts.join(""), "downloads")).then((p) => {
                    if (p)
                        this.hooks.onLog("file", `Файл «${f.meta.name}» сохранён: ${p}`);
                    this.hooks.onFile({ name: f.meta.name, size: f.meta.size, got: f.meta.size, dir: "to-host" });
                }).catch((e) => this.hooks.onLog("error", "Ошибка сохранения файла: " + (e?.message ?? e)));
                this.incoming.delete(m.fid);
                break;
            }
        }
    }
    async pushStats() {
        if (!this.pc)
            return;
        try {
            const st = await this.pc.getStats();
            let fps = 0, kbps = 0, last = null;
            st.forEach((r) => { if (r.type === "outbound-rtp" && r.kind === "video")
                last = r; });
            if (last) {
                fps = last.framesPerSecond ?? 0;
                kbps = Math.round(((last.bytesSent ?? 0) * 8) / Math.max(1, (Date.now() - this.startedAt)) / 1000);
            }
            this.dsend({ t: "stats", fps, kbps });
        }
        catch { /* stats best-effort */ }
    }
    /* ── файлы: хост → оператор ── */
    async sendFileToOperator() {
        const f = await window.most.openFileDialog();
        if (!f || !this.dc)
            return;
        this.hooks.onFile({ name: f.name, size: f.size, got: 0, dir: "to-op" });
        const b64 = await window.most.readFileBase64(f.path);
        const fid = Math.random().toString(36).slice(2, 10);
        this.dsend({ t: "file-meta", fid, name: f.name, size: f.size, dir: "to-op" });
        const total = Math.ceil(b64.length / CHUNK);
        for (let seq = 0; seq < total; seq++) {
            const data = b64.slice(seq * CHUNK, (seq + 1) * CHUNK);
            this.dsend({ t: "file-chunk", fid, seq, data });
            this.hooks.onFile({ name: f.name, size: f.size, got: Math.min(f.size, (seq + 1) * CHUNK * 0.75), dir: "to-op" });
            if (seq % 4 === 3)
                await new Promise((r) => setTimeout(r, 0)); // даём каналу дышать
        }
        this.dsend({ t: "file-done", fid, ok: true });
        this.hooks.onLog("file", `Файл «${f.name}» отправлен оператору`);
    }
    /* ── запись экрана ── */
    toggleRecording() {
        if (this.rec && this.rec.state === "recording") {
            this.rec.stop();
            return false;
        }
        if (!this.stream)
            return false;
        this.recChunks = [];
        this.rec = new MediaRecorder(this.stream, { mimeType: "video/webm" });
        this.rec.ondataavailable = (e) => e.data.size && this.recChunks.push(e.data);
        this.rec.onstop = async () => {
            const blob = new Blob(this.recChunks, { type: "video/webm" });
            const b64 = await blobToBase64(blob);
            const name = `МОСТ-${new Date().toISOString().replace(/[:.]/g, "-")}.webm`;
            const p = await window.most.saveFile(name, b64, "recordings");
            this.hooks.onLog("record", `Запись сохранена: ${p} (${(blob.size / 1048576).toFixed(1)} МБ)`);
        };
        this.rec.start(1000);
        this.hooks.onLog("record", "Запись экрана начата");
        return true;
    }
    chat(msg) {
        this.dsend({ t: "chat", from: "agent", msg, ts: Date.now() });
        this.hooks.onChat({ from: "agent", msg, ts: Date.now() });
    }
    endSession(reason) {
        if (this.statsTimer) {
            clearInterval(this.statsTimer);
            this.statsTimer = null;
        }
        if (this.sid)
            this.send({ t: "session-end", sid: this.sid, reason });
        this.dc?.close();
        this.pc?.close();
        this.stream?.getTracks().forEach((t) => t.stop());
        this.dc = null;
        this.pc = null;
        this.stream = null;
        this.sid = 0;
        this.opId = "";
        this.iceQ = []; // сброс состояния пары — агент снова свободен
        this.oneTimePass = genPass();
        this.hooks.onState("online");
        this.hooks.onLog("end", `Сеанс завершён: ${reason}`);
    }
    disconnect() {
        this.manualClose = true;
        if (this.reconnectT) {
            clearTimeout(this.reconnectT);
            this.reconnectT = null;
        }
        this.endSession("Агент отключается");
        this.ws?.close();
        this.ws = null;
        this.hooks.onState("offline");
    }
}
exports.AgentSession = AgentSession;
function blobToBase64(b) {
    return new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = () => res(String(r.result).split(",")[1] ?? "");
        r.onerror = rej;
        r.readAsDataURL(b);
    });
}
