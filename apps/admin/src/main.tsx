/**
 * МОСТ · Админ-панель (отдельное приложение, React + Vite).
 * Обзор с графиками, пользователи (поиск/блокировка), сеансы, политики.
 * Работает против REST сервера связи (/api/*); без сервера — офлайн демо-данные.
 * Вход: admin / most-2026.
 */
import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

const CSS = `
:root{--bg:#0B1220;--panel:#111A2C;--panel2:#0E1728;--line:#22304a;--txt:#E8EDF6;--mut:#8CA0BE;--amber:#F0A63C;--green:#2FD3A6;--red:#F0564A}
*{box-sizing:border-box;margin:0}body{background:var(--bg);color:var(--txt);font:14px/1.5 "Segoe UI",system-ui,sans-serif}
.app{max-width:1180px;margin:0 auto;padding:22px 20px 60px}
header{display:flex;align-items:center;gap:12px;margin-bottom:18px}
header h1{font-size:20px;letter-spacing:.04em}
.badge{font-size:11px;padding:3px 10px;border-radius:99px;border:1px solid var(--line);color:var(--mut)}
.badge.live{color:var(--green);border-color:var(--green)}
.tabs{display:flex;gap:6px;margin:16px 0}
.tab{background:none;border:1px solid var(--line);color:var(--mut);padding:7px 16px;border-radius:8px;cursor:pointer;font-size:13px}
.tab.on{background:var(--amber);color:#1a1204;border-color:var(--amber);font-weight:700}
.grid{display:grid;gap:12px}.c4{grid-template-columns:repeat(4,1fr)}.c2{grid-template-columns:2fr 1fr}
.card{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:14px 16px}
.card h3{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--mut);margin-bottom:10px}
.stat b{font-size:26px;display:block;font-family:Consolas,monospace;color:var(--amber)}
.stat span{font-size:12px;color:var(--mut)}
table{width:100%;border-collapse:collapse;font-size:13px}
th{text-align:left;color:var(--mut);font-weight:600;padding:7px 8px;border-bottom:1px solid var(--line);font-size:11px;text-transform:uppercase;letter-spacing:.08em}
td{padding:8px;border-bottom:1px solid #1a2740}
tr:hover td{background:#141f36}
input,select{background:#0D1526;color:var(--txt);border:1px solid var(--line);border-radius:6px;padding:7px 9px;font-size:13px}
.btn{background:var(--amber);border:0;color:#1a1204;border-radius:7px;padding:7px 14px;font-weight:700;cursor:pointer}
.btn.ghost{background:none;color:var(--txt);border:1px solid var(--line);font-weight:500}
.btn.red{background:var(--red);color:#fff}.btn.gr{background:var(--green);color:#06281e}
.login{max-width:360px;margin:12vh auto;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:26px}
.login h1{font-size:22px;margin-bottom:4px}.login p{color:var(--mut);font-size:13px;margin-bottom:16px}
.login input{width:100%;margin-bottom:10px}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px}
.dot.on{background:var(--green);box-shadow:0 0 6px var(--green)}.dot.off{background:#54617d}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.mut{color:var(--mut);font-size:12px}
label.pol{display:flex;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:1px solid #1a2740;font-size:13px}
svg text{font-family:Consolas,monospace;font-size:10px;fill:var(--mut)}
@media(max-width:900px){.c4,.c2{grid-template-columns:1fr}}
`;

type Overview = {
  online_agents: number; online_operators: number; sessions_today: number; minutes_today: number;
  sessions_total: number; agents_total: number; series: { d: string; sessions: number; minutes: number }[];
};
type Agent = { uid: string; name: string; os: string; last_seen: number; blocked: number };
type User = { id: number; login: string; role: string; blocked: number; created: number };
type Session = { id: number; agent_uid: string; operator: string; started: number; ended: number | null; duration: number | null; status: string };

