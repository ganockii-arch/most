/**
 * МОСТ · клиент-оператор — ядро.
 * 1) Протокол сигнализации и DataChannel (общий с агентом и сервером).
 * 2) SignaledLink — РЕАЛЬНОЕ подключение: WebSocket-сигнализация + WebRTC
 *    (видео экрана хоста, ввод/чат/файлы по DataChannel, RTT-пинги).
 *    ICE-кандидаты буферизуются до setRemoteDescription (trickle-гонка).
 * 3) Хранилище localStorage: настройки, адресная книга, журнал сеансов.
 * Демо-режимов НЕТ: пульт работает только с реальным агентом через брокер.
 */

/* ─────────────────────────── 1. Протокол ─────────────────────────── */
export type LinkState =
  | "idle" | "signal" | "waiting" | "ice" | "live" | "closed"
  | "declined" | "busy" | "error";

export type DcMsg =
  | { t: "screen-info"; w: number; h: number; mon: string }
  | { t: "input"; k: "move" | "down" | "up" | "dbl" | "wheel" | "key"; x?: number; y?: number; b?: number; dx?: number; dy?: number; code?: string; key?: string; down?: boolean; repeat?: boolean }
  | { t: "chat"; from: string; msg: string; ts: number }
  | { t: "file-meta"; fid: string; name: string; size: number; dir: "to-host" | "to-op" }
  | { t: "file-chunk"; fid: string; seq: number; data: string }
  | { t: "file-ack"; fid: string; seq: number }
  | { t: "file-done"; fid: string; ok: boolean }
  | { t: "cad" }
  | { t: "sys"; action: "lock" | "taskmgr" | "logout" }
  | { t: "ping"; ts: number }
  | { t: "pong"; ts: number }
  | { t: "stats"; fps: number; kbps: number };

export interface Link {
  kind: "rtc";
  onState: (s: LinkState, info?: string) => void;
  onMsg: (m: DcMsg) => void;
  onStream: (s: MediaStream | null) => void;
  onRtt: (ms: number) => void;
  send(m: DcMsg): void;
  close(reason?: string): void;
}

export interface LinkOpts {
  broker: string;
  ice: RTCIceServer[];
  peerId: string;
  pass: string;
  name: string;
}

/* ──────────────────── 2. Реальный WebRTC-линк ────────────────────── */
export class SignaledLink implements Link {
  kind = "rtc" as const;
  onState: Link["onState"] = () => {};
  onMsg: Link["onMsg"] = () => {};
  onStream: Link["onStream"] = () => {};
  onRtt: Link["onRtt"] = () => {};
  private ws: WebSocket | null = null;
  private pc: RTCPeerConnection | null = null;
  private dc: RTCDataChannel | null = null;
  private pingT: number | null = null;
  private iceQ: RTCIceCandidateInit[] = [];
  private myId = "";
  private closed = false;
  private discT: number | null = null;

  constructor(private o: LinkOpts) { this.start(); }

  private setState(s: LinkState, info?: string) { this.onState(s, info); }

  private start() {
    this.setState("signal", this.o.broker);
    let ws: WebSocket;
    try { ws = new WebSocket(this.o.broker); } catch { this.setState("error", "Некорректный адрес брокера"); return; }
    this.ws = ws;
    const guard = window.setTimeout(() => {
      if (ws.readyState !== WebSocket.OPEN) { ws.close(); this.setState("error", "Брокер не отвечает (таймаут 8 c). Проверьте адрес сервера."); }
    }, 8000);
    ws.onopen = () => ws.send(JSON.stringify({ t: "hello", role: "operator", name: this.o.name }));
    ws.onmessage = (e) => { clearTimeout(guard); this.signal(JSON.parse(e.data)); };
    ws.onerror = () => { if (!this.closed) this.setState("error", "Ошибка соединения с брокером"); };
    ws.onclose = () => { if (!this.closed) this.setState("closed", "Сигнальный канал закрыт"); };
  }

