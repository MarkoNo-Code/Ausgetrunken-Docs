/* =============================================================================
   docs.js — behaviour for the Ausgetrunken documentation pages

   Three small concerns. Everything else on these pages is plain HTML on purpose:
   a privacy policy has to render for a store reviewer, a crawler and a reader
   with JavaScript switched off, so nothing here is load-bearing.

     1. Theme   — light / dark / auto, remembered per visitor
     2. Gallery — previous / next buttons for the app gallery on the start page
     3. Misc    — footer year

   The theme is applied a second time, earlier, by a small inline script in each
   page's <head>; that one exists purely to avoid a flash of the wrong theme
   before this file runs. Both use the same storage key as markono.dev so the
   two sites behave identically, though they cannot share the value itself —
   different origins, separate storage.
   ============================================================================= */

(function () {
  "use strict";

  var THEME_KEY = "markono.theme";
  var ORDER = ["auto", "light", "dark"];

  /* localStorage throws in some privacy modes — never let that break the page. */
  function readStore(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeStore(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  /* ============================================================ 1. THEME ==== */

  var root = document.documentElement;

  function currentTheme() {
    var stored = readStore(THEME_KEY);
    return ORDER.indexOf(stored) !== -1 ? stored : "auto";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
  }

  function labelFor(theme) {
    var labels = root.getAttribute("lang") === "de"
      ? { auto: "Farbschema: automatisch", light: "Farbschema: hell", dark: "Farbschema: dunkel" }
      : { auto: "Colour theme: automatic", light: "Colour theme: light", dark: "Colour theme: dark" };
    return labels[theme];
  }

  applyTheme(currentTheme());

  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    var sync = function () {
      var label = labelFor(currentTheme());
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
    };

    sync();

    toggle.addEventListener("click", function () {
      var next = ORDER[(ORDER.indexOf(currentTheme()) + 1) % ORDER.length];
      writeStore(THEME_KEY, next);
      applyTheme(next);
      sync();
    });
  }

  /* ========================================================== 2. GALLERY ==== */

  /* The row scrolls by touch, trackpad and keyboard on its own. A mouse wheel
     does not scroll sideways, so the buttons move it two images at a time. */
  var track = document.getElementById("gallery");
  var galleryNav = document.querySelector(".gallery__nav");
  if (track && galleryNav) {
    var reduceMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    galleryNav.hidden = false;
    galleryNav.addEventListener("click", function (event) {
      var button = event.target.closest("[data-gallery-step]");
      if (!button) return;
      var item = track.querySelector(".gallery__item");
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var width = item ? item.getBoundingClientRect().width + gap : 300;
      track.scrollBy({
        left: Number(button.getAttribute("data-gallery-step")) * width * 2,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    });
  }

  /* ============================================================= 3. MISC ==== */

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
