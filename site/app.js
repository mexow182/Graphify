/* Taco Carpa — interacciones del sitio */
(function () {
  "use strict";

  var TZ = "America/Monterrey";

  var DAYS = [
    "domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"
  ];

  /* Horario de referencia. Índice = día de la semana (0 = domingo).
     Minutos desde medianoche. */
  var SCHEDULE = [
    { open: 13 * 60, close: 23 * 60 }, // domingo
    { open: 12 * 60, close: 22 * 60 }, // lunes
    { open: 12 * 60, close: 22 * 60 }, // martes
    { open: 12 * 60, close: 22 * 60 }, // miércoles
    { open: 12 * 60, close: 22 * 60 }, // jueves
    { open: 12 * 60, close: 22 * 60 }, // viernes
    { open: 13 * 60, close: 23 * 60 }  // sábado
  ];

  /* ── Utilidades ─────────────────────────────────────────── */

  function localNow() {
    // Hora de Saltillo, sin importar el reloj del visitante.
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: TZ,
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(new Date());

      var get = function (type) {
        for (var i = 0; i < parts.length; i++) {
          if (parts[i].type === type) return parts[i].value;
        }
        return null;
      };

      var wdMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var hour = parseInt(get("hour"), 10) % 24;

      return {
        day: wdMap[get("weekday")],
        minutes: hour * 60 + parseInt(get("minute"), 10)
      };
    } catch (err) {
      var d = new Date();
      return { day: d.getDay(), minutes: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function fmt(mins) {
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    var suffix = h >= 12 ? "pm" : "am";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (m ? ":" + String(m).padStart(2, "0") : "") + " " + suffix;
  }

  /* ── Estado abierto / cerrado ───────────────────────────── */

  function renderStatus() {
    var pill = document.getElementById("statusPill");
    var text = document.getElementById("statusText");
    var detail = document.getElementById("statusDetail");
    if (!pill || !text || !detail) return;

    var now = localNow();
    var today = SCHEDULE[now.day];
    var isOpen = now.minutes >= today.open && now.minutes < today.close;

    pill.classList.toggle("is-open", isOpen);
    pill.classList.toggle("is-closed", !isOpen);

    if (isOpen) {
      var left = today.close - now.minutes;
      text.textContent = "Abierto ahora";
      detail.textContent = left <= 60
        ? "Últimos pedidos: cerramos en " + left + " min"
        : "Cerramos a las " + fmt(today.close);
      return;
    }

    text.textContent = "Cerrado";

    // Siguiente apertura: hoy más tarde, o el próximo día con horario.
    if (now.minutes < today.open) {
      detail.textContent = "Abrimos hoy a las " + fmt(today.open);
      return;
    }
    for (var i = 1; i <= 7; i++) {
      var idx = (now.day + i) % 7;
      if (SCHEDULE[idx]) {
        detail.textContent = "Abrimos el " + DAYS[idx] + " a las " + fmt(SCHEDULE[idx].open);
        return;
      }
    }
  }

  /* ── Lista de horarios ──────────────────────────────────── */

  function renderHours() {
    var list = document.getElementById("hoursList");
    if (!list) return;

    var todayIdx = localNow().day;
    // Semana que empieza en lunes, como se lee en México.
    var order = [1, 2, 3, 4, 5, 6, 0];

    list.innerHTML = order.map(function (idx) {
      var slot = SCHEDULE[idx];
      var label = DAYS[idx];
      var time = slot ? fmt(slot.open) + " – " + fmt(slot.close) : "Cerrado";
      var isToday = idx === todayIdx;
      return (
        '<li class="' + (isToday ? "is-today" : "") + '">' +
          '<span class="day">' + label + (isToday ? " · hoy" : "") + "</span>" +
          '<span class="time">' + time + "</span>" +
        "</li>"
      );
    }).join("");
  }

  /* ── Navegación ─────────────────────────────────────────── */

  function initNav() {
    var nav = document.getElementById("nav");
    var toggle = document.getElementById("navToggle");
    var drawer = document.getElementById("navDrawer");

    if (toggle && drawer) {
      var setOpen = function (open) {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
        drawer.hidden = !open;
      };

      toggle.addEventListener("click", function () {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
      });

      drawer.addEventListener("click", function (e) {
        if (e.target.tagName === "A") setOpen(false);
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          setOpen(false);
          toggle.focus();
        }
      });
    }

    if (nav) {
      var onScroll = function () {
        nav.classList.toggle("is-stuck", window.scrollY > 8);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  /* ── Sección activa en el nav ───────────────────────────── */

  function initScrollSpy() {
    var links = Array.prototype.slice.call(
      document.querySelectorAll('.nav__links a[href^="#"]')
    );
    if (!links.length || !("IntersectionObserver" in window)) return;

    var sections = links
      .map(function (a) { return document.querySelector(a.getAttribute("href")); })
      .filter(Boolean);

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ── Aparición al hacer scroll ──────────────────────────── */

  function initReveal() {
    var targets = document.querySelectorAll(
      ".section__head, .card, .info__row, .quote, .about__copy, .stat, .cta__inner"
    );
    if (!("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i % 8, 5) * 55 + "ms";
      observer.observe(el);
    });
  }

  /* ── Arranque ───────────────────────────────────────────── */

  function init() {
    renderStatus();
    renderHours();
    initNav();
    initScrollSpy();
    initReveal();

    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    // Mantener el estado fresco si la pestaña queda abierta.
    setInterval(renderStatus, 60000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) { renderStatus(); renderHours(); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
