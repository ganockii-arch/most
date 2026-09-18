/**
 * МОСТ · Админ-панель (зеркало apps/admin внутри пульта).
 * Вход: admin / most-2026. Данные: REST сервера связи, если доступен; иначе офлайн-демо.
 */
import { useEffect, useMemo, useState } from "react";
import { loadJSON, saveJSON } from "../lib/most";

type Overview = { online_agents: number; online_operators: number; sessions_today: number; minutes_today: number; sessions_total: number; agents_total: number; series: { d: string; sessions: number; minutes: number }[] };
type Agent = { uid: string; name: string; os: string; last_seen: number; blocked: number; online?: boolean };
type User = { id: number; login: string; role: string; blocked: number; created: number };
type Sess = { id: number; agent_uid: string; operator: string; started: number; ended: number | null; duration: number | null; status: string };

const DAY = 864e5;
function demoData() {
  const series = Array.from({ length: 14 }, (_, i) => {
    const v = Math.round(7 + 5 * Math.sin(i / 2.1) + ((i * 7) % 5));
    return { d: new Date(Date.now() - (13 - i) * DAY).toISOString().slice(5, 10), sessions: v, minutes: v * (9 + (i % 6)) };
  });
  const agents: Agent[] = [
    { uid: "481516234", name: "Бухгалтерия-03", os: "Windows 11", last_seen: Date.now() - 12e4, blocked: 0, online: true },
    { uid: "271828182", name: "Касса-01", os: "Windows 10", last_seen: Date.now() - 36e5, blocked: 0, online: true },
    { uid: "314159265", name: "Склад-Терминал", os: "Windows 10", last_seen: Date.now() - 86e6, blocked: 0, online: false },
    { uid: "141421356", name: "ДИТ-Стенд", os: "Windows 11", last_seen: Date.now() - 2 * DAY, blocked: 1, online: false },
  ];
  const users: User[] = [
    { id: 1, login: "admin", role: "admin", blocked: 0, created: Date.now() - 90 * DAY },
    { id: 2, login: "support-1", role: "operator", blocked: 0, created: Date.now() - 40 * DAY },
    { id: 3, login: "support-2", role: "operator", blocked: 0, created: Date.now() - 12 * DAY },
    { id: 4, login: "guest-audit", role: "operator", blocked: 1, created: Date.now() - 3 * DAY },
  ];
  const sessions: Sess[] = Array.from({ length: 9 }, (_, i) => ({
    id: 100 + i, agent_uid: agents[i % 4].uid, operator: "op-" + (i % 2 ? "a1b2c3" : "d4e5f6"),
    started: Date.now() - i * 7e6, ended: Date.now() - i * 7e6 + (400 + i * 130) * 1000,
    duration: 400 + i * 130, status: "closed",
  }));
  sessions[0] = { ...sessions[0], ended: null, duration: null, status: "active" };
  return { ov: { online_agents: 2, online_operators: 1, sessions_today: series[13].sessions, minutes_today: series[13].minutes, sessions_total: 128, agents_total: 4, series }, agents, users, sessions };
}
type Data = ReturnType<typeof demoData>;

const fmt = (ts: number | null) => (ts ? new Date(ts).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "—");
const dur = (s: number | null) => (s == null ? "—" : `${Math.floor(s / 60)} мин ${s % 60} с`);
const POL_KEY = "most-admin-pol";
/* нормализация URL API: без завершающих слэшей — иначе «http://host:8787//api/...» даёт 404 */
const norm = (u: string) => u.trim().replace(/\/+$/, "");