/* детерминированные демо-данные (офлайн, без сервера) */
function demo(): { ov: Overview; agents: Agent[]; users: User[]; sessions: Session[] } {
  const series = Array.from({ length: 14 }, (_, i) => {
    const v = Math.round(6 + 5 * Math.sin(i / 2.1) + ((i * 7) % 5));
    return { d: new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(5, 10), sessions: v, minutes: v * (9 + (i % 6)) };
  });
  const agents: Agent[] = [
    { uid: "481516234", name: "Бухгалтерия-03", os: "Windows 11", last_seen: Date.now() - 12e4, blocked: 0 },
    { uid: "271828182", name: "Касса-01", os: "Windows 10", last_seen: Date.now() - 36e5, blocked: 0 },
    { uid: "314159265", name: "Склад-Терминал", os: "Windows 10", last_seen: Date.now() - 86e6, blocked: 0 },
    { uid: "141421356", name: "ДИТ-Стенд", os: "Windows 11", last_seen: Date.now() - 2 * 864e5, blocked: 1 },
  ];
  const users: User[] = [
    { id: 1, login: "admin", role: "admin", blocked: 0, created: Date.now() - 90 * 864e5 },
    { id: 2, login: "support-1", role: "operator", blocked: 0, created: Date.now() - 40 * 864e5 },
    { id: 3, login: "support-2", role: "operator", blocked: 0, created: Date.now() - 12 * 864e5 },
    { id: 4, login: "guest-audit", role: "operator", blocked: 1, created: Date.now() - 3 * 864e5 },
  ];
  const sessions: Session[] = Array.from({ length: 9 }, (_, i) => ({
    id: 100 + i, agent_uid: agents[i % 4].uid, operator: "op-" + (i % 2 ? "a1b2c3" : "d4e5f6"),
    started: Date.now() - i * 7e6, ended: Date.now() - i * 7e6 + (400 + i * 130) * 1000,
    duration: 400 + i * 130, status: "closed",
  }));
  sessions[0] = { ...sessions[0], ended: null, duration: null, status: "active" };
  return {
    ov: {
      online_agents: 2, online_operators: 1, sessions_today: series[13].sessions,
      minutes_today: series[13].minutes, sessions_total: 128, agents_total: agents.length, series,
    },
    agents, users, sessions,
  };
}

const fmt = (ts: number | null) => (ts ? new Date(ts).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "—");
const dur = (s: number | null) => (s == null ? "—" : `${Math.floor(s / 60)} мин ${s % 60} с`);

function LineChart({ data }: { data: Overview["series"] }) {
  const W = 560, H = 150, P = 24;
  const max = Math.max(1, ...data.map((d) => d.sessions));
  const pts = data.map((d, i) => [P + (i * (W - 2 * P)) / (data.length - 1), H - P - (d.sessions / max) * (H - 2 * P)]);
  const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const len = 1400;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%" }}>
      {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={P} x2={W - P} y1={H - P - f * (H - 2 * P)} y2={H - P - f * (H - 2 * P)} stroke="#1c2a45" />)}
      <path d={path + ` L ${W - P} ${H - P} L ${P} ${H - P} Z`} fill="rgba(240,166,60,.09)" />
      <path d={path} fill="none" stroke="#F0A63C" strokeWidth="2.5" strokeLinecap="round"
        strokeDasharray={len} strokeDashoffset={len} style={{ animation: "dash 1.2s ease forwards" }} />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="#0B1220" stroke="#F0A63C" strokeWidth="1.6" />)}
      {data.map((d, i) => (i % 2 === 0 ? <text key={i} x={pts[i][0]} y={H - 6} textAnchor="middle">{d.d}</text> : null))}
      <style>{`@keyframes dash{to{stroke-dashoffset:0}}`}</style>
    </svg>
  );
}

