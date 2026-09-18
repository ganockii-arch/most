/** МОСТ Агент — интерфейс (renderer, бандлится esbuild в dist/ui.js). */
import { AgentSession, SessionState } from "./session";

declare global { interface Window { most: any; electronDesktopCapturer: any } }
const $ = <T extends HTMLElement = any>(s: string) => document.querySelector(s) as T;
const fmtTime = (ts: number) => new Date(ts).toLocaleTimeString("ru-RU");

const logBox = $("#log");
function log(kind: string, text: string) {
  const d = document.createElement("div");
  d.innerHTML = `<span>${fmtTime(Date.now())}</span>${text}`;
  logBox.prepend(d);
  while (logBox.children.length > 20) logBox.lastChild!.remove();
}

const STATE_TXT: Record<SessionState, string> = {
  offline: "офлайн", connecting: "подключение…", reconnecting: "переподключение",
  online: "в сети", request: "входящий запрос", starting: "запуск сеанса…", active: "СЕАНС АКТИВЕН",
};

/* ── входящий запрос: модалка с таймаутом 30 с ── */
let resolvePrompt: ((v: boolean) => void) | null = null;
let countTimer: number | null = null;
function promptIncoming(d: { from: string; name: string }): Promise<boolean> {
  $("#m-who").textContent = `Оператор «${d.name}» (${d.from}) запрашивает управление этим компьютером.`;
  $("#modal").classList.add("show");
  let left = 30;
  $("#m-bar").style.width = "100%";
  countTimer = window.setInterval(() => {
    left -= 0.3;
    $("#m-bar").style.width = Math.max(0, (left / 30) * 100) + "%";
  }, 300);
  return new Promise<boolean>((res) => {
    resolvePrompt = (v) => {
      if (countTimer) clearInterval(countTimer);
      $("#modal").classList.remove("show");
      resolvePrompt = null;
      res(v);
    };
  });
}
$("#m-yes").onclick = () => resolvePrompt?.(true);
$("#m-no").onclick = () => resolvePrompt?.(false);

/* ── чат и файлы ── */
function chatMsg(from: string, msg: string) {
  const d = document.createElement("div");
  d.className = "msg " + (from === "agent" ? "me" : "op");
  d.textContent = msg;
  $("#chatbox").appendChild(d);
  $("#chatbox").scrollTop = 1e6;
}
function fileLine(p: { name: string; size: number; got: number; dir: string }) {
  const pct = Math.min(100, Math.round((p.got / Math.max(1, p.size)) * 100));
  const dirTxt = p.dir === "to-host" ? "приём" : "отправка";
  $("#files").innerHTML = `${dirTxt}: ${p.name} — ${pct}% ${"▮".repeat(Math.round(pct / 10))}${"▯".repeat(10 - Math.round(pct / 10))}`;
  if (pct >= 100) setTimeout(() => ($("#files").innerHTML = ""), 4000);
}

const session = new AgentSession({
  onState: (s, extra) => {
    $("#state").textContent = STATE_TXT[s] + (s === "reconnecting" && extra?.attempt ? `, попытка ${extra.attempt}` : "");
    const led = $("#led");
    led.className = "led " + (s === "active" ? "on" : s === "online" ? "on" : s === "offline" ? "" : "warn");
    $("#id").textContent = session.id ? session.id.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3") : "— — —";
    $("#pass").textContent = s === "offline" || s === "connecting" ? "······" : session.oneTimePass;
    $("#endbtn").style.display = s === "active" ? "" : "none";
    /* модалку запроса показывает hooks.prompt (см. ниже) — здесь только индикация состояния */
    if (s === "online") (window.most as any)?.setTrayText?.(session.id);
    void extra;
  },
  onLog: log,
  onChat: (m) => chatMsg(m.from, m.msg),
  onFile: fileLine,
  prompt: promptIncoming,
  onDataChannel: (open) => { $("#rec").classList.toggle("red", open); },
});

