/* framework.js builds the product's header, so it wires the theme switch only when the
   page carries a #site-header slot. The landing page has its own masthead; this adds the
   one behaviour that header expects and nothing else. */

(function () {
  function paint(button) {
    var dusk = document.documentElement.getAttribute("data-theme") === "dusk";
    button.innerHTML = window.korrekt.icon(dusk ? "sun" : "moon", 20);
    button.setAttribute("aria-label", dusk ? "Switch to light theme" : "Switch to dusk theme");
  }

  function wire() {
    var button = document.querySelector(".theme-switch");
    if (!button || !window.korrekt) return;
    paint(button);
    button.addEventListener("click", function () {
      var next =
        document.documentElement.getAttribute("data-theme") === "dusk" ? "light" : "dusk";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("korrekt-theme", next);
      } catch (e) {}
      paint(button);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();