  private sendSig(o: object) { if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(o)); }

  private async signal(m: any) {
    switch (m.t) {
      case "hello-ok":
        this.myId = m.id;
        this.sendSig({ t: "call", to: this.o.peerId.replace(/\s/g, ""), pass: this.o.pass });
        this.setState("waiting", "Запрос доставлен — ждём подтверждения на хосте");
        break;
      case "busy": this.setState("busy", "Агент занят другим сеансом"); break;
      case "error": this.setState("error", m.msg ?? "Ошибка сервера"); break;
      case "decline": this.setState("declined", m.reason ?? "Запрос отклонён на хосте"); break;
      case "pong": this.onRtt(Date.now() - m.ts); break;
      case "accept": await this.negotiate(); break;
      case "answer":
        if (this.pc && m.sdp) {
          await this.pc.setRemoteDescription({ type: "answer", sdp: m.sdp });
          await this.flushIce(); // кандидаты агента, пришедшие до answer
        }
        break;
      case "ice":
        if (m.cand) {
          /* trickle-гонка: до setRemoteDescription кандидаты складываем в очередь */
          if (this.pc && this.pc.remoteDescription) {
            try { await this.pc.addIceCandidate(m.cand); } catch { /* не критично */ }
          } else this.iceQ.push(m.cand);
        }
        break;
      case "session-ack": this.onMsg({ t: "chat", from: "system", msg: `Сеанс №${m.sid} зарегистрирован сервером`, ts: Date.now() }); break;
    }
  }

  private async flushIce() {
    const q = this.iceQ; this.iceQ = [];
    for (const c of q) { try { await this.pc?.addIceCandidate(c); } catch { /* гонка trickle */ } }
  }

  private async negotiate() {
    this.setState("ice", "Доступ разрешён — строим защищённый P2P-канал");
    this.pc = new RTCPeerConnection({ iceServers: this.o.ice });
    this.pc.addTransceiver("video", { direction: "recvonly" });
    this.dc = this.pc.createDataChannel("most");
    this.bindDc(this.dc);
    this.pc.ontrack = (e) => this.onStream(e.streams[0] ?? new MediaStream([e.track]));
    this.pc.onicecandidate = (e) => this.sendSig({ t: "ice", to: this.o.peerId.replace(/\s/g, ""), cand: e.candidate?.toJSON() ?? null });
    this.pc.onconnectionstatechange = () => {
      const s = this.pc?.connectionState;
      if (s === "failed") { this.setState("closed", "P2P разорвано (failed)"); }
      else if (s === "disconnected") { if (!this.discT) { this.discT = window.setTimeout(() => { this.discT = null; if (this.pc && this.pc.connectionState !== "connected") { this.setState("closed", "P2P разорвано"); } }, 7000); } }
      else if (s === "connected") { if (this.discT) { clearTimeout(this.discT); this.discT = null; } }
    };
    const offer = await this.pc.createOffer();
    await this.pc.setLocalDescription(offer);
    this.sendSig({ t: "offer", to: this.o.peerId.replace(/\s/g, ""), sdp: offer.sdp });
    this.pingT = window.setInterval(() => this.sendSig({ t: "ping", ts: Date.now() }), 2500);
  }

  private bindDc(dc: RTCDataChannel) {
    dc.onopen = () => { this.setState("live"); this.send({ t: "ping", ts: Date.now() }); };
    dc.onclose = () => { if (!this.closed) this.setState("closed", "Хост завершил сеанс"); };
    dc.onmessage = (e) => {
      if (typeof e.data === "string") {
        const m = JSON.parse(e.data) as DcMsg;
        if (m.t === "pong") this.onRtt(Date.now() - m.ts);
        else this.onMsg(m);
      }
    };
  }

  send(m: DcMsg) {
    if (this.dc?.readyState === "open") this.dc.send(JSON.stringify(m));
    else if (m.t === "ping") this.sendSig(m);
  }

  close(reason?: string) {
    this.closed = true;
    if (this.pingT) clearInterval(this.pingT);
    try { this.sendSig({ t: "session-end", sid: 0, reason: reason ?? "Оператор завершил сеанс" }); } catch { /* уже закрыт */ }
    this.dc?.close(); this.pc?.close(); this.ws?.close();
    this.setState("closed", reason ?? "Сеанс завершён");
  }
}

/* ─────────────────────── 3. Хранилище (localStorage) ─────────────────────── */
const LS = "most-operator-v1";
export type Settings = {
  brokerMode: "cloud" | "custom";
  customUrl: string;
  name: string;
  stun: string;
  turnUrl: string; turnUser: string; turnCred: string;
};
export type BookEntry = { id: string; name: string; last: number };
export type JournalEntry = { id: string; peer: string; peerName: string; start: number; dur: number; kind: "rtc"; result: string };

export const CLOUD_BROKER = "wss://signal.most.example/ws";

export function loadJSON<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(LS + ":" + key); return raw ? { ...fallback, ...JSON.parse(raw) } : fallback; }
  catch { return fallback; }
}
export function loadArr<T>(key: string): T[] {
  try { return JSON.parse(localStorage.getItem(LS + ":" + key) ?? "[]") as T[]; } catch { return []; }
}
export function saveJSON(key: string, v: unknown) {
  try { localStorage.setItem(LS + ":" + key, JSON.stringify(v)); } catch { /* приватный режим */ }
}

/* журнал: старые демо-записи (если остались в localStorage) отбрасываются */
export function loadJournal(): JournalEntry[] {
  return (loadArr<any>("journal") as { kind?: string }[]).filter((j) => j.kind !== "demo") as unknown as JournalEntry[];
}

export const defaultSettings: Settings = {
  brokerMode: "custom", customUrl: "ws://127.0.0.1:8787/ws", name: "Оператор",
  stun: "stun:127.0.0.1:3478", turnUrl: "", turnUser: "most", turnCred: "most-turn-2026",
};

export const fmtId = (id: string) => id.replace(/\D/g, "").replace(/(\d{3})(\d{3})(\d{0,3})/, (_m, a, b, c) => c ? `${a} ${b} ${c}` : `${a} ${b}`.trim());
export const fmtDur = (s: number) => s >= 3600 ? `${Math.floor(s / 3600)} ч ${Math.floor((s % 3600) / 60)} мин` : s >= 60 ? `${Math.floor(s / 60)} мин ${s % 60} с` : `${s} с`;
export const fmtBytes = (b: number) => b > 1048576 ? (b / 1048576).toFixed(1) + " МБ" : b > 1024 ? (b / 1024).toFixed(0) + " КБ" : b + " Б";
export const timeAgo = (ts: number) => {
  const d = Date.now() - ts;
  if (d < 60_000) return "только что";
  if (d < 3600_000) return Math.floor(d / 60_000) + " мин назад";
  if (d < 86400_000) return Math.floor(d / 3600_000) + " ч назад";
  return Math.floor(d / 86400_000) + " дн назад";
};
export const iceFrom = (s: Settings): RTCIceServer[] => {
  const arr: RTCIceServer[] = [{ urls: s.stun || "stun:127.0.0.1:3478" }];
  if (s.turnUrl) arr.push({ urls: s.turnUrl, username: s.turnUser, credential: s.turnCred });
  return arr;
};
export const brokerOf = (s: Settings) => (s.brokerMode === "cloud" ? CLOUD_BROKER : s.customUrl);

export function pushJournal(e: JournalEntry) {
  const j = loadJournal();
  j.unshift(e);
  saveJSON("journal", j.slice(0, 100));
}