function App() {
  const [auth, setAuth] = useState<string | null>(() => localStorage.getItem("most-admin-token"));
  const [login, setLogin] = useState(""); const [pass, setPass] = useState(""); const [err, setErr] = useState("");
  const [api, setApi] = useState(() => localStorage.getItem("most-admin-api") ?? "http://localhost:8787");
  const [live, setLive] = useState(false);
  const [tab, setTab] = useState<"ov" | "users" | "sessions" | "pol">("ov");
  const [data, setData] = useState(demo);
  const [q, setQ] = useState("");
  const [pol, setPol] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState("");

  const D = useMemo(() => data, [data]);

  const refresh = async (token: string, baseUrl: string, isLive: boolean) => {
    if (!isLive) { setData(demo()); setPol(JSON.parse(localStorage.getItem("most-admin-pol") || "null") ?? { require_accept: "1", unattended_allowed: "1", max_session_min: "480", record_by_default: "0", file_transfer: "1", chat: "1", ip_whitelist: "" }); return; }
    const H = { Authorization: "Bearer " + token };
    try {
      const [ov, ag, us, se, po] = await Promise.all([
        fetch(baseUrl + "/api/stats/overview", { headers: H }).then((r) => r.json()),
        fetch(baseUrl + "/api/agents", { headers: H }).then((r) => r.json()),
        fetch(baseUrl + "/api/users", { headers: H }).then((r) => r.json()),
        fetch(baseUrl + "/api/sessions", { headers: H }).then((r) => r.json()),
        fetch(baseUrl + "/api/policies", { headers: H }).then((r) => r.json()),
      ]);
      setData({ ov, agents: ag, users: us, sessions: se });
      setPol(po);
    } catch { setLive(false); }
  };

  const tryLive = async (token: string, baseUrl: string) => {
    try {
      const c = new AbortController(); const t = setTimeout(() => c.abort(), 1500);
      const r = await fetch(baseUrl + "/api/health", { signal: c.signal }); clearTimeout(t);
      if (r.ok) { setLive(true); refresh(token, baseUrl, true); return true; }
    } catch { /* сервер недоступен — остаёмся в демо */ }
    setLive(false); refresh(token, baseUrl, false); return false;
  };

  const submit = async () => {
    setErr("");
    localStorage.setItem("most-admin-api", api);
    try {
      const r = await fetch(api + "/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, pass }),
      });
      if (!r.ok) throw new Error();
      const j = await r.json();
      localStorage.setItem("most-admin-token", j.token);
      setAuth(j.token); setLive(true); refresh(j.token, api, true);
      return;
    } catch { /* офлайн-проверка */ }
    if (login === "admin" && pass === "most-2026") {
      const tok = "offline-" + Date.now();
      localStorage.setItem("most-admin-token", tok);
      setAuth(tok); tryLive(tok, api);
    } else setErr("Неверный логин или пароль");
  };

  useEffect(() => { if (auth) tryLive(auth, api); /* eslint-disable-next-line */ }, []);

  const block = async (kind: "agents" | "users", id: string | number, blocked: boolean) => {
    if (live && auth) {
      await fetch(api + `/api/${kind}/block`, {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + auth },
        body: JSON.stringify(kind === "agents" ? { uid: id, blocked } : { id, blocked }),
      }).catch(() => {});
    }
    setData((d) => kind === "agents"
      ? { ...d, agents: d.agents.map((a) => (a.uid === id ? { ...a, blocked: blocked ? 1 : 0 } : a)) }
      : { ...d, users: d.users.map((u) => (u.id === id ? { ...u, blocked: blocked ? 1 : 0 } : u)) });
  };

  const savePol = async () => {
    if (live && auth) await fetch(api + "/api/policies", { method: "PUT", headers: { "Content-Type": "application/json", Authorization: "Bearer " + auth }, body: JSON.stringify(pol) }).catch(() => {});
    else localStorage.setItem("most-admin-pol", JSON.stringify(pol));
    setSaved("Политики сохранены · " + new Date().toLocaleTimeString("ru-RU"));
    setTimeout(() => setSaved(""), 2500);
  };

  if (!auth) {
    return (
      <div className="login">
        <h1>МОСТ · Админ</h1>
        <p>Панель управления платформой удалённого доступа</p>
        <input placeholder="Сервер API (http://host:8787)" value={api} onChange={(e) => setApi(e.target.value)} />
        <input placeholder="Логин" value={login} onChange={(e) => setLogin(e.target.value)} />
        <input type="password" placeholder="Пароль" value={pass} onChange={(e) => setPass(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()} />
        {err && <p style={{ color: "var(--red)" }}>{err}</p>}
        <button className="btn" style={{ width: "100%" }} onClick={submit}>Войти</button>
        <p className="mut" style={{ marginTop: 12 }}>Без сервера действует офлайн-вход: admin / most-2026 (демо-данные)</p>
      </div>
    );
  }

  const agQ = D.agents.filter((a) => (a.uid + a.name).toLowerCase().includes(q.toLowerCase()));
  const usQ = D.users.filter((u) => u.login.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="app">
      <header>
        <svg width="26" height="26" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#0E1526" /><path d="M96 336 C 96 208, 416 208, 416 336" fill="none" stroke="#F0A63C" strokeWidth="42" strokeLinecap="round" /><circle cx="96" cy="336" r="34" fill="#2FD3A6" /><circle cx="416" cy="336" r="34" fill="#2FD3A6" /></svg>
        <h1>МОСТ · Админ-панель</h1>
        <span className={"badge" + (live ? " live" : "")}>{live ? "LIVE · " + api : "ОФЛАЙН · демо-данные"}</span>
        <span style={{ marginLeft: "auto" }} className="row">
          <button className="btn ghost" onClick={() => tryLive(auth, api)}>Проверить сервер</button>
          <button className="btn ghost" onClick={() => refresh(auth, api, live)}>Обновить</button>
          <button className="btn ghost" onClick={() => { localStorage.removeItem("most-admin-token"); setAuth(null); }}>Выйти</button>
        </span>
      </header>

      <div className="tabs">
        {([["ov", "Обзор"], ["users", "Пользователи и агенты"], ["sessions", "Сеансы"], ["pol", "Политики"]] as const).map(([k, t]) => (
          <button key={k} className={"tab" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{t}</button>
        ))}
      </div>

      {tab === "ov" && (
        <>
          <div className="grid c4">
            <div className="card stat"><b>{D.ov.online_agents}</b><span><i className="dot on" />агентов в сети</span></div>
            <div className="card stat"><b>{D.ov.sessions_today}</b><span>сеансов сегодня</span></div>
            <div className="card stat"><b>{D.ov.minutes_today}</b><span>минут доступа сегодня</span></div>
            <div className="card stat"><b>{D.ov.sessions_total}</b><span>сеансов всего · агентов {D.ov.agents_total}</span></div>
          </div>
          <div className="grid c2" style={{ marginTop: 12 }}>
            <div className="card"><h3>Сеансы за 14 дней</h3><LineChart data={D.ov.series} /></div>
            <div className="card"><h3>Минуты по дням</h3>
              <svg viewBox="0 0 300 150" style={{ width: "100%" }}>
                {D.ov.series.map((d, i) => {
                  const max = Math.max(1, ...D.ov.series.map((x) => x.minutes));
                  const h = (d.minutes / max) * 110;
                  return <rect key={i} x={12 + i * 20.4} y={130 - h} width="13" height={h} rx="2" fill={i === 13 ? "#F0A63C" : "#2b3d61"} />;
                })}
                <text x="12" y="146">−14д</text><text x="268" y="146">сегодня</text>
              </svg>
            </div>
          </div>
        </>
      )}

      {(tab === "users") && (
        <div className="card">
          <div className="row" style={{ marginBottom: 10 }}>
            <h3 style={{ margin: 0 }}>Агенты и пользователи</h3>
            <input style={{ marginLeft: "auto" }} placeholder="Поиск по ID / имени / логину…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <h3>Агенты-хосты</h3>
          <table>
            <thead><tr><th>ID</th><th>Имя</th><th>ОС</th><th>Последний вход</th><th>Статус</th><th></th></tr></thead>
            <tbody>
              {agQ.map((a) => (
                <tr key={a.uid}>
                  <td style={{ fontFamily: "Consolas,monospace", color: "var(--amber)" }}>{a.uid}</td>
                  <td>{a.name}</td><td>{a.os}</td><td>{fmt(a.last_seen)}</td>
                  <td>{a.blocked ? <span style={{ color: "var(--red)" }}>заблокирован</span> : <><i className="dot on" />активен</>}</td>
                  <td><button className={"btn " + (a.blocked ? "gr" : "red")} onClick={() => block("agents", a.uid, !a.blocked)}>{a.blocked ? "Разблокировать" : "Блок"}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 style={{ marginTop: 16 }}>Пользователи (операторы)</h3>
          <table>
            <thead><tr><th>ID</th><th>Логин</th><th>Роль</th><th>Создан</th><th>Статус</th><th></th></tr></thead>
            <tbody>
              {usQ.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td><td>{u.login}</td><td>{u.role}</td><td>{fmt(u.created)}</td>
                  <td>{u.blocked ? <span style={{ color: "var(--red)" }}>заблокирован</span> : <><i className="dot on" />активен</>}</td>
                  <td>{u.login !== "admin" && <button className={"btn " + (u.blocked ? "gr" : "red")} onClick={() => block("users", u.id, !u.blocked)}>{u.blocked ? "Разблокировать" : "Блок"}</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "sessions" && (
        <div className="card">
          <h3>Журнал сеансов</h3>
          <table>
            <thead><tr><th>#</th><th>Агент</th><th>Оператор</th><th>Начало</th><th>Окончание</th><th>Длительность</th><th>Статус</th></tr></thead>
            <tbody>
              {D.sessions.map((s) => (
                <tr key={s.id}>
                  <td style={{ fontFamily: "Consolas,monospace" }}>{s.id}</td>
                  <td style={{ fontFamily: "Consolas,monospace", color: "var(--amber)" }}>{s.agent_uid}</td>
                  <td>{s.operator}</td><td>{fmt(s.started)}</td><td>{fmt(s.ended)}</td><td>{dur(s.duration)}</td>
                  <td>{s.status === "active" ? <span style={{ color: "var(--green)" }}>● активен</span> : "закрыт"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "pol" && (
        <div className="card" style={{ maxWidth: 640 }}>
          <h3>Политики платформы {saved && <span style={{ color: "var(--green)", textTransform: "none", letterSpacing: 0 }}>— {saved}</span>}</h3>
          {([
            ["require_accept", "Требовать подтверждение на хосте (иначе только неконтролируемый доступ)"],
            ["unattended_allowed", "Разрешить неконтролируемый доступ по постоянному паролю"],
            ["file_transfer", "Разрешить передачу файлов"],
            ["chat", "Разрешить чат в сеансе"],
            ["record_by_default", "Включать запись экрана по умолчанию"],
          ] as const).map(([k, label]) => (
            <label key={k} className="pol">{label}
              <input type="checkbox" checked={pol[k] === "1"} onChange={(e) => setPol({ ...pol, [k]: e.target.checked ? "1" : "0" })} />
            </label>
          ))}
          <label className="pol">Максимальная длительность сеанса, мин
            <input style={{ width: 90 }} value={pol.max_session_min ?? ""} onChange={(e) => setPol({ ...pol, max_session_min: e.target.value })} />
          </label>
          <label className="pol" style={{ alignItems: "flex-start", flexDirection: "column", gap: 6 }}>Белый список IP (по одному в строке, пусто = все)
            <textarea style={{ width: "100%", minHeight: 70, background: "#0D1526", color: "var(--txt)", border: "1px solid var(--line)", borderRadius: 6, padding: 8 }}
              value={pol.ip_whitelist ?? ""} onChange={(e) => setPol({ ...pol, ip_whitelist: e.target.value })} />
          </label>
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" onClick={savePol}>Сохранить политики</button>
            <span className="mut">{live ? "будет отправлено PUT /api/policies" : "офлайн: хранится в localStorage"}</span>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<><style>{CSS}</style><App /></>);
