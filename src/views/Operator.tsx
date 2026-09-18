/**
 * МОСТ · Пульт оператора.
 * Экран 1 — подключение: ID + пароль, брокер (облачный/свой), адресная книга, журнал.
 * Экран 2 — сеанс: живой WebRTC-экран хоста, мышь/клавиатура (нормированные координаты),
 * чат, файлы с прогрессом, Ctrl+Alt+Del, запись webm, фуллскрин, сетевые метрики.
 * Работает ТОЛЬКО с реальным агентом через брокер — демо-режимов нет.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  SignaledLink, Link, DcMsg, LinkState,
  Settings, defaultSettings, loadJSON, saveJSON, loadArr,
  BookEntry, JournalEntry, pushJournal, loadJournal,
  fmtId, fmtDur, fmtBytes, timeAgo, brokerOf, iceFrom, CLOUD_BROKER,
} from "../lib/most";

type Transfer = { fid: string; name: string; size: number; got: number; dir: "to-host" | "to-op"; done: boolean; url?: string };
type ChatMsg = { from: "me" | "agent" | "system"; msg: string; ts: number };

const PHASE_TXT: Record<string, string> = {
  idle: "Готов к подключению", signal: "Соединяемся с брокером…", waiting: "Ждём «Принять» на хосте…",
  ice: "Строим защищённый P2P-канал…", live: "Сеанс активен", closed: "Сеанс завершён",
  declined: "Отклонено на хосте", busy: "Агент занят", error: "Ошибка подключения",
};

export default function OperatorView({ notify, prefillId }: { notify: (msg: string, kind?: "ok" | "err" | "info") => void; prefillId?: string }) {
  const [settings, setSettings] = useState<Settings>(() => loadJSON("settings", defaultSettings));
  const [showSettings, setShowSettings] = useState(false);
  const [idIn, setIdIn] = useState("");
  const [passIn, setPassIn] = useState("");
  const [phase, setPhase] = useState<LinkState>("idle");
  const [phaseInfo, setPhaseInfo] = useState("");
  const [session, setSession] = useState<{ peer: string; start: number } | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [rtt, setRtt] = useState<number | null>(null);
  const [stats, setStats] = useState({ fps: 0, kbps: 0 });
  const [screen, setScreen] = useState<{ w: number; h: number } | null>(null);
  const [panel, setPanel] = useState<"chat" | "files" | null>(null);
  const [chat, setChat] = useState<ChatMsg[]>([]);
  const [chatIn, setChatIn] = useState("");
  const [files, setFiles] = useState<Transfer[]>([]);
  const [book, setBook] = useState<BookEntry[]>(() => loadArr<BookEntry>("book"));
  const [journal, setJournal] = useState<JournalEntry[]>(() => loadJournal());
  const [zoom, setZoom] = useState<"contain" | "cover" | "fill">("contain");
  const [keys, setKeys] = useState(false);
  const [recOn, setRecOn] = useState(false);

  const linkRef = useRef<Link | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const recRef = useRef<MediaRecorder | null>(null);
  const recChunks = useRef<Blob[]>([]);
  const incoming = useRef<Map<string, { name: string; parts: string[]; size: number }>>(new Map());
  const lastMove = useRef(0);
  const sessionStart = useRef(0);
  const phaseRef = useRef<LinkState>("idle");

  const broker = brokerOf(settings);
  const setPhaseBoth = useCallback((s: LinkState, info?: string) => {
    phaseRef.current = s; setPhase(s); setPhaseInfo(info ?? "");
  }, []);

  /* ── ID из админки («Подключиться» в Устройствах) ── */
  useEffect(() => { if (prefillId) setIdIn(prefillId); }, [prefillId]);

  /* ── таймер сеанса ── */
  useEffect(() => {
    if (!session) return;
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - session.start) / 1000)), 1000);
    return () => clearInterval(t);
  }, [session]);

  /* ── видео ── */
  useEffect(() => {
    const v = videoRef.current;
    if (v && stream) { v.srcObject = stream; v.play().catch(() => {}); }
  }, [stream, phase]);

  /* ── обработчик сообщений канала ── */
  const onMsg = useCallback((m: DcMsg) => {
    switch (m.t) {
      case "chat":
        setChat((c) => [...c, { from: m.from === "agent" ? "agent" : "system", msg: m.msg, ts: m.ts }]);
        if (phaseRef.current === "live") setPanel((p) => p ?? "chat");
        break;
      case "stats": setStats({ fps: m.fps, kbps: m.kbps }); break;
      case "screen-info": setScreen({ w: m.w, h: m.h }); break;
      case "file-meta":
        incoming.current.set(m.fid, { name: m.name, parts: [], size: m.size });
        setFiles((f) => [...f, { fid: m.fid, name: m.name, size: m.size, got: 0, dir: m.dir, done: false }]);
        break;
      case "file-chunk": {
        const inc = incoming.current.get(m.fid);
        if (inc) { inc.parts[m.seq] = m.data; }
        setFiles((f) => f.map((x) => x.fid === m.fid ? { ...x, got: x.got + Math.round(m.data.length * 0.75) } : x));
        break;
      }
      case "file-ack":
        setFiles((f) => f.map((x) => x.fid === m.fid ? { ...x, got: Math.min(x.size, x.got + 49152) } : x));
        break;
      case "file-done": {
        const inc = incoming.current.get(m.fid);
        if (inc) {
          try {
            const bin = atob(inc.parts.join(""));
            const u8 = Uint8Array.from(bin, (c) => c.charCodeAt(0));
            const url = URL.createObjectURL(new Blob([u8]));
            setFiles((f) => f.map((x) => x.fid === m.fid ? { ...x, done: true, got: x.size, url } : x));
            notify(`Файл «${inc.name}» получен с хоста`, "ok");
          } catch { notify("Ошибка сборки файла", "err"); }
          incoming.current.delete(m.fid);
        } else {
          setFiles((f) => f.map((x) => x.fid === m.fid ? { ...x, done: true, got: x.size } : x));
          notify("Файл сохранён на хосте", "ok");
        }
        break;
      }
    }
  }, [notify]);

  /* ── запуск сеанса ── */
  const wire = useCallback((link: Link, peer: string) => {
    linkRef.current = link;
    link.onState = (s, info) => {
      setPhaseBoth(s, info);
      if (s === "live") {
        sessionStart.current = Date.now();
        setSession({ peer, start: Date.now() });
        setElapsed(0); setChat([]); setFiles([]);
        setChat([{ from: "system", msg: "Канал защищён (DTLS-SRTP). Ввод передаётся на хост.", ts: Date.now() }]);
        notify("Сеанс установлен", "ok");
      }
      if (s === "declined" || s === "busy" || s === "error") notify(info || PHASE_TXT[s], "err");
      if (s === "closed" && sessionStart.current) {
        const dur = Math.max(1, Math.floor((Date.now() - sessionStart.current) / 1000));
        pushJournal({ id: Math.random().toString(36).slice(2, 8), peer, peerName: peer, start: sessionStart.current, dur, kind: "rtc", result: "завершён" });
        setJournal(loadJournal());
        sessionStart.current = 0;
      }
    };
    link.onMsg = onMsg;
    /* видео: play() сразу после ontrack — иначе Chrome блокирует автовоспроизведение */
    link.onStream = (s) => {
      setStream(s);
      if (s) requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
    };
    link.onRtt = setRtt;
  }, [notify, onMsg, setPhaseBoth]);

  const connectReal = () => {
    const pid = idIn.replace(/\D/g, "");
    if (pid.length !== 9) { notify("ID агента — 9 цифр", "err"); return; }
    if (!passIn) { notify("Введите пароль агента", "err"); return; }
    setStream(null); setRtt(null); setScreen(null);
    wire(new SignaledLink({ broker, ice: iceFrom(settings), peerId: pid, pass: passIn, name: settings.name }), pid);
    const b = book.filter((x) => x.id !== pid);
    b.unshift({ id: pid, name: settings.name, last: Date.now() });
    setBook(b); saveJSON("book", b.slice(0, 12));
  };

  const endSession = useCallback((reason?: string) => {
    linkRef.current?.close(reason);
    linkRef.current = null;
    setSession(null); setStream(null); setKeys(false); setPanel(null);
    setPhaseBoth("idle");
  }, [setPhaseBoth]);

  /* ── клавиатура: захват окна ── */
  useEffect(() => {
    if (!keys || !session) return;
    const h = (e: KeyboardEvent, down: boolean) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      e.preventDefault();
      linkRef.current?.send({ t: "input", k: "key", code: e.code, key: e.key, down, repeat: e.repeat });
    };
    const kd = (e: KeyboardEvent) => h(e, true);
    const ku = (e: KeyboardEvent) => h(e, false);
    window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
    return () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); };
  }, [keys, session]);

  /* ── мышь: нормированные координаты под разрешение хоста ── */
  const norm = useCallback((e: { clientX: number; clientY: number }) => {
    const v = videoRef.current; if (!v) return null;
    const r = v.getBoundingClientRect();
    const vw = v.videoWidth || 1600, vh = v.videoHeight || 900;
    if (zoom === "fill") return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    const cover = zoom === "cover";
    const s = cover ? Math.max(r.width / vw, r.height / vh) : Math.min(r.width / vw, r.height / vh);
    const cw = vw * s, ch = vh * s;
    const ox = r.left + (r.width - cw) / 2, oy = r.top + (r.height - ch) / 2;
    return { x: Math.min(1, Math.max(0, (e.clientX - ox) / cw)), y: Math.min(1, Math.max(0, (e.clientY - oy) / ch)) };
  }, [zoom]);

  const onMouse = useCallback((e: React.MouseEvent, k: "move" | "down" | "up" | "dbl") => {
    if (phaseRef.current !== "live") return;
    const p = norm(e); if (!p) return;
    if (k === "move") {
      const now = performance.now();
      if (now - lastMove.current < 16) return;
      lastMove.current = now;
    }
    linkRef.current?.send({ t: "input", k, x: p.x, y: p.y, b: k === "down" || k === "up" ? e.button : undefined });
  }, [norm]);

  const onWheel = useCallback((e: React.WheelEvent) => {
    if (phaseRef.current !== "live") return;
    const p = norm(e); if (!p) return;
    linkRef.current?.send({ t: "input", k: "wheel", x: p.x, y: p.y, dx: e.deltaX / 120, dy: -e.deltaY / 120 });
  }, [norm]);

  /* ── чат и файлы ── */
  const sendChat = () => {
    const m = chatIn.trim(); if (!m) return;
    linkRef.current?.send({ t: "chat", from: "operator", msg: m, ts: Date.now() });
    setChat((c) => [...c, { from: "me", msg: m, ts: Date.now() }]);
    setChatIn("");
  };

  const sendFile = async (file: File) => {
    const link = linkRef.current; if (!link) return;
    const fid = Math.random().toString(36).slice(2, 10);
    setFiles((f) => [...f, { fid, name: file.name, size: file.size, got: 0, dir: "to-host", done: false }]);
    const b64: string = await new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result).split(",")[1] ?? "");
      r.onerror = rej; r.readAsDataURL(file);
    });
    link.send({ t: "file-meta", fid, name: file.name, size: file.size, dir: "to-host" });
    const CHUNK = 65536;
    const total = Math.ceil(b64.length / CHUNK);
    for (let seq = 0; seq < total; seq++) {
      link.send({ t: "file-chunk", fid, seq, data: b64.slice(seq * CHUNK, (seq + 1) * CHUNK) });
      if (seq % 3 === 2) await new Promise((r) => setTimeout(r, 0));
    }
    link.send({ t: "file-done", fid, ok: true });
  };

  /* ── запись экрана ── */
  const toggleRec = () => {
    if (recOn) { recRef.current?.stop(); setRecOn(false); return; }
    if (!stream) { notify("Нет видеопотока для записи", "err"); return; }
    recChunks.current = [];
    const rec = new MediaRecorder(stream, { mimeType: "video/webm" });
    rec.ondataavailable = (e) => e.data.size && recChunks.current.push(e.data);
    rec.onstop = () => {
      const blob = new Blob(recChunks.current, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `МОСТ-запись-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")}.webm`;
      a.click();
      notify(`Запись сохранена (${fmtBytes(blob.size)})`, "ok");
    };
    rec.start(1000); recRef.current = rec; setRecOn(true);
    notify("Запись экрана начата", "info");
  };

  const fullscreen = () => stageRef.current?.requestFullscreen?.().catch(() => {});

  /* ─────────────── РАЗМЕТКА: ЭКРАН ПОДКЛЮЧЕНИЯ ─────────────── */
  if (!session) {
    return (
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-10 rise">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          {/* левая колонка: подключение */}
          <div className="space-y-6">
            <div className="panel relative overflow-hidden p-7 scan">
              <div className="flex items-center justify-between">
                <div>
                  <p className="label">Новый сеанс доступа</p>
                  <h2 className="font-display mt-2 text-2xl font-bold tracking-tight">Подключиться к агенту</h2>
                </div>
                <button className="btn btn-ghost !px-3 !py-2 text-xs" onClick={() => setShowSettings(true)}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h.01a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z" /></svg>
                  Брокер и сеть
                </button>
              </div>

              {(phase === "signal" || phase === "waiting" || phase === "ice") ? (
                <div className="mt-8 flex flex-col items-center py-8 text-center">
                  <div className="radar" />
                  <p className="font-display mt-6 text-lg font-bold">{PHASE_TXT[phase]}</p>
                  <p className="mt-2 max-w-sm font-mono text-xs text-mut">{phaseInfo || broker}</p>
                  <button className="btn btn-ghost mt-6" onClick={() => { linkRef.current?.close("Отменено оператором"); linkRef.current = null; setPhaseBoth("idle"); }}>Отменить</button>
                </div>
              ) : (
                <>
                  <div className="mt-7 space-y-4">
                    <div>
                      <label className="label">ID агента · 9 цифр</label>
                      <input
                        className="inp font-mono mt-2 w-full !text-3xl tracking-[0.18em] !py-3"
                        placeholder="481 516 234" inputMode="numeric" value={idIn} maxLength={11}
                        onChange={(e) => setIdIn(fmtId(e.target.value).slice(0, 11))}
                      />
                    </div>
                    <div>
                      <label className="label">Пароль агента</label>
                      <input className="inp font-mono mt-2 w-full !text-xl tracking-[0.3em]" placeholder="••••••"
                        value={passIn} onChange={(e) => setPassIn(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && connectReal()} />
                    </div>
                    <button className="btn btn-amber w-full !py-3.5 !text-[15px]" onClick={connectReal}>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      Установить соединение
                    </button>
                    {(phase === "declined" || phase === "busy" || phase === "error" || phase === "closed") && (
                      <p className={"text-center font-mono text-xs " + (phase === "closed" ? "text-mut" : "text-alarm")}>{PHASE_TXT[phase]}{phaseInfo ? ` — ${phaseInfo}` : ""}</p>
                    )}
                  </div>
                  <p className="mt-4 text-center text-[11.5px] leading-relaxed text-dim">
                    ID и одноразовый пароль показывает агент на управляемом ПК.
                    Трафик — WebRTC/DTLS end-to-end, брокер только знакомит пиров.
                  </p>
                </>
              )}
            </div>

            <div className="panel flex items-center justify-between px-5 py-3.5">
              <span className="label">Брокер</span>
              <span className="flex items-center gap-2.5 font-mono text-xs text-mut">
                <i className={"led " + (settings.brokerMode === "cloud" ? "warn" : "on")} />
                {settings.brokerMode === "cloud" ? CLOUD_BROKER : settings.customUrl}
              </span>
            </div>
          </div>

          {/* правая колонка: книга + журнал */}
          <div className="space-y-6">
            <div className="panel p-6">
              <p className="label">Адресная книга</p>
              {book.length === 0 ? (
                <p className="mt-4 text-sm text-dim">Пусто. Подключитесь к агенту — ID появится здесь.</p>
              ) : (
                <ul className="mt-3 divide-y divide-line">
                  {book.map((b) => (
                    <li key={b.id} className="group flex items-center gap-3 py-2.5">
                      <button className="flex flex-1 items-center gap-3 text-left" onClick={() => { setIdIn(fmtId(b.id)); notify(`ID ${b.id} подставлен из книги`, "info"); }}>
                        <span className="font-mono text-lg tracking-widest text-amber">{fmtId(b.id)}</span>
                        <span className="text-xs text-dim">{timeAgo(b.last)}</span>
                      </button>
                      <button className="text-dim opacity-0 transition group-hover:opacity-100 hover:text-alarm" title="Удалить"
                        onClick={() => { const nb = book.filter((x) => x.id !== b.id); setBook(nb); saveJSON("book", nb); }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="panel p-6">
              <p className="label">Журнал сеансов</p>
              {journal.length === 0 ? (
                <p className="mt-4 text-sm text-dim">Сеансов ещё не было.</p>
              ) : (
                <ul className="mt-3 divide-y divide-line">
                  {journal.slice(0, 8).map((j) => (
                    <li key={j.id + j.start} className="flex items-center gap-3 py-2.5 text-sm">
                      <span className="chip !text-[10px] !border-teal/50 !text-teal">rtc</span>
                      <span className="font-mono text-amber">{fmtId(j.peer)}</span>
                      <span className="flex-1 text-xs text-dim">{timeAgo(j.start)}</span>
                      <span className="font-mono text-xs text-mut">{fmtDur(j.dur)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {showSettings && (
          <SettingsModal settings={settings} onClose={() => setShowSettings(false)} onSave={(s) => { setSettings(s); saveJSON("settings", s); setShowSettings(false); notify("Настройки сохранены", "ok"); }} />
        )}
      </div>
    );
  }

  /* ─────────────── РАЗМЕТКА: ЭКРАН СЕАНСА ─────────────── */
  return (
    <div className="relative z-10 flex h-full flex-col rise">
      {/* панель сеанса */}
      <div className="flex items-center gap-2 border-b border-line bg-panel/70 px-4 py-2.5 backdrop-blur">
        <span className={"led " + (recOn ? "rec" : "on")} />
        <span className="font-mono text-lg tracking-widest text-amber">{fmtId(session.peer)}</span>
        <span className="chip !border-teal/60 !text-teal"><i className="led on" />WebRTC · DTLS-SRTP</span>
        <span className="font-mono text-sm text-mut">{String(Math.floor(elapsed / 60)).padStart(2, "0")}:{String(elapsed % 60).padStart(2, "0")}</span>
        {screen && <span className="hidden font-mono text-xs text-dim md:inline">{screen.w}×{screen.h}</span>}

        <span className="mx-2 h-5 w-px bg-line" />
        <span className="hidden items-center gap-3 font-mono text-xs text-mut sm:flex">
          <span className={rtt !== null && rtt < 80 ? "text-teal" : "text-amber"}>{rtt !== null ? rtt + " мс" : "— мс"}</span>
          <span>{stats.fps || "—"} FPS</span>
          <span>{stats.kbps ? (stats.kbps / 1000).toFixed(1) + " Мбит/с" : "—"}</span>
        </span>

        <div className="ml-auto flex items-center gap-1.5">
          <ToolBtn active={keys} title="Передавать клавиатуру хосту" onClick={() => setKeys((k) => !k)}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" /></svg>
            <span className="hidden lg:inline">{keys ? "Клавиатура: вкл" : "Клавиатура"}</span>
          </ToolBtn>
          <ToolBtn active={panel === "files"} onClick={() => setPanel(panel === "files" ? null : "files")}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M13 2v7h7" /></svg>
            <span className="hidden lg:inline">Файлы</span>
            {files.some((f) => !f.done) && <i className="led warn !h-1.5 !w-1.5" />}
          </ToolBtn>
          <ToolBtn active={panel === "chat"} onClick={() => setPanel(panel === "chat" ? null : "chat")}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            <span className="hidden lg:inline">Чат</span>
          </ToolBtn>
          <ToolBtn title="Отправить Ctrl+Alt+Del на хост" onClick={() => { linkRef.current?.send({ t: "cad" }); notify("Ctrl+Alt+Del отправлен на хост", "info"); }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 9v4M12 17h.01" /><path d="M10.3 3.6 2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z" /></svg>
            <span className="hidden lg:inline">Ctrl+Alt+Del</span>
          </ToolBtn>
          <ToolBtn title="Системные действия" onClick={() => linkRef.current?.send({ t: "sys", action: "lock" })}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
            <span className="hidden lg:inline">Блокировать</span>
          </ToolBtn>

          <span className="mx-1 h-5 w-px bg-line" />
          <select className="inp !w-auto !px-2 !py-1.5 !text-xs" value={zoom} onChange={(e) => setZoom(e.target.value as typeof zoom)}>
            <option value="contain">Вписать</option><option value="cover">Заполнить</option><option value="fill">Растянуть</option>
          </select>
          <ToolBtn title="Во весь экран" onClick={fullscreen}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" /></svg>
          </ToolBtn>
          <ToolBtn active={recOn} danger={recOn} title="Запись экрана (webm)" onClick={toggleRec}>
            <i className={"h-2.5 w-2.5 rounded-full " + (recOn ? "bg-alarm animate-pulse" : "bg-current opacity-60")} />
            <span className="hidden lg:inline">{recOn ? "REC" : "Запись"}</span>
          </ToolBtn>
          <button className="btn btn-red !px-4 !py-2 !text-xs" onClick={() => endSession("Завершено оператором")}>Завершить</button>
        </div>
      </div>

      {/* рабочая область */}
      <div className="flex min-h-0 flex-1">
        <div ref={stageRef} className={"stage relative flex-1 " + (phase === "live" ? "scan" : "")}
          onMouseMove={(e) => onMouse(e, "move")} onMouseDown={(e) => onMouse(e, "down")}
          onMouseUp={(e) => onMouse(e, "up")} onDoubleClick={(e) => onMouse(e, "dbl")}
          onWheel={onWheel} onContextMenu={(e) => e.preventDefault()}>
          <video ref={videoRef} autoPlay playsInline muted
            style={{ objectFit: zoom === "contain" ? "contain" : zoom === "cover" ? "cover" : "fill", cursor: phase === "live" ? "none" : "default" }} />

          {keys && phase === "live" && (
            <span className="chip absolute bottom-3 left-3 !border-teal/50 !bg-ink/70 !text-teal">Клавиатура передаётся на хост — выключите кнопкой на панели</span>
          )}
          {recOn && <span className="chip absolute right-3 top-3 !border-alarm/60 !bg-ink/70 !text-alarm"><i className="led rec" />REC {String(Math.floor(elapsed / 60)).padStart(2, "0")}:{String(elapsed % 60).padStart(2, "0")}</span>}
          {phase !== "live" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/80 backdrop-blur-sm">
              <div className="radar" />
              <p className="font-display mt-6 text-lg font-bold">{PHASE_TXT[phase] ?? "Соединение…"}</p>
              <p className="mt-2 font-mono text-xs text-mut">{phaseInfo}</p>
              <button className="btn btn-ghost mt-6" onClick={() => endSession("Отменено оператором")}>Отключиться</button>
            </div>
          )}
        </div>

        {/* правый выдвижной блок: чат / файлы */}
        {panel && (
          <aside className="flex w-[320px] flex-col border-l border-line bg-panel/80 backdrop-blur rise">
            <div className="flex border-b border-line">
              {(["chat", "files"] as const).map((t) => (
                <button key={t} className={"flex-1 py-3 text-xs font-extrabold uppercase tracking-widest transition " + (panel === t ? "text-amber" : "text-dim hover:text-mut")} onClick={() => setPanel(t)}>
                  {t === "chat" ? "Чат" : "Файлы"}
                </button>
              ))}
            </div>
            {panel === "chat" ? (
              <>
                <div className="flex-1 space-y-2 overflow-y-auto p-3">
                  {chat.map((c, i) => (
                    <div key={i} className={"max-w-[88%] rounded-lg px-3 py-2 text-[13px] " +
                      (c.from === "me" ? "ml-auto bg-panel2" : c.from === "system" ? "mx-auto !bg-transparent text-center text-[11px] text-dim" : "border border-line bg-ink2")}>
                      {c.msg}
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 border-t border-line p-3">
                  <input className="inp flex-1 !py-2 !text-[13px]" placeholder="Сообщение хосту…" value={chatIn}
                    onChange={(e) => setChatIn(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendChat()} />
                  <button className="btn btn-amber !px-4 !py-2" onClick={sendChat}>→</button>
                </div>
              </>
            ) : (
              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                <input ref={fileRef} type="file" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) sendFile(f); e.target.value = ""; }} />
                <button className="btn btn-amber w-full" onClick={() => fileRef.current?.click()}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
                  Отправить файл на хост
                </button>
                <p className="text-[11.5px] leading-relaxed text-dim">Файлы идут кусками по защищённому DataChannel (end-to-end). Хост сохраняет их в «Загрузки/МОСТ».</p>
                {files.length === 0 ? (
                  <p className="pt-4 text-center text-sm text-dim">Передач пока нет.</p>
                ) : (
                  <ul className="space-y-3">
                    {files.map((f) => {
                      const pct = Math.min(100, Math.round((f.got / Math.max(1, f.size)) * 100));
                      return (
                        <li key={f.fid} className="rounded-lg border border-line bg-ink2 p-3">
                          <div className="flex items-center gap-2 text-[13px]">
                            <span className={"chip !text-[9.5px] " + (f.dir === "to-host" ? "" : "!border-teal/50 !text-teal")}>{f.dir === "to-host" ? "на хост" : "с хоста"}</span>
                            <span className="truncate font-semibold">{f.name}</span>
                            <span className="ml-auto font-mono text-[11px] text-dim">{fmtBytes(f.size)}</span>
                          </div>
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                            <div className="h-full rounded-full bg-amber transition-all duration-300" style={{ width: pct + "%" }} />
                          </div>
                          <div className="mt-1.5 flex justify-between font-mono text-[11px] text-dim">
                            <span>{f.done ? "готово" : pct + "%"}</span>
                            {f.url && <a className="text-teal hover:underline" href={f.url} download={f.name}>скачать ↓</a>}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}

function ToolBtn({ children, onClick, title, active, danger }: { children: React.ReactNode; onClick: () => void; title?: string; active?: boolean; danger?: boolean }) {
  return (
    <button title={title} onClick={onClick}
      className={"btn !px-2.5 !py-2 !text-xs " + (danger ? "btn-red" : active ? "btn-amber" : "btn-ghost !border-transparent hover:!border-line2")}>
      {children}
    </button>
  );
}

function SettingsModal({ settings, onClose, onSave }: { settings: Settings; onClose: () => void; onSave: (s: Settings) => void }) {
  const [s, setS] = useState<Settings>(settings);
  const rows = useMemo(() => ([
    ["customUrl", "Адрес своего сервера (ws://host:8787/ws)"],
    ["name", "Имя оператора (видно хосту)"],
    ["stun", "STUN-сервер"],
    ["turnUrl", "TURN-сервер (turn:host:3478)"],
    ["turnUser", "TURN-логин"],
    ["turnCred", "TURN-пароль"],
  ] as [keyof Settings, string][]), []);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="panel w-full max-w-lg p-6 rise" onClick={(e) => e.stopPropagation()}>
        <p className="label">Настройки сети</p>
        <h3 className="font-display mt-1 text-xl font-bold">Брокер и каналы</h3>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button className={"btn " + (s.brokerMode === "cloud" ? "btn-amber" : "btn-ghost")} onClick={() => setS({ ...s, brokerMode: "cloud" })}>Облачный брокер МОСТ</button>
          <button className={"btn " + (s.brokerMode === "custom" ? "btn-amber" : "btn-ghost")} onClick={() => setS({ ...s, brokerMode: "custom" })}>Свой сервер</button>
        </div>
        <div className="mt-4 space-y-3">
          {rows.map(([k, label]) => (
            <div key={k}>
              <label className="label">{label}</label>
              <input className="inp font-mono mt-1.5 w-full !text-[13px]" value={String(s[k])} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button className="btn btn-ghost" onClick={onClose}>Отмена</button>
          <button className="btn btn-amber" onClick={() => onSave(s)}>Сохранить</button>
        </div>
      </div>
    </div>
  );
}
