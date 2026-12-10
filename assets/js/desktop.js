/* Desktop: on wide screens the profile is a window that can be minimised, maximised
   and closed, next to a dock. Nothing here is needed to read the page: without this
   script, or below 1200px, the profile is simply shown. Closing is never remembered. */
(function () {
  "use strict";
  var root = document.documentElement;
  var term = document.getElementById("term");
  var dock = document.getElementById("dock");
  if (!term || !dock || !window.matchMedia) return;

  var wide = window.matchMedia("(min-width: 1200px)");
  var dockProfile = document.getElementById("dockProfile");
  var savedY = 0;

  function $(id) { return document.getElementById(id); }
  function on(id, fn) { var n = $(id); if (n) n.addEventListener("click", fn); }
  function isClosed() { return root.classList.contains("desk-closed"); }
  // app.js redraws its measured parts (diagrams, active workspace) on resize.
  function refresh() { window.dispatchEvent(new Event("resize")); }

  function openProfile() {
    if (!isClosed()) return;
    root.classList.remove("desk-closed");
    dockProfile.classList.add("is-running");
    window.scrollTo(0, savedY);
    refresh();
  }
  function hideProfile(keepRunning) {
    if (!wide.matches || isClosed()) return;
    savedY = window.scrollY;
    root.classList.add("desk-closed");
    dockProfile.classList.toggle("is-running", !!keepRunning);
    window.scrollTo(0, 0);
    refresh();
    var reopen = $("deskReopen");
    if (reopen) reopen.focus({ preventScroll: true });
  }
  window.deskOpenProfile = openProfile;

  on("termMin", function () { hideProfile(true); });
  on("termClose", function () { hideProfile(false); });
  on("termMax", function () {
    var max = root.classList.toggle("desk-max");
    this.setAttribute("aria-pressed", max ? "true" : "false");
    refresh();
  });
  on("deskReopen", function () { openProfile(); dockProfile.focus({ preventScroll: true }); });
  on("dockProfile", function () { if (isClosed()) openProfile(); else hideProfile(true); });
  // The dock offers the CV of the current language: the hero button already knows which.
  on("dockCv", function () { var cv = $("heroCvBtn"); if (cv && cv.href) this.href = cv.href; });
  on("dockWallpaper", function () {
    var second = root.classList.toggle("wp-2");
    try { localStorage.setItem("wallpaper", second ? "2" : "1"); } catch (e) { /* private mode */ }
  });
  try { if (localStorage.getItem("wallpaper") === "2") root.classList.add("wp-2"); } catch (e) { /* private mode */ }

  // Leaving the wide layout shows the profile anyway (CSS); drop the state with it.
  var onWide = function () { if (!wide.matches) openProfile(); };
  if (wide.addEventListener) wide.addEventListener("change", onWide); else if (wide.addListener) wide.addListener(onWide);

  /* Edges of the profile window: dragging either side changes its width around its
     centre; a double click goes back to the default. The window stays in the page
     flow, so it has no height to drag. */
  var edgeL = $("termEdgeL"), edgeR = $("termEdgeR");
  function placeEdges() {
    if (!edgeL || !edgeR || !term.offsetParent) return;
    var r = term.getBoundingClientRect();
    edgeL.style.left = r.left + "px";
    edgeR.style.left = r.right + "px";
  }
  function bindEdge(edge) {
    if (!edge) return;
    var active = false;
    edge.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      active = true; edge.setPointerCapture(e.pointerId); edge.classList.add("is-dragging"); e.preventDefault();
    });
    edge.addEventListener("pointermove", function (e) {
      if (!active) return;
      var centre = 64 + (document.documentElement.clientWidth - 64) / 2;
      var width = Math.max(900, Math.round(Math.abs(e.clientX - centre) * 2));
      root.style.setProperty("--term-w", width + "px");
      placeEdges();
    });
    var end = function () { if (!active) return; active = false; edge.classList.remove("is-dragging"); refresh(); };
    edge.addEventListener("pointerup", end);
    edge.addEventListener("pointercancel", end);
    edge.addEventListener("dblclick", function () { root.style.removeProperty("--term-w"); refresh(); });
  }
  bindEdge(edgeL); bindEdge(edgeR);
  window.addEventListener("resize", placeEdges);

  /* Idle screen clock: Paris time, date in the page language. */
  function tick() {
    var lang = root.lang || "en";
    try {
      var now = new Date();
      $("deskClock").textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" }).format(now);
      $("deskDate").textContent = "Paris · " + new Intl.DateTimeFormat(lang, { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Paris" }).format(now);
    } catch (e) { /* no Intl time zones: leave the clock empty */ }
  }
  tick();
  window.setInterval(tick, 30000);
  if (window.MutationObserver) new MutationObserver(tick).observe(root, { attributes: true, attributeFilter: ["lang"] });

  root.classList.add("desk-on");
  refresh();
})();
