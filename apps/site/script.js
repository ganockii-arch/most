/* МОСТ · лендинг: «живой сеанс» в шапке, часы, счётчики, scroll-reveal. */
(function () {
  "use strict";
  var cur = document.getElementById("cur");
  var typed = document.getElementById("typed");
  var clock = document.getElementById("clock");
  var fpsEl = document.getElementById("fps");
  var kbpsEl = document.getElementById("kbps");

  /* курсор оператора «ходит» по удалённому рабочему столу и печатает в Блокноте */
  var text = "Сводка за октябрь:\n- выручка 4,2 млн\n- заявок 1 284\n- конверсия 3,1%\nГотово, отправляю в 1С…";
  var stops = [
    [22, 20], [46, 34], [60, 44], [72, 58], [55, 66], [40, 30], [66, 40], [78, 30], [30, 70], [52, 52]
  ];
  var i = 0, ch = 0;
  if (cur) {
    setInterval(function () {
      var p = stops[i++ % stops.length];
      cur.style.left = p[0] + "%";
      cur.style.top = p[1] + "%";
    }, 900);
  }
  if (typed) {
    setInterval(function () {
      if (ch <= text.length) { typed.textContent = text.slice(0, ch) + (ch < text.length ? "▌" : ""); ch++; }
      else { setTimeout(function () { ch = 0; }, 2600); }
    }, 120);
  }
  function tick() { if (clock) clock.textContent = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }); }
  tick(); setInterval(tick, 1000);

  /* «живые» показатели канала */
  setInterval(function () {
    if (fpsEl) fpsEl.textContent = (28 + Math.round(Math.random() * 4)) + " FPS";
    if (kbpsEl) kbpsEl.textContent = (2.1 + Math.random() * 0.9).toFixed(1).replace(".", ",") + " Мбит/с";
  }, 1600);

  /* scroll-reveal */
  var els = document.querySelectorAll(".sec, .hero-copy, .hero-demo");
  els.forEach(function (el) { el.classList.add("reveal"); });
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();
