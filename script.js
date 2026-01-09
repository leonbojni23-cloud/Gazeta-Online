(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  // Date & time
  function setDateTime() {
    const d = new Date();
    const dateLine = $("#dateLine");
    const timeLine = $("#timeLine");
    const year = $("#year");

    if (dateLine) {
      dateLine.textContent = new Intl.DateTimeFormat("sq-AL", {
        weekday: "long", year: "numeric", month: "long", day: "2-digit"
      }).format(d);
    }
    if (timeLine) {
      timeLine.textContent = new Intl.DateTimeFormat("sq-AL", {
        hour: "2-digit", minute: "2-digit"
      }).format(d);
    }
    if (year) year.textContent = d.getFullYear();
  }

  // Theme
  function initTheme() {
    const btn = $("#themeBtn");
    if (!btn) return;

    const saved = localStorage.getItem("paperTheme");
    if (saved === "dark") document.body.classList.add("dark");

    btn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem("paperTheme", document.body.classList.contains("dark") ? "dark" : "light");
    });
  }

  // Print
  function initPrint() {
    const btn = $("#printBtn");
    if (!btn) return;
    btn.addEventListener("click", () => window.print());
  }

  // Weather demo
  function initWeatherDemo() {
    const w1 = $("#w1"), w2 = $("#w2"), w3 = $("#w3");
    const desc = $("#weatherDesc"), big = $("#weatherBig");
    if (!w1 || !w2 || !w3 || !desc || !big) return;

    w1.textContent = "14°C / 7°C";
    w2.textContent = "15°C / 8°C";
    w3.textContent = "13°C / 6°C";
    desc.textContent = "Vranësira të lehta, mundësi reshjesh në mbrëmje";
    big.textContent = "☁️";
  }

  // Reveal on scroll
  function initReveal() {
    const els = $$(".reveal");
    if (!els.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("reveal--in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach(el => io.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    setDateTime();
    setInterval(setDateTime, 60000);
    initTheme();
    initPrint();
    initWeatherDemo();
    initReveal();
  });
})();
