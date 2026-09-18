/**
 * МОСТ · Центр управления продуктом.
 * Разделы: Пульт оператора (реальный WebRTC-клиент) · Админ-панель · О продукте ·
 * Исходники монорепозитория · Развёртывание и чек-лист проверки.
 */
import { useEffect, useMemo, useState } from "react";
import OperatorView from "./views/Operator";
import AdminView from "./views/Admin";
import LandingView from "./views/Landing";

import rawReadme from "../README.md?raw";
import rawServerIndex from "../server/src/index.ts?raw";
import rawServerPkg from "../server/package.json?raw";
import rawServerTs from "../server/tsconfig.json?raw";
import rawAgentPkg from "../apps/agent/package.json?raw";
import rawAgentMain from "../apps/agent/src/main.ts?raw";
import rawAgentPreload from "../apps/agent/src/preload.ts?raw";
import rawAgentWin32 from "../apps/agent/src/win32.ts?raw";
import rawAgentSession from "../apps/agent/src/session.ts?raw";
import rawAgentUiHtml from "../apps/agent/src/ui.html?raw";
import rawAgentUiTs from "../apps/agent/src/ui.ts?raw";
import rawAgentBuilder from "../apps/agent/electron-builder.yml?raw";
import rawOperatorPkg from "../apps/operator/package.json?raw";
import rawAdminMain from "../apps/admin/src/main.tsx?raw";
import rawAdminPkg from "../apps/admin/package.json?raw";
import rawSiteHtml from "../apps/site/index.html?raw";
import rawSiteCss from "../apps/site/styles.css?raw";
import rawSiteJs from "../apps/site/script.js?raw";
import rawCompose from "../deploy/docker-compose.yml?raw";
import rawBuildSh from "../deploy/scripts/build-installer.sh?raw";


type View = "operator" | "admin" | "product" | "sources" | "deploy";
type Toast = { id: number; msg: string; kind: "ok" | "err" | "info" };

const Logo = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 512 512">
    <rect width="512" height="512" rx="96" fill="#0E1526" />
    <path d="M96 336 C 96 208, 416 208, 416 336" fill="none" stroke="#F0A63C" strokeWidth="42" strokeLinecap="round" />
    <line x1="176" y1="252" x2="176" y2="336" stroke="#F0A63C" strokeWidth="16" />
    <line x1="256" y1="236" x2="256" y2="336" stroke="#F0A63C" strokeWidth="16" />
    <line x1="336" y1="252" x2="336" y2="336" stroke="#F0A63C" strokeWidth="16" />
    <circle cx="96" cy="336" r="34" fill="#2FD3A6" />
    <circle cx="416" cy="336" r="34" fill="#2FD3A6" />
  </svg>
);

const NAV: { id: View; label: string; icon: React.ReactNode }[] = [
  { id: "operator", label: "Пульт", icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg> },
  { id: "admin", label: "Админ", icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg> },
  { id: "product", label: "О продукте", icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg> },
  { id: "sources", label: "Исходники", icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /></svg> },
  { id: "deploy", label: "Развёртывание", icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /></svg> },
];

