/**
 * МОСТ · О продукте — лендинг платформы (зеркало apps/site внутри пульта).
 */
import { useEffect, useRef, useState } from "react";

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setVis(true); io.disconnect(); } }), { threshold: 0.1 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={(className ?? "") + " transition-all duration-700 " + (vis ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")}>{children}</div>;
}

/* собранные артефакты агента: если apps/agent/release/*.exe существуют — отдаём их напрямую */
const artifacts = import.meta.glob("../../apps/agent/release/*.exe", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const setupExe = Object.entries(artifacts).find(([p]) => /setup/i.test(p))?.[1];
const portableExe = Object.entries(artifacts).find(([p]) => /portable/i.test(p))?.[1];

const Logo = () => (
  <svg width="24" height="24" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#0E1526" /><path d="M96 336 C 96 208, 416 208, 416 336" fill="none" stroke="#F0A63C" strokeWidth="42" strokeLinecap="round" /><circle cx="96" cy="336" r="34" fill="#2FD3A6" /><circle cx="416" cy="336" r="34" fill="#2FD3A6" /></svg>
);

export default function LandingView() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
      {/* открытие: не «герой-трио», а пульт и живой сеанс */}
      <section className="grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <p className="font-mono text-[13px] tracking-wide text-teal">// платформа удалённого доступа · v1.0</p>
          <h1 className="font-display mt-4 text-4xl font-black leading-[1.07] tracking-tight md:text-[52px]">
            Ваш компьютер —<br /><span className="text-amber">на расстоянии взгляда</span>
          </h1>
          <p className="mt-5 max-w-[54ch] leading-relaxed text-mut">
            МОСТ соединяет машины напрямую по WebRTC: оператор в браузере видит <b className="text-txt">живой экран</b>,
            управляет мышью и клавиатурой, передаёт файлы и пишет в чат. Сервер только знакомит пиров
            и ведёт журнал — трафик идёт end-to-end, без сторонних облаков.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn-amber" href="#dl">Скачать агент для Windows</a>
            <a className="btn btn-ghost" href="#how">Как это работает</a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-mut">
            {["ID из 9 цифр + одноразовый пароль", "Все мониторы, 5–60 FPS", "Ctrl+Alt+Del на хост", "Запись сеанса в webm"].map((t) => (
              <li key={t} className="flex items-center gap-2"><span className="font-bold text-teal">✓</span>{t}</li>
            ))}
          </ul>
        </div>

        <Reveal>
          <div className="overflow-hidden rounded-xl border border-line bg-[#0A0F1C] shadow-[0_30px_80px_rgba(0,0,0,.5),0_0_0_1px_rgba(240,166,60,.12)]">
            <div className="flex items-center gap-2 border-b border-line bg-[#101a2e] px-3.5 py-2.5 font-mono text-[11.5px] text-mut">
              <i className="h-2.5 w-2.5 rounded-full bg-line2" /><i className="h-2.5 w-2.5 rounded-full bg-line2" /><i className="h-2.5 w-2.5 rounded-full bg-line2" />
              <span className="ml-2">сеанс · агент 481 516 234</span>
              <b className="ml-auto animate-pulse text-alarm">● REC 00:42</b>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#12315e] via-[#0b1e3a] to-[#173b31]">
              <div className="absolute left-[7%] top-[9%] w-16 text-center text-[28px]">🖥<span className="block text-[10.5px] text-[#cfe3ff]">Этот ПК</span></div>
              <div className="absolute left-[7%] top-[31%] w-16 text-center text-[28px]">📁<span className="block text-[10.5px] text-[#cfe3ff]">Отчёты</span></div>
              <div className="absolute left-[7%] top-[53%] w-16 text-center text-[28px]">📊<span className="block text-[10.5px] text-[#cfe3ff]">Q3.xlsx</span></div>
              <div className="absolute left-[32%] top-[14%] w-[56%] overflow-hidden rounded-md bg-[#f4f6fb] text-[#1b2333] shadow-2xl">
                <div className="bg-[#e2e7f2] px-2.5 py-1 text-[10.5px] text-[#5a6478]">Блокнот — сводка</div>
                <pre className="px-3 py-2.5 font-mono text-[11.5px] leading-relaxed">Сводка за октябрь:{"\n"}— выручка 4,2 млн{"\n"}— заявок 1 284{"\n"}— конверсия 3,1%<span className="animate-pulse">▌</span></pre>
              </div>
              <div className="absolute left-[63%] top-[58%] text-white drop-shadow-[0_2px_3px_#000] transition-all duration-700" style={{ fontSize: 19 }}>➤</div>
              <div className="absolute inset-x-0 bottom-0 flex h-8 items-center gap-2.5 bg-[#090e1a]/95 px-2.5">
                <b className="text-[15px] text-amber">⊞</b>
                <span className="rounded bg-[#1d2a42] px-2 py-0.5 text-[10.5px] text-white">Блокнот</span>
                <span className="px-2 text-[10.5px] text-mut">Проводник</span>
                <span className="ml-auto font-mono text-[11px] text-[#cfe3ff]">14:07</span>
              </div>
            </div>
            <div className="flex items-center gap-4 border-t border-line px-3.5 py-2 font-mono text-[10.5px] text-mut">
              <i className="led on" />WebRTC · DTLS-SRTP <span>30 FPS</span><span>2,4 Мбит/с</span><span>RTT 12 мс</span>
            </div>
          </div>
          <p className="mt-2.5 text-center text-[11.5px] text-dim">Живой сеанс: курсор оператора печатает на удалённой машине</p>
        </Reveal>
      </section>

      {/* возможности — асимметричная сетка */}
      <section className="py-12">
        <Reveal><h2 className="font-display text-3xl font-bold">Что умеет МОСТ<span className="mt-3 block h-1 w-14 rounded bg-amber" /></h2></Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["Живой экран и полное управление", "Захват всех мониторов через desktopCapturer, инъекция мыши и клавиатуры напрямую в Windows (Win32 SendInput). Координаты нормируются под разрешение хоста — курсор попадает точно в цель.", true],
            ["Файлы в обе стороны", "Передача кусками по DataChannel с прогрессом и подтверждениями. Хост сохраняет в «Загрузки/МОСТ»."],
            ["Чат и запись сеанса", "Чат внутри сеанса; запись экрана в webm одной кнопкой — у оператора и на хосте."],
            ["Неконтролируемый доступ", "Постоянный пароль (только хэш), автозапуск с ОС, жизнь в трее. Для серверов и касс."],
            ["Журнал и админ-панель", "Каждый сеанс фиксируется с обеих сторон: кто, к кому, когда и сколько. Админ блокирует агентов и настраивает политики: подтверждение, лимиты, белый список IP.", true],
          ].map(([t, d, wide], i) => (
            <Reveal key={i} className={wide ? "md:col-span-2" : ""}>
              <article className="group h-full rounded-xl border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber">
                <h3 className="font-display text-[15.5px] font-bold">{t as string}</h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-mut">{d as string}</p>
                {i === 0 && (
                  <p className="mt-4 flex flex-wrap items-center gap-1.5 font-mono text-[11.5px] text-dim">
                    {["Ctrl", "Alt", "Del"].map((k) => <kbd key={k} className="rounded border border-line2 border-b-2 bg-ink2 px-2 py-0.5 text-txt">{k}</kbd>)}
                    <span className="ml-1">доставляется на хост · Win · Alt+Tab</span>
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* безопасность */}
      <section className="py-12">
        <Reveal><h2 className="font-display text-3xl font-bold">Безопасность — по умолчанию<span className="mt-3 block h-1 w-14 rounded bg-teal" /></h2></Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["01", "End-to-end трафик", "Видео, ввод и файлы — peer-to-peer по WebRTC/DTLS-SRTP. Сервер не видит содержимое."],
            ["02", "Явное согласие", "Доступ после «Принять» на хосте (таймаут 30 с) либо по включённому неконтролируемому паролю."],
            ["03", "Пароли — только хэши", "Одноразовый перегенерируется после сеанса, постоянный хранится как SHA-256 с солью."],
            ["04", "Свой сервер", "Сигнализация в вашем контуре: docker-compose + coturn. WSS — через nginx."],
            ["05", "Полный аудит", "Журнал сеансов и событий в SQLite; политики и блокировки — из админ-панели."],
            ["06", "Работает офлайн", "Свой брокер и TURN в LAN — ноль внешних соединений."],
          ].map(([n, t, d]) => (
            <Reveal key={n}>
              <article className="h-full rounded-xl border border-line bg-panel2/60 p-5 transition hover:border-teal">
                <span className="font-display text-[13px] font-bold text-teal">{n}</span>
                <h4 className="font-display mt-2 text-[14.5px] font-bold">{t}</h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-mut">{d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* как работает */}
      <section id="how" className="py-12">
        <Reveal><h2 className="font-display text-3xl font-bold">Три шага до сеанса<span className="mt-3 block h-1 w-14 rounded bg-amber" /></h2></Reveal>
        <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-stretch">
          {[
            ["1", "Установите агент на ПК-1", "EXE-инсталлятор или portable. Агент живёт в трее и показывает ID и одноразовый пароль."],
            ["2", "Откройте пульт на ПК-2", "Браузерный клиент: ввести ID и пароль. Никакой установки на машине оператора."],
            ["3", "Примите запрос — работайте", "На хосте всплывает «Принять/Отклонить». Дальше — экран, мышь, клавиатура, файлы, чат."],
          ].map(([n, t, d], i) => (
            <Reveal key={n} className="flex flex-1 items-center gap-3">
              <article className="h-full flex-1 rounded-xl border border-line bg-panel p-6">
                <span className="font-display text-2xl font-black text-amber">{n}</span>
                <h4 className="font-display mt-2 text-[14.5px] font-bold">{t}</h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-mut">{d}</p>
              </article>
              {i < 2 && <span className="hidden rotate-0 text-xl text-amber md:block">⟶</span>}
            </Reveal>
          ))}
        </div>
      </section>

      {/* тарифы — асимметрия, средний выделен */}
      <section className="py-12">
        <Reveal><h2 className="font-display text-3xl font-bold">Тарифы<span className="mt-3 block h-1 w-14 rounded bg-amber" /></h2></Reveal>
        <div className="mt-8 grid items-start gap-5 md:grid-cols-3">
          <Reveal><div className="rounded-2xl border border-line bg-panel p-7">
            <h4 className="font-display font-bold">Личный</h4>
            <p className="font-display mt-2 text-3xl font-black text-amber">0 ₽</p>
            <ul className="mt-4 space-y-2 text-[13.5px] text-mut">{["1 агент, 1 оператор", "Все функции сеанса", "Свой сервер (self-host)"].map((x) => <li key={x} className="border-b border-dashed border-line pb-2">{x}</li>)}</ul>
            <a href="#dl" className="btn btn-ghost mt-5 w-full">Скачать</a>
          </div></Reveal>
          <Reveal><div className="relative rounded-2xl border-2 border-amber bg-panel p-7 shadow-[0_18px_60px_rgba(240,166,60,.16)] md:-translate-y-4">
            <span className="absolute -top-3.5 left-6 rounded-full bg-amber px-3.5 py-1 text-[11px] font-extrabold text-[#1a1204]">выбор команд</span>
            <h4 className="font-display font-bold">Команда</h4>
            <p className="font-display mt-2 text-3xl font-black text-amber">990 ₽<span className="text-sm font-normal text-mut">/мес</span></p>
            <ul className="mt-4 space-y-2 text-[13.5px] text-mut">{["До 20 агентов", "Админ-панель и политики", "Журнал и запись сеансов", "Поддержка в течение дня"].map((x) => <li key={x} className="border-b border-dashed border-line pb-2">{x}</li>)}</ul>
            <a href="#dl" className="btn btn-amber mt-5 w-full">Начать</a>
          </div></Reveal>
          <Reveal><div className="rounded-2xl border border-line bg-panel p-7 md:mt-6">
            <h4 className="font-display font-bold">Предприятие</h4>
            <p className="font-display mt-2 text-3xl font-black text-amber">по запросу</p>
            <ul className="mt-4 space-y-2 text-[13.5px] text-mut">{["Агенты без ограничений", "SSO и белый список IP", "Развёртывание в контуре", "SLA 99,9 и аудит-экспорт"].map((x) => <li key={x} className="border-b border-dashed border-line pb-2">{x}</li>)}</ul>
            <a href="mailto:sales@most.example" className="btn btn-ghost mt-5 w-full">Обсудить</a>
          </div></Reveal>
        </div>
      </section>

      {/* скачать */}
      <section id="dl" className="py-12">
        <Reveal><h2 className="font-display text-3xl font-bold">Скачать агент<span className="mt-3 block h-1 w-14 rounded bg-teal" /></h2></Reveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
          <Reveal><div className="rounded-xl border border-line bg-panel p-6">
            <p className="font-display text-[15px] font-bold">МОСТ Агент 1.0.0 · Windows x64</p>
            {[["Инсталлятор (NSIS)", "МОСТ-Агент-1.0.0-setup.exe", setupExe], ["Portable — без установки", "МОСТ-Агент-1.0.0-portable.exe", portableExe]].map(([l, f, url]) => (
              <div key={f as string} className="mt-3 flex items-center gap-3 border-b border-line pb-3 text-[13px] text-mut">
                <span>{l as string}</span><code className="ml-auto font-mono text-[11.5px] text-amber">{f as string}</code>
                {url ? (
                  <a className="btn btn-teal !px-3 !py-1.5 !text-[11px]" href={url as string} download>Скачать</a>
                ) : (
                  <button className="btn btn-ghost !px-3 !py-1.5 !text-[11px]" onClick={() => alert("Артефакты ещё не собраны.\nСборка: cd apps/agent && npm run dist")}>Получить</button>
                )}
              </div>
            ))}
            <p className="mt-3 text-[12px] text-dim">Требования: Windows 10/11 x64, 120 МБ. Без dev-окружения на машине.</p>
          </div></Reveal>
          <Reveal><div className="rounded-xl border border-line bg-panel p-6">
            <p className="font-display text-[15px] font-bold">Сервер + TURN (docker)</p>
            <pre className="codebox mt-3 overflow-x-auto rounded-lg border border-line bg-[#0A0F1C] p-4 text-[12px] text-[#c8d6ee]">{`git clone most && cd most/deploy
docker compose up -d --build
# signal :8787 · turn :3478`}</pre>
            <p className="mt-3 text-[12px] text-dim">Пульт оператора — <code className="font-mono text-mut">http://ваш-хост:8787/</code>, админка — вход admin / most-2026.</p>
          </div></Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12">
        <Reveal><h2 className="font-display text-3xl font-bold">Вопросы и ответы<span className="mt-3 block h-1 w-14 rounded bg-amber" /></h2></Reveal>
        <div className="mt-8 max-w-3xl space-y-3">
          {[
            ["Это «демо в браузере» или настоящий доступ?", "Настоящий. Агент — нативное Electron-приложение: захватывает экран ОС и инъектирует ввод через Win32 SendInput. Браузер — только клиент оператора, видео идёт WebRTC peer-to-peer. Никаких виртуальных машин: подключается только реальный агент."],
            ["Нужен ли статический IP?", "Нет. STUN/TURN (coturn из комплекта) проходит NAT. В одной LAN всё работает вообще без TURN."],
            ["Как подключиться, когда за компьютером никого нет?", "Включите неконтролируемый доступ в агенте и задайте постоянный пароль — подключение пройдёт без «Принять»."],
            ["Можно ли полностью офлайн?", "Да: сервер и coturn из docker-compose в своей сети — внешних соединений не будет вовсе."],
          ].map(([q, a], i) => (
            <Reveal key={i}>
              <div className={"rounded-xl border p-5 transition " + (open === i ? "border-amber bg-panel" : "border-line bg-panel/60 hover:border-line2")}>
                <button className="flex w-full items-center justify-between text-left font-extrabold" onClick={() => setOpen(open === i ? null : i)}>
                  {q}<span className="font-display text-amber">{open === i ? "–" : "+"}</span>
                </button>
                {open === i && <p className="mt-3 text-[13.5px] leading-relaxed text-mut">{a}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <footer className="flex flex-wrap items-center gap-3 border-t border-line pt-6 text-[12.5px] text-dim">
        <Logo /><span className="font-display font-bold text-txt">МОСТ</span>
        <span>© 2026 · платформа удалённого доступа</span>
        <span className="ml-auto font-mono">WebRTC · Win32 SendInput · Node + SQLite</span>
      </footer>
    </div>
  );
}