export default function AdminView({ notify, onConnect }: { notify: (m: string, k?: "ok" | "err" | "info") => void; onConnect?: (id: string) => void }) {
  const [auth, setAuth] = useState<string | null>(() => localStorage.getItem("most-admin-token"));
  const [login, setLogin] = useState(""); const [pass, setPass] = useState(""); const [err, setErr] = useState("");
  const [api, setApi] = useState(() => norm(loadJSON("admin-api", { url: "http://127.0.0.1:8787" }).url));
  const [live, setLive] = useState(false);
  const [tab, setTab] = useState<"ov" | "dev" | "ses" | "us" | "pol">("ov");
  const [data, setData] = useState<Data>(demoData);
  const [q, setQ] = useState("");
  const [pol, setPol] = useState<Record<string, string>>(() => loadJSON(POL_KEY, { require_accept: "1", unattended_allowed: "1", max_session_min: "480", record_by_default: "0", file_transfer: "1", chat: "1", ip_whitelist: "" }));

  const apiGet = (base: string, token: string, p: string) =>
    fetch(base + p, { headers: { Authorization: "Bearer " + token } })
      .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });

  const refresh = async (token: string, url: string) => {
    const base = norm(url);
    try {
      const [ov, ag, us, se, po] = await Promise.all([
        apiGet(base, token, "/api/stats/overview"),
        apiGet(base, token, "/api/agents"),
        apiGet(base, token, "/api/users"),
        apiGet(base, token, "/api/sessions"),
        apiGet(base, token, "/api/policies"),
      ]);
      setData({ ov, agents: ag, users: us, sessions: se }); setPol(po); setLive(true);
      notify("Подключено к серверу: данные LIVE", "ok");
    } catch {
      setLive(false); setData(demoData());
      notify("Сервер недоступен — показаны офлайн демо-данные", "info");
    }
  };

  const submit = async () => {
    setErr("");
    const base = norm(api); setApi(base); saveJSON("admin-api", { url: base });
    try {
      const r = await fetch(base + "/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login: login.trim(), pass }),
      });
      const j: any = await r.json().catch(() => ({}));
      if (r.ok && j?.token) {
        localStorage.setItem("most-admin-token", j.token); // Bearer-токен сохраняем
        setAuth(j.token);
        notify(`Вход выполнен: ${j.login ?? login} · роль ${j.role ?? "admin"}`, "ok");
        refresh(j.token, base); // переход в панель с реальными данными API
        return;
      }
      setErr(String(j?.error ?? `Сервер ответил ошибкой ${r.status}`)); // текст ошибки сервера при 401
      return;
    } catch { /* сервер недоступен — ниже офлайн-fallback */ }
    if (login.trim() === "admin" && pass === "most-2026") {
      const tok = "offline-" + Date.now();
      localStorage.setItem("most-admin-token", tok); setAuth(tok); setData(demoData()); setLive(false);
      notify("Офлайн-режим: сервер недоступен, вход admin / most-2026", "info");
    } else setErr("Сервер недоступен; офлайн-вход возможен только для admin / most-2026");
  };

  /* при загрузке: сохранённый Bearer-токен проверяем живым запросом к API */
  useEffect(() => { if (auth && !auth.startsWith("offline")) refresh(auth, api); }, []); // eslint-disable-line

  const block = (kind: "agents" | "users", id: string | number, on: boolean) => {
    if (live) fetch(norm(api) + `/api/${kind}/block`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + auth }, body: JSON.stringify(kind === "agents" ? { uid: id, blocked: on } : { id, blocked: on }) }).catch(() => {});
    setData((d) => kind === "agents"
      ? { ...d, agents: d.agents.map((a) => (a.uid === id ? { ...a, blocked: on ? 1 : 0 } : a)) }
      : { ...d, users: d.users.map((u) => (u.id === id ? { ...u, blocked: on ? 1 : 0 } : u)) });
    notify(on ? "Заблокировано" : "Разблокировано", on ? "err" : "ok");
  };

  const savePol = () => {
    if (live) fetch(norm(api) + "/api/policies", { method: "PUT", headers: { "Content-Type": "application/json", Authorization: "Bearer " + auth }, body: JSON.stringify(pol) }).catch(() => {});
    saveJSON(POL_KEY, pol);
    notify("Политики сохранены" + (live ? " (PUT /api/policies)" : " (localStorage)"), "ok");
  };

  const chart = useMemo(() => {
    const W = 620, H = 170, P = 26, s = data.ov.series;
    const max = Math.max(1, ...s.map((d) => d.sessions));
    const pts = s.map((d, i) => [P + (i * (W - 2 * P)) / (s.length - 1), H - P - (d.sessions / max) * (H - 2 * P)] as const);
    return { W, H, P, pts, path: pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" "), s };
  }, [data]);

  if (!auth) {
    return (
      <div className="relative z-10 flex h-full items-center justify-center p-6">
        <div className="panel w-full max-w-sm p-7 rise">
          <p className="label">МОСТ · админ-панель</p>
          <h2 className="font-display mt-2 text-2xl font-bold">Вход для администратора</h2>
          <div className="mt-5 space-y-3">
            <div><label className="label">Сервер API</label><input className="inp font-mono mt-1.5 w-full !text-[13px]" value={api} onChange={(e) => setApi(e.target.value)} /></div>
            <div><label className="label">Логин</label><input className="inp mt-1.5 w-full" value={login} onChange={(e) => setLogin(e.target.value)} placeholder="admin" /></div>
            <div><label className="label">Пароль</label><input className="inp mt-1.5 w-full" type="password" value={pass} onChange={(e) => setPass(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} placeholder="••••••••" /></div>
            {err && <p className="font-mono text-xs text-alarm">{err}</p>}
            <button className="btn btn-amber w-full !py-3" onClick={submit}>Войти</button>
            <p className="text-center text-[11.5px] text-dim">Без сервера действует офлайн-вход admin / most-2026 с демо-данными</p>
          </div>
        </div>
      </div>
    );
  }

  const agQ = data.agents.filter((a) => (a.uid + a.name).toLowerCase().includes(q.toLowerCase()));
  const usQ = data.users.filter((u) => u.login.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-6 py-8 rise">
      <div className="flex flex-wrap items-center gap-3">
        <div>
          <p className="label">Платформа МОСТ</p>
          <h2 className="font-display text-2xl font-bold">Админ-панель</h2>
        </div>
        <span className={"chip " + (live ? "!border-teal/60 !text-teal" : "!border-amber/60 !text-amber")}>
          <i className={"led " + (live ? "on" : "warn")} />{live ? "LIVE · " + norm(api) : "ОФЛАЙН · демо-данные"}
        </span>
        <div className="ml-auto flex gap-2">
          <button className="btn btn-ghost !text-xs" onClick={() => refresh(auth!, api)}>Проверить сервер</button>
          <button className="btn btn-ghost !text-xs" onClick={() => { localStorage.removeItem("most-admin-token"); setAuth(null); }}>Выйти</button>
        </div>
      </div>

      {!live && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-amber/50 bg-amber/10 px-4 py-2.5 text-[12.5px] text-amber">
          <i className="led warn" />
          <span><b>Офлайн-режим.</b> Сервер API недоступен или токен не подтверждён — показаны локальные демо-данные.</span>
          <button className="btn btn-ghost !px-2.5 !py-1 !text-[11px]" onClick={() => refresh(auth!, api)}>Перепроверить</button>
        </div>
      )}

      <div className="mt-6 flex gap-2">
        {([["ov", "Обзор"], ["dev", "Устройства"], ["ses", "Сеансы"], ["us", "Пользователи"], ["pol", "Политики"]] as const).map(([k, t]) => (
          <button key={k} className={"btn !text-xs " + (tab === k ? "btn-amber" : "btn-ghost")} onClick={() => setTab(k)}>{t}</button>
        ))}
      </div>

      {tab === "ov" && (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              [String(data.ov.online_agents), "агентов в сети", true],
              [String(data.ov.sessions_today), "сеансов сегодня"],
              [String(data.ov.minutes_today), "минут доступа сегодня"],
              [String(data.ov.sessions_total), "сеансов всего"],
            ].map(([v, l, hot], i) => (
              <div key={i} className="panel p-5">
                <p className={"font-display text-3xl font-bold " + (hot ? "text-teal" : "text-amber")}>{v}</p>
                <p className="mt-1 text-xs text-mut">{l}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 lg:grid-cols-[1.7fr_1fr]">
            <div className="panel p-5">
              <p className="label">Сеансы за 14 дней</p>
              <svg viewBox={`0 0 ${chart.W} ${chart.H}`} className="mt-3 w-full">
                {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={chart.P} x2={chart.W - chart.P} y1={chart.H - chart.P - f * (chart.H - 2 * chart.P)} y2={chart.H - chart.P - f * (chart.H - 2 * chart.P)} stroke="#1c2a45" />)}
                <path d={chart.path + ` L ${chart.W - chart.P} ${chart.H - chart.P} L ${chart.P} ${chart.H - chart.P} Z`} fill="rgba(240,166,60,.08)" />
                <path d={chart.path} fill="none" stroke="#F0A63C" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1500" strokeDashoffset="1500" style={{ animation: "dash 1.1s ease forwards" }} />
                {chart.pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3.2" fill="#0B1220" stroke="#F0A63C" strokeWidth="1.6" />)}
                {chart.s.map((d, i) => (i % 2 === 0 ? <text key={i} x={chart.pts[i][0]} y={chart.H - 7} textAnchor="middle" fontSize="10" fill="#5c708f" fontFamily="JetBrains Mono,monospace">{d.d}</text> : null))}
              </svg>
            </div>
            <div className="panel p-5">
              <p className="label">Минуты по дням</p>
              <svg viewBox="0 0 320 170" className="mt-3 w-full">
                {data.ov.series.map((d, i) => {
                  const max = Math.max(1, ...data.ov.series.map((x) => x.minutes));
                  const h = (d.minutes / max) * 120;
                  return <rect key={i} x={14 + i * 21.6} y={140 - h} width="14" height={h} rx="2" fill={i === 13 ? "#F0A63C" : "#2b3d61"}>
                    <title>{d.d}: {d.minutes} мин</title>
                  </rect>;
                })}
                <text x="14" y="158" fontSize="10" fill="#5c708f" fontFamily="JetBrains Mono,monospace">−14 дней</text>
                <text x="270" y="158" fontSize="10" fill="#5c708f" fontFamily="JetBrains Mono,monospace">сегодня</text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {tab === "dev" && (
        <div className="panel mt-6 p-5">
          <div className="flex items-center gap-3">
            <p className="label">Агенты (устройства) {live && <span className="text-teal">· GET /api/agents</span>}</p>
            <input className="inp ml-auto !w-72 !py-2 !text-[13px]" placeholder="Поиск: ID, имя…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <table className="mt-4 w-full text-[13px]">
            <thead><tr className="text-left text-[10.5px] uppercase tracking-widest text-dim">{["ID", "Имя", "ОС", "Статус", "Активность", ""].map((h, i) => <th key={i} className="pb-2 font-semibold">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-line">
              {agQ.map((a) => (
                <tr key={a.uid} className="transition hover:bg-panel2/50">
                  <td className="py-2.5 font-mono tracking-wider text-amber">{a.uid}</td>
                  <td>{a.name}</td><td className="text-mut">{a.os}</td>
                  <td>
                    {a.blocked ? <span className="text-alarm">заблокирован</span>
                      : a.online ? <span className="flex items-center gap-2 text-teal"><i className="led on" />в сети</span>
                      : <span className="text-dim">не в сети</span>}
                  </td>
                  <td className="font-mono text-xs text-dim">{new Date(a.last_seen).toLocaleString("ru-RU")}</td>
                  <td className="flex gap-1.5 py-2.5">
                    <button className="btn btn-amber !px-3 !py-1.5 !text-[11px]" onClick={() => onConnect?.(a.uid)} title="Открыть пульт с этим ID">Подключиться</button>
                    <button className={"btn !px-3 !py-1.5 !text-[11px] " + (a.blocked ? "btn-teal" : "btn-red")} onClick={() => block("agents", a.uid, !a.blocked)}>{a.blocked ? "Разблок." : "Блок"}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "us" && (
        <div className="panel mt-6 p-5">
          <div className="flex items-center gap-3">
            <p className="label">Пользователи {live && <span className="text-teal">· GET /api/users</span>}</p>
            <input className="inp ml-auto !w-72 !py-2 !text-[13px]" placeholder="Поиск: логин…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <table className="mt-4 w-full text-[13px]">
            <thead><tr className="text-left text-[10.5px] uppercase tracking-widest text-dim">{["#", "Логин", "Роль", "Создан", "Статус", ""].map((h, i) => <th key={i} className="pb-2 font-semibold">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-line">
              {usQ.map((u) => (
                <tr key={"u" + u.id} className="transition hover:bg-panel2/50">
                  <td className="py-2.5 font-mono text-mut">#{u.id}</td>
                  <td>{u.login}</td><td className="text-mut">{u.role}</td><td className="font-mono text-xs text-dim">{new Date(u.created).toLocaleDateString("ru-RU")}</td>
                  <td>{u.blocked ? <span className="text-alarm">заблокирован</span> : <span className="flex items-center gap-2 text-teal"><i className="led on" />активен</span>}</td>
                  <td>{u.login !== "admin" && <button className={"btn !px-3 !py-1.5 !text-[11px] " + (u.blocked ? "btn-teal" : "btn-red")} onClick={() => block("users", u.id, !u.blocked)}>{u.blocked ? "Разблок." : "Блок"}</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "ses" && (
        <div className="panel mt-6 p-5">
          <p className="label">Журнал сеансов {live && <span className="text-teal">· GET /api/sessions</span>}</p>
          <table className="mt-4 w-full text-[13px]">
            <thead><tr className="text-left text-[10.5px] uppercase tracking-widest text-dim">{["#", "Агент", "Оператор", "Начало", "Окончание", "Длительность", "Статус"].map((h) => <th key={h} className="pb-2 font-semibold">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-line">
              {data.sessions.map((s) => (
                <tr key={s.id} className="transition hover:bg-panel2/50">
                  <td className="py-2.5 font-mono text-mut">{s.id}</td>
                  <td className="font-mono tracking-wider text-amber">{s.agent_uid}</td>
                  <td className="font-mono text-mut">{s.operator}</td>
                  <td className="font-mono text-xs text-dim">{fmt(s.started)}</td>
                  <td className="font-mono text-xs text-dim">{fmt(s.ended)}</td>
                  <td className="font-mono text-xs">{dur(s.duration)}</td>
                  <td>{s.status === "active" ? <span className="flex items-center gap-2 text-teal"><i className="led on" />активен</span> : <span className="text-dim">закрыт</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "pol" && (
        <div className="panel mt-6 max-w-2xl p-6">
          <p className="label">Политики платформы · применяются ко всем агентам</p>
          <div className="mt-4 divide-y divide-line">
            {([
              ["require_accept", "Требовать «Принять» на хосте", "Без подтверждения доступ невозможен (кроме неконтролируемого режима)"],
              ["unattended_allowed", "Неконтролируемый доступ по постоянному паролю", "Для серверов, касс и машин без оператора"],
              ["file_transfer", "Передача файлов в сеансе", "Кусками по DataChannel, end-to-end"],
              ["chat", "Чат в сеансе", "Оператор ↔ человек за хостом"],
              ["record_by_default", "Запись экрана по умолчанию", "Каждый сеанс пишется в webm"],
            ] as const).map(([k, t, d]) => (
              <label key={k} className="flex cursor-pointer items-center justify-between gap-4 py-3.5">
                <span><span className="block text-sm font-semibold">{t}</span><span className="text-xs text-dim">{d}</span></span>
                <input type="checkbox" className="h-4 w-4 accent-[#F0A63C]" checked={pol[k] === "1"} onChange={(e) => setPol({ ...pol, [k]: e.target.checked ? "1" : "0" })} />
              </label>
            ))}
            <label className="flex items-center justify-between gap-4 py-3.5 text-sm font-semibold">Лимит сеанса, минут
              <input className="inp !w-24 font-mono" value={pol.max_session_min ?? ""} onChange={(e) => setPol({ ...pol, max_session_min: e.target.value })} />
            </label>
            <div className="py-3.5">
              <span className="text-sm font-semibold">Белый список IP операторов</span>
              <textarea className="inp font-mono mt-2 h-20 w-full !text-[12px]" placeholder="по одному в строке; пусто — разрешены все"
                value={pol.ip_whitelist ?? ""} onChange={(e) => setPol({ ...pol, ip_whitelist: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-amber mt-3" onClick={savePol}>Сохранить политики</button>
        </div>
      )}
    </div>
  );
}