export default function App() {
  const [view, setView] = useState<View>("operator");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [clock, setClock] = useState(() => new Date());
  const [prefillId, setPrefillId] = useState("");

  const notify = (msg: string, kind: "ok" | "err" | "info" = "info") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-3), { id, msg, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  };

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const sessionLive = view === "operator";

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="ambient" />

      {/* верхняя панель */}
      <header className="relative z-20 flex items-center gap-3 border-b border-line bg-ink2/80 px-4 py-2.5 backdrop-blur">
        <Logo />
        <div className="leading-tight">
          <p className="font-display text-[15px] font-black tracking-wide">МОСТ</p>
          <p className="font-mono text-[10px] tracking-widest text-dim">УДАЛЁННЫЙ ДОСТУП · v1.0</p>
        </div>
        <span className="chip ml-4 hidden sm:inline-flex"><i className="led on" />клиент-оператор готов</span>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-dim md:inline">сервер связи: ваш контур · WebRTC E2E</span>
          <span className="font-mono text-sm text-mut tabular-nums">{clock.toLocaleTimeString("ru-RU")}</span>
        </div>
      </header>

      <div className="relative z-10 flex min-h-0 flex-1">
        {/* левая навигация */}
        <nav className="flex w-[64px] flex-none flex-col items-center gap-1.5 border-r border-line bg-ink2/60 py-4 backdrop-blur lg:w-[190px] lg:items-stretch lg:px-3">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => setView(n.id)}
              className={"group flex items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-[13px] font-bold transition-all lg:justify-start lg:px-3 " +
                (view === n.id ? "bg-amber text-[#1a1204] shadow-[0_6px_20px_rgba(240,166,60,.25)]" : "text-mut hover:bg-panel hover:text-txt")}>
              <span className="flex-none">{n.icon}</span>
              <span className="hidden lg:inline">{n.label}</span>
            </button>
          ))}
          <div className="mt-auto hidden rounded-lg border border-line bg-panel/60 p-3 lg:block">
            <p className="label">Канал</p>
            <p className="mt-1.5 flex items-center gap-2 font-mono text-[11px] text-mut"><i className={"led " + (sessionLive ? "on" : "")} />{sessionLive ? "пульт активен" : "ожидание"}</p>
            <p className="mt-1 font-mono text-[11px] text-dim">данные: localStorage</p>
          </div>
        </nav>

        {/* содержимое */}
        <main className="min-w-0 flex-1 overflow-y-auto">
          <div key={view} className="h-full">
            {view === "operator" && <OperatorView notify={notify} prefillId={prefillId} />}
            {view === "admin" && <AdminView notify={notify} onConnect={(id) => {
              setPrefillId(id); setView("operator");
              notify(`ID ${id} подставлен в пульт — введите пароль агента`, "info");
            }} />}
            {view === "product" && <LandingView />}
            {view === "sources" && <SourcesView notify={notify} />}
            {view === "deploy" && <DeployView notify={notify} />}
          </div>
        </main>
      </div>

      {/* нижняя строка состояния */}
      <footer className="relative z-20 flex items-center gap-4 border-t border-line bg-ink2/80 px-4 py-1.5 font-mono text-[10.5px] text-dim backdrop-blur">
        <span>МОСТ · монорепозиторий: server / agent / operator / admin / site / deploy</span>
        <span className="hidden sm:inline">сигнализация ws://host:8787/ws</span>
        <span className="ml-auto flex items-center gap-2"><i className="led on" />WebRTC · DTLS-SRTP</span>
      </footer>

      {/* тосты */}
      <div className="pointer-events-none fixed bottom-8 right-5 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div key={t.id} className={"toast pointer-events-auto flex items-center gap-2.5 rounded-lg border px-4 py-2.5 text-[13px] font-semibold shadow-xl backdrop-blur " +
            (t.kind === "ok" ? "border-teal/50 bg-[#0c221b]/95 text-teal" : t.kind === "err" ? "border-alarm/50 bg-[#2a110e]/95 text-alarm" : "border-line2 bg-panel/95 text-txt")}>
            <i className={"led " + (t.kind === "ok" ? "on" : t.kind === "err" ? "err" : "warn")} />{t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════ ИСХОДНИКИ МОНОРЕПОЗИТОРИЯ ═══════════════ */
type SrcFile = { path: string; lang: string; content: string };
const FILES: SrcFile[] = [
  { path: "README.md", lang: "md", content: rawReadme },
  { path: "server/package.json", lang: "json", content: rawServerPkg },
  { path: "server/tsconfig.json", lang: "json", content: rawServerTs },
  { path: "server/src/index.ts", lang: "ts", content: rawServerIndex },
  { path: "apps/agent/package.json", lang: "json", content: rawAgentPkg },
  { path: "apps/agent/electron-builder.yml", lang: "yml", content: rawAgentBuilder },
  { path: "apps/agent/src/main.ts", lang: "ts", content: rawAgentMain },
  { path: "apps/agent/src/preload.ts", lang: "ts", content: rawAgentPreload },
  { path: "apps/agent/src/win32.ts", lang: "ts", content: rawAgentWin32 },
  { path: "apps/agent/src/session.ts", lang: "ts", content: rawAgentSession },
  { path: "apps/agent/src/ui.html", lang: "html", content: rawAgentUiHtml },
  { path: "apps/agent/src/ui.ts", lang: "ts", content: rawAgentUiTs },
  { path: "apps/operator/package.json", lang: "json", content: rawOperatorPkg },
  { path: "apps/admin/package.json", lang: "json", content: rawAdminPkg },
  { path: "apps/admin/src/main.tsx", lang: "ts", content: rawAdminMain },
  { path: "apps/site/index.html", lang: "html", content: rawSiteHtml },
  { path: "apps/site/styles.css", lang: "css", content: rawSiteCss },
  { path: "apps/site/script.js", lang: "js", content: rawSiteJs },
  { path: "deploy/docker-compose.yml", lang: "yml", content: rawCompose },
  { path: "deploy/scripts/build-installer.sh", lang: "sh", content: rawBuildSh },
];

function highlight(code: string, lang: string): string {
  const esc = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const comment = lang === "ts" || lang === "js" || lang === "json" || lang === "css"
    ? /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g : /(#[^\n]*)/g;
  const kw = /\b(const|let|var|function|return|import|from|export|type|interface|class|new|if|else|switch|case|break|continue|await|async|for|while|of|in|this|extends|implements|readonly|void|null|undefined|true|false|try|catch|throw|default|static|public|private|services|image|ports|volumes|environment|build|command|container_name|restart|depends_on|healthcheck|FROM|RUN|COPY|CMD|EXPOSE|WORKDIR|echo|cd|npm|docker|git|case|esac|then|fi|do|done|select)\b/g;
  return esc
    .replace(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)/g, "\u0001$1\u0002")
    .replace(comment, "\u0003$1\u0002")
    .replace(kw, (m) => "\u0004" + m + "\u0002")
    .replace(/\b(\d[\d._]*)\b/g, (m) => "\u0005" + m + "\u0002")
    .replace(/\u0001/g, '<span class="s">').replace(/\u0003/g, '<span class="c">')
    .replace(/\u0004/g, '<span class="k">').replace(/\u0005/g, '<span class="n">')
    .replace(/\u0002/g, "</span>");
}

function SourcesView({ notify }: { notify: (m: string, k?: "ok" | "err" | "info") => void }) {
  const [sel, setSel] = useState(3);
  const f = FILES[sel];
  const groups = useMemo(() => {
    const g = new Map<string, { idx: number; file: SrcFile }[]>();
    FILES.forEach((file, idx) => {
      const top = file.path.split("/")[0] === "README.md" ? "корень" : file.path.split("/")[0];
      if (!g.has(top)) g.set(top, []);
      g.get(top)!.push({ idx, file });
    });
    return g;
  }, []);
  const lines = useMemo(() => f.content.split("\n"), [f]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8 rise">
      <p className="label">Монорепозиторий · 4 компонента</p>
      <h2 className="font-display mt-1 text-2xl font-bold">Исходный код платформы</h2>
      <p className="mt-2 max-w-[70ch] text-[13.5px] text-mut">
        Полные исходники: сервер связи (Node 22 + SQLite + WS), агент-хост (Electron, desktopCapturer, koffi/SendInput),
        клиент-оператор (этот пульт), админ-панель, лендинг и docker-инфраструктура. Файлы открываются прямо здесь.
      </p>
      <div className="mt-6 grid gap-4 lg:grid-cols-[280px_1fr]">
        <aside className="panel self-start overflow-hidden p-2">
          {[...groups.entries()].map(([g, items]) => (
            <div key={g}>
              <p className="label px-3 pb-1 pt-3">{g}</p>
              {items.map(({ idx, file }) => (
                <button key={file.path} onClick={() => setSel(idx)}
                  className={"block w-full truncate rounded-md px-3 py-1.5 text-left font-mono text-[11.5px] transition " + (idx === sel ? "bg-amber text-[#1a1204] font-bold" : "text-mut hover:bg-panel2 hover:text-txt")}>
                  {file.path.split("/").slice(g === "корень" ? 0 : 1).join("/")}
                </button>
              ))}
            </div>
          ))}
        </aside>
        <div className="panel min-w-0 overflow-hidden">
          <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
            <span className="truncate font-mono text-[12.5px] text-amber">{f.path}</span>
            <span className="chip !text-[10px]">{f.lang}</span>
            <span className="chip !text-[10px]">{(f.content.length / 1024).toFixed(1)} КБ · {lines.length} строк</span>
            <button className="btn btn-ghost ml-auto !px-3 !py-1.5 !text-[11px]" onClick={() => { navigator.clipboard?.writeText(f.content); notify("Файл скопирован в буфер", "ok"); }}>Копировать</button>
            <button className="btn btn-ghost !px-3 !py-1.5 !text-[11px]" onClick={() => {
              const a = document.createElement("a");
              a.href = URL.createObjectURL(new Blob([f.content], { type: "text/plain" }));
              a.download = f.path.split("/").pop()!; a.click();
              notify("Файл скачивается", "ok");
            }}>Скачать</button>
          </div>
          <div className="codebox max-h-[62vh] overflow-auto">
            <table className="w-full border-collapse">
              <tbody>
                {lines.map((l, i) => (
                  <tr key={i} className="align-top hover:bg-panel2/40">
                    <td className="w-10 select-none border-r border-line px-2 text-right text-[10.5px] leading-[1.55] text-dim">{i + 1}</td>
                    <td className="whitespace-pre px-3 leading-[1.55]" dangerouslySetInnerHTML={{ __html: highlight(l, f.lang) || "&nbsp;" }} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════ РАЗВЁРТЫВАНИЕ + ЧЕК-ЛИСТ ═══════════════ */
const STEPS: { t: string; d: string; cmds: string[] }[] = [
  { t: "Сервер связи", d: "Сигнализация /ws + REST /api + SQLite + раздача статики оператора. Без нативных модулей (node:sqlite).", cmds: ["cd server && npm install", "npm run dev   # http://<IP>:8787, ws://<IP>:8787/ws"] },
  { t: "TURN для NAT (опционально в LAN)", d: "coturn с long-term credentials; оператор уже настроен на most / most-turn-2026.", cmds: ["cd deploy && docker compose up -d coturn"] },
  { t: "Агент на ПК-1 (Windows)", d: "Electron + koffi (prebuilt, без node-gyp). В трее — ID и одноразовый пароль.", cmds: ["cd apps/agent && npm install", "npm start", "npm run dist   # .exe-инсталлятор + portable"] },
  { t: "Пульт на ПК-2 (браузер)", d: "Настройки → «Свой сервер» → ws://<IP-сервера>:8787/ws. Ввести ID и пароль агента.", cmds: ["# в корне репозитория", "npm install && npm run dev   # http://<IP-ПК-2>:3000"] },
  { t: "Продакшен: docker", d: "Сервер + coturn одной командой; статика оператора монтируется в контейнер.", cmds: ["bash deploy/scripts/build-installer.sh web", "cd deploy && docker compose up -d --build"] },
  { t: "Админка", d: "Отдельное приложение apps/admin или раздел «Админ» этого пульта. Вход admin / most-2026.", cmds: ["cd apps/admin && npm install && npm run dev   # :3001"] },
];

const CHECKS = [
  "ПК-1: агент запущен, в трее ID (9 цифр) и одноразовый пароль",
  "ПК-2: пульт открыт, брокер = ваш сервер, ID и пароль введены",
  "На ПК-1 всплыл запрос «Принять/Отклонить» (таймаут 30 с) → Принять",
  "На ПК-2 живой экран ПК-1 (мышь хоста видна в реальном времени)",
  "Мышь оператора управляет ПК-1: движение, клики, колесо",
  "Клавиатура: «захват» включён — набор идёт на ПК-1 (проверка в Блокноте)",
  "Чат работает в обе стороны",
  "Файлы: оператор→хост (прогресс, файл в «Загрузки/МОСТ») и хост→оператор",
  "Ctrl+Alt+Del срабатывает на ПК-1 (или Блокировать/Диспетчер задач)",
  "REC пишет webm, по «Стоп» файл скачивается",
  "Сеанс виден в журнале оператора, агента и в GET /api/sessions",
];

function DeployView({ notify }: { notify: (m: string, k?: "ok" | "err" | "info") => void }) {
  const [done, setDone] = useState<boolean[]>(() => {
    try { return JSON.parse(localStorage.getItem("most-checks") ?? "null") ?? CHECKS.map(() => false); } catch { return CHECKS.map(() => false); }
  });
  const toggle = (i: number) => {
    const nd = done.map((d, j) => (j === i ? !d : d));
    setDone(nd); localStorage.setItem("most-checks", JSON.stringify(nd));
  };
  const pct = Math.round((done.filter(Boolean).length / CHECKS.length) * 100);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8 rise">
      <p className="label">Пошагово · от нуля до живого сеанса</p>
      <h2 className="font-display mt-1 text-2xl font-bold">Развёртывание</h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {STEPS.map((s, i) => (
          <div key={i} className="panel p-5">
            <p className="flex items-center gap-3"><span className="font-display text-xl font-black text-amber">{i + 1}</span><span className="font-display text-[14.5px] font-bold">{s.t}</span></p>
            <p className="mt-2 text-[13px] leading-relaxed text-mut">{s.d}</p>
            <div className="mt-3 space-y-1.5">
              {s.cmds.map((c) => (
                <div key={c} className="group flex items-center gap-2 rounded-lg border border-line bg-[#0A0F1C] px-3 py-2">
                  <span className="font-mono text-[11.5px] text-teal">$</span>
                  <code className="min-w-0 flex-1 truncate font-mono text-[11.5px] text-[#c8d6ee]">{c.replace(/^#\s?/, "").replace(/^\$\s?/, "")}</code>
                  <button className="text-dim opacity-0 transition group-hover:opacity-100 hover:text-amber" onClick={() => { navigator.clipboard?.writeText(c.replace(/^#\s?/, "")); notify("Команда скопирована", "ok"); }} title="Копировать">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="panel overflow-hidden">
          <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
            <span className="font-mono text-[12.5px] text-amber">deploy/docker-compose.yml</span>
            <button className="btn btn-ghost ml-auto !px-3 !py-1.5 !text-[11px]" onClick={() => { navigator.clipboard?.writeText(rawCompose); notify("docker-compose.yml скопирован", "ok"); }}>Копировать</button>
          </div>
          <pre className="codebox max-h-72 overflow-auto px-4 py-3 text-[#c8d6ee]" dangerouslySetInnerHTML={{ __html: highlight(rawCompose, "yml") }} />
          <div className="border-t border-line px-4 py-3">
            <p className="label">Офлайн-тест в LAN (без интернета)</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-mut">
              ПК-сервер: <code className="font-mono text-teal">npm run dev</code> в server/ + <code className="font-mono text-teal">docker compose up -d coturn</code>.
              ПК-1: агент с брокером <code className="font-mono text-teal">ws://&lt;IP-сервера&gt;:8787/ws</code>. ПК-2: пульт с тем же брокером.
              Внешние соединения не требуются — только STUN coturn'а для разных подсетей.
            </p>
          </div>
        </div>

        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <p className="label">Чек-лист «Как проверить»</p>
            <span className="font-mono text-[12px] text-amber">{pct}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-teal transition-all duration-500" style={{ width: pct + "%" }} />
          </div>
          <ul className="mt-4 space-y-1.5">
            {CHECKS.map((c, i) => (
              <li key={i}>
                <button onClick={() => toggle(i)} className={"flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-[12.5px] transition " + (done[i] ? "border-teal/40 bg-[#0c221b]/60 text-mut line-through" : "border-line bg-ink2 hover:border-line2")}>
                  <span className={"mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded border text-[10px] font-black " + (done[i] ? "border-teal bg-teal text-[#06281e]" : "border-line2 text-transparent")}>✓</span>
                  {c}
                </button>
              </li>
            ))}
          </ul>
          <button className="btn btn-ghost mt-3 w-full !text-xs" onClick={() => { setDone(CHECKS.map(() => false)); localStorage.removeItem("most-checks"); notify("Чек-лист сброшен", "info"); }}>Сбросить чек-лист</button>
        </div>
      </div>
    </div>
  );
}