/* ── настройки ── */
async function boot() {
  const s = await window.most.settings.get();
  $("#s-broker").value = s.broker; $("#s-stun").value = s.stun; $("#s-turn").value = s.turnUrl;
  $("#s-fps").value = String(s.fps); $("#s-fps-v").textContent = s.fps;
  $("#s-q").value = s.quality; $("#s-auto").checked = s.autostart; $("#s-min").checked = s.startMinimized;
  $("#unatt").checked = s.unattended;
  const host = await window.most.host();
  $("#host").textContent = `${host.hostname} · ${host.platform}/${host.arch} · ${host.mem} RAM`;
  try {
    /* список мониторов — из main-процесса (monitors:list), id источника — из desktopCapturer */
    const mons: any[] = await window.most.monitors();
    const sel = $("#s-mon") as HTMLSelectElement;
    sel.innerHTML = "";
    let srcs: any[] = [];
    try { srcs = await window.electronDesktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 64, height: 36 } }); }
    catch (e: any) { log("monitor", "desktopCapturer недоступен (" + (e?.message ?? e) + ") — беру весь экран"); }
    mons.forEach((m: any, i: number) => {
      const src = srcs.find((x: any) => String(x.display_id) === String(m.id)) ?? srcs[i];
      const o = document.createElement("option");
      o.value = src?.id ?? `screen:${m.id}:0`;
      o.textContent = m.label;
      sel.appendChild(o);
    });
    if (s.monitorId) sel.value = s.monitorId;
  } catch { /* один экран по умолчанию */ }
  session.connect({ broker: s.broker, persistentId: s.persistentId });
  log("boot", `Брокер: ${s.broker}`);
}

const sha256hex = async (s: string) => {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

$("#s-save").onclick = async () => {
  const s = await window.most.settings.get();
  await window.most.settings.set({
    broker: $("#s-broker").value.trim() || s.broker, stun: $("#s-stun").value.trim(),
    turnUrl: $("#s-turn").value.trim(), fps: Number($("#s-fps").value),
    quality: $("#s-q").value, autostart: $("#s-auto").checked, startMinimized: $("#s-min").checked,
    monitorId: $("#s-mon").value || undefined,
  });
  if ($("#s-auto").checked !== s.autostart) window.most.autostart($("#s-auto").checked);
  log("settings", "Настройки сохранены (переподключение для применения брокера)");
};
$("#unatt-save").onclick = async () => {
  const on = $("#unatt").checked, pass = $("#unatt-pass").value;
  if (on && pass.length < 6) { $("#unatt-note").textContent = "Пароль короче 6 символов"; return; }
  await window.most.settings.set({ unattended: on, passHash: on ? await sha256hex(pass) : "" });
  $("#unatt-note").textContent = on ? "Включено: пароль хранится только в виде хэша" : "Выключено";
  log("unattended", on ? "Неконтролируемый доступ включён" : "Неконтролируемый доступ выключен");
};
$("#s-fps").addEventListener("input", () => ($("#s-fps-v").textContent = $("#s-fps").value));
$("#copy").onclick = () => {
  navigator.clipboard?.writeText(`ID: ${session.id}\nПароль: ${session.oneTimePass}`);
  log("ui", "ID и пароль скопированы в буфер");
};
$("#reconnect").onclick = async () => { const s = await window.most.settings.get(); session.connect({ broker: s.broker, persistentId: s.persistentId }); };
$("#endbtn").onclick = () => session.endSession("Завершено на хосте");
$("#rec").onclick = () => { const on = session.toggleRecording(); $("#rec").textContent = on ? "■ Стоп запись" : "● Запись экрана"; };
$("#sendfile").onclick = () => session.sendFileToOperator();
$("#chat-send").onclick = () => {
  const v = $("#chat-in").value.trim();
  if (v) { session.chat(v); $("#chat-in").value = ""; }
};
$("#chat-in").addEventListener("keydown", (e: any) => { if (e.key === "Enter") $("#chat-send").click(); });

boot();

export {}; // файл — модуль (declare global для window.most требует модульности)
