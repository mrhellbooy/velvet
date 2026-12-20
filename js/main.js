/* ==========================================================
   Velvet 2.0 — main.js
   Theme switching · mobile nav · scroll reveals · nav state
   ========================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var storageKey = "velvet-theme";

  /* ---------- Theme ---------- */
  var toggle = document.getElementById("themeToggle");
  var themeLabel = document.getElementById("themeLabel");
  var heroChip = document.getElementById("heroChipTheme");
  var footerTheme = document.getElementById("footerTheme");

  var meta = {
    noir:   { name: "Noir",   chip: "Noir · #0C0A10", metaColor: "#0c0a10" },
    ivoire: { name: "Ivoire", chip: "Ivoire · #F7F4EE", metaColor: "#f7f4ee" }
  };

  function currentTheme() {
    return root.getAttribute("data-theme") === "ivoire" ? "ivoire" : "noir";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    var info = meta[theme];

    if (themeLabel) themeLabel.textContent = info.name;
    if (heroChip) heroChip.textContent = info.chip;
    if (footerTheme) footerTheme.textContent = "Current theme: " + info.name;
    if (toggle) toggle.setAttribute("aria-pressed", theme === "ivoire" ? "true" : "false");

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", info.metaColor);

    if (persist) {
      try { localStorage.setItem(storageKey, theme); } catch (e) { /* private mode */ }
    }
  }

  function cycleTheme() {
    applyTheme(currentTheme() === "noir" ? "ivoire" : "noir", true);
  }

  // Sync UI with the theme applied by the inline head script
  applyTheme(currentTheme(), false);

  if (toggle) toggle.addEventListener("click", cycleTheme);
  var heroSwitch = document.getElementById("heroThemeSwitch");
  if (heroSwitch) heroSwitch.addEventListener("click", cycleTheme);

  /* ---------- Mobile nav ---------- */
  var burger = document.getElementById("navBurger");
  var links = document.getElementById("navLinks");

  function closeMenu() {
    if (!links || !burger) return;
    links.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  }

  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Nav background on scroll ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
