/* Desktop: the profile is a window that can be minimised, maximised and closed, next
   to a dock. On wide screens the dock is a column of icons and the other windows
   float; below 1200px the dock is a bar at the bottom and they open as sheets. Nothing
   here is needed to read the page: without this script, or in print, the profile is
   simply shown. Closing is never remembered. */
(function () {
  "use strict";
  var root = document.documentElement;
  var term = document.getElementById("term");
  var dock = document.getElementById("dock");
  if (!term || !dock || !window.matchMedia) return;

  var wide = window.matchMedia("(min-width: 1200px)");
  // Phones show the other windows as full-screen sheets; everything else floats them.
  var phone = window.matchMedia("(max-width: 759.98px), (max-height: 520px) and (pointer: coarse)");
  var dockProfile = document.getElementById("dockProfile");
  var savedY = 0;
  var sheets = [];

  var wins = [];
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var local = null, session = null;
  try { local = window.localStorage; session = window.sessionStorage; } catch (e) { /* storage is off: nothing is remembered */ }

  function $(id) { return document.getElementById(id); }
  // What is remembered stays in this browser: read and written as JSON, never trusted blindly.
  function load(store, key, empty) { try { var v = JSON.parse(store.getItem(key)); return v && typeof v === "object" && Array.isArray(v) === Array.isArray(empty) ? v : empty; } catch (e) { return empty; } }
  function save(store, key, value) { try { store.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ } }
  function ui(key) { var S = window.SITE, l = root.lang; return (S && S.ui && ((S.ui[l] && S.ui[l][key]) || (S.ui.en && S.ui.en[key]))) || key; }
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
    if (isClosed()) return;
    savedY = window.scrollY;
    root.classList.add("desk-closed");
    dockProfile.classList.toggle("is-running", !!keepRunning);
    window.scrollTo(0, 0);
    refresh();
    var reopen = $("deskReopen");
    if (reopen) reopen.focus({ preventScroll: true });
  }
  // On a narrow screen an open sheet covers the profile: put it away first.
  function closeSheets() {
    var any = false;
    sheets.forEach(function (s) { if (s.isOpen()) { any = true; s.close(true); } });
    return any;
  }
  window.deskOpenProfile = function () { if (phone.matches) closeSheets(); openProfile(); };

  on("termMin", function () { hideProfile(true); });
  on("termClose", function () { hideProfile(false); });
  on("termMax", function () {
    var max = root.classList.toggle("desk-max");
    this.setAttribute("aria-pressed", max ? "true" : "false");
    refresh();
  });
  // The top bar goes away and comes back like a taskbar (not on phones: it holds the menu).
  function setBar(hidden) {
    hidden = !!hidden && !phone.matches;
    var links = $("navLinks"), burger = $("navBurger");
    if (hidden && links && links.classList.contains("is-open") && burger) burger.click(); // the open menu would outlive its bar
    root.classList.toggle("bar-hidden", hidden); root.classList.remove("bar-peek");
    try { localStorage.setItem("barHidden", hidden ? "1" : "0"); } catch (e) { /* private mode */ }
    refresh();
  }
  // The bar's own button puts it away; while the bar is only looking in, it pins it back.
  on("barHide", function () { if (root.classList.contains("bar-hidden")) { setBar(false); return; } setBar(true); var s = $("barShow"); if (s) s.focus({ preventScroll: true }); });
  var navbar = $("navbar");
  document.addEventListener("mousemove", function (e) {
    if (!root.classList.contains("bar-hidden")) return;
    if (e.clientY <= 3) { if (!root.classList.contains("bar-peek")) root.classList.add("bar-peek"); }
    else if (e.clientY > 76 && root.classList.contains("bar-peek") && !(navbar && navbar.querySelector(":focus-visible"))) root.classList.remove("bar-peek");
  });
  on("barShow", function () { setBar(false); var h = $("barHide"); if (h) h.focus({ preventScroll: true }); });
  try { if (localStorage.getItem("barHidden") === "1" && !phone.matches) root.classList.add("bar-hidden"); } catch (e) { /* private mode */ }
  function barH() { return root.classList.contains("bar-hidden") ? 0 : 56; }
  on("termHint", function () { var shell = $("dockShell"); if (shell && !shell.classList.contains("is-running")) shell.click(); });
  on("deskReopen", function () { openProfile(); dockProfile.focus({ preventScroll: true }); });
  on("dockProfile", function () {
    if (phone.matches && closeSheets()) { openProfile(); return; }
    if (isClosed()) openProfile(); else hideProfile(true);
  });
  // The dock offers the CV of the current language: the hero button already knows which.
  on("dockCv", function () { var cv = $("heroCvBtn"); if (cv && cv.href) this.href = cv.href; });
  // Wallpapers: the button goes round them; the choice is remembered.
  var WALLPAPERS = 3, FIRST = 3, globeAsked = false, wallpaper = FIRST; // the circuit board comes first
  function setWallpaper(n) {
    wallpaper = n >= 1 && n <= WALLPAPERS ? n : FIRST;
    for (var k = 1; k <= WALLPAPERS; k++) root.classList.toggle("wp-" + k, k === wallpaper);
    // The sky is the one wallpaper with something to turn: its script comes only when asked for.
    if (wallpaper === 2 && !globeAsked) { globeAsked = true; var s = document.createElement("script"); s.src = "assets/js/globe.js?v=1"; s.async = true; document.head.appendChild(s); }
  }
  function chooseWallpaper(n) {
    setWallpaper(n);
    try { localStorage.setItem("wallpaper", String(wallpaper)); } catch (e) { /* private mode */ }
  }
  on("dockWallpaper", function () { chooseWallpaper(wallpaper % WALLPAPERS + 1); });
  try { setWallpaper(+localStorage.getItem("wallpaper") || FIRST); } catch (e) { setWallpaper(FIRST); }

  // Maximised belongs to one layout: drop it when the layout changes.
  var onWide = function () {
    root.classList.remove("desk-max");
    var barOff = false; try { barOff = localStorage.getItem("barHidden") === "1"; } catch (e) { /* private mode */ }
    root.classList.toggle("bar-hidden", barOff && !phone.matches); root.classList.remove("bar-peek");
    Array.prototype.forEach.call(document.querySelectorAll(".win.is-max .win-max"), function (b) { b.click(); });
    refresh();
  };
  [wide, phone].forEach(function (mq) { if (mq.addEventListener) mq.addEventListener("change", onWide); else if (mq.addListener) mq.addListener(onWide); });

  /* Edges of the profile window: dragging either side changes its width around its
     centre; a double click goes back to the default. The window stays in the page
     flow, so it has no height to drag. */
  var edgeL = $("termEdgeL"), edgeR = $("termEdgeR"), corners = [];
  // The profile window is resized from its four corners, like the small windows.
  if (edgeL && edgeR) ["tl", "tr", "bl", "br"].forEach(function (d) {
    var c = document.createElement("span");
    c.className = "term-edge term-corner term-corner-" + d; c.setAttribute("aria-hidden", "true");
    edgeR.parentNode.appendChild(c); corners.push({ node: c, left: d.charAt(1) === "l", top: d.charAt(0) === "t" });
  });
  function placeEdges() {
    if (!edgeL || !edgeR || !term.offsetParent) return;
    var r = term.getBoundingClientRect();
    edgeL.style.left = r.left + "px";
    edgeR.style.left = r.right + "px";
    corners.forEach(function (c) {
      c.node.style.left = (c.left ? r.left : r.right) + "px";
      if (c.top) c.node.style.top = Math.max(barH(), r.top) + "px";
    });
  }
  function bindEdge(edge) {
    if (!edge) return;
    var active = false, centre = 0;
    edge.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      var r = term.getBoundingClientRect(); centre = r.left + r.width / 2;
      active = true; edge.setPointerCapture(e.pointerId); edge.classList.add("is-dragging"); e.preventDefault();
    });
    edge.addEventListener("pointermove", function (e) {
      if (!active) return;
      var width = Math.max(900, Math.round(Math.abs(e.clientX - centre) * 2));
      root.style.setProperty("--term-w", width + "px");
      setTermX(termX());
    });
    var end = function () { if (!active) return; active = false; edge.classList.remove("is-dragging"); refresh(); };
    edge.addEventListener("pointerup", end);
    edge.addEventListener("pointercancel", end);
    edge.addEventListener("dblclick", function () { root.style.removeProperty("--term-w"); root.style.removeProperty("--term-x"); refresh(); });
  }
  /* The profile window moves sideways by its title bar (it is the page itself, so it has
     no height to move in); dropped at the top edge it is maximised, like the others. */
  function termX() { return parseFloat(root.style.getPropertyValue("--term-x")) || 0; }
  function setTermX(x) {
    var r = term.getBoundingClientRect(), base = r.left - termX();
    var min = 112 - base, max = Math.max(min, window.innerWidth - 8 - r.width - base);
    root.style.setProperty("--term-x", Math.round(Math.max(min, Math.min(max, x))) + "px");
    placeEdges();
  }
  var termBar = term.querySelector(".term-bar"), tdrag = null;
  if (termBar) {
    termBar.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || !wide.matches || root.classList.contains("desk-max") || (e.target.closest && e.target.closest("button"))) return;
      tdrag = { x: e.clientX, y: e.clientY, start: termX(), moved: false };
      termBar.setPointerCapture(e.pointerId); termBar.classList.add("is-dragging"); e.preventDefault();
    });
    termBar.addEventListener("pointermove", function (e) {
      if (!tdrag) return;
      if (Math.abs(e.clientX - tdrag.x) > 3) tdrag.moved = true;
      setTermX(tdrag.start + e.clientX - tdrag.x);
      // The bar sticks under the top edge once the page is scrolled: only a drag that came from below counts.
      showSnap(tdrag.moved && tdrag.y > barH() + 6 && e.clientY <= barH() + 6 ? "top" : null);
    });
    var tdrop = function (e) {
      if (!tdrag) return;
      var top = e.type === "pointerup" && tdrag.moved && tdrag.y > barH() + 6 && e.clientY <= barH() + 6;
      tdrag = null; termBar.classList.remove("is-dragging"); showSnap(null); refresh();
      if (top) { var mx = $("termMax"); if (mx) mx.click(); }
    };
    termBar.addEventListener("pointerup", tdrop);
    termBar.addEventListener("pointercancel", tdrop);
    termBar.addEventListener("dblclick", function (e) { var mx = $("termMax"); if (mx && wide.matches && !(e.target.closest && e.target.closest("button"))) mx.click(); });
  }
  /* Snapping: a window dropped at the top edge fills the desktop, at a side edge it
     takes that half. A faint frame shows where it will land. */
  var snapHint = document.createElement("div");
  snapHint.className = "snap-hint"; snapHint.setAttribute("aria-hidden", "true"); document.body.appendChild(snapHint);
  function deskArea() { var l = wide.matches ? 104 : 0, t = barH(); return { l: l, t: t, w: window.innerWidth - l, h: window.innerHeight - t - (wide.matches ? 0 : 76) }; }
  function snapRect(z) { var a = deskArea(); return z === "top" ? a : { l: z === "left" ? a.l : a.l + a.w / 2, t: a.t, w: a.w / 2, h: a.h }; }
  function snapZone(e) {
    if (e.type === "pointercancel") return null;
    var a = deskArea();
    return e.clientY <= a.t + 6 ? "top" : e.clientX <= a.l + 10 ? "left" : e.clientX >= window.innerWidth - 10 ? "right" : null;
  }
  function showSnap(z) {
    if (!z) { snapHint.classList.remove("is-on"); return; }
    var r = snapRect(z);
    snapHint.style.left = (r.l + 6) + "px"; snapHint.style.top = (r.t + 6) + "px"; snapHint.style.width = (r.w - 12) + "px"; snapHint.style.height = (r.h - 12) + "px";
    snapHint.classList.add("is-on");
  }
  corners.forEach(function (c) { bindEdge(c.node); });
  window.addEventListener("resize", function () { if (termX() && wide.matches && term.offsetParent && !root.classList.contains("desk-max")) setTermX(termX()); else placeEdges(); });
  window.addEventListener("scroll", placeEdges, { passive: true });
  placeEdges();

  /* Small windows (the games): opened from a desktop icon, dragged by the title bar,
     resized by the edges and corners, closed by the button or Escape. */
  window.deskWindow = function (win, btn, onOpen, passing) {
    var bar = win.querySelector(".win-bar"), placed = false, drag = null;
    // Where a window was left and how big is remembered; which ones are open, only until the tab is closed.
    function remember() {
      if (before) return; // a half of the screen is not its own size
      if (passing || phone.matches || win.hidden || win.classList.contains("is-max")) return;
      var all = load(local, "deskWins", {});
      all[win.id] = { l: win.offsetLeft, t: win.offsetTop, w: win.style.width ? win.offsetWidth : 0, h: win.classList.contains("has-h") ? win.offsetHeight : 0 };
      save(local, "deskWins", all);
    }
    function noteOpen(isOpen) {
      if (passing) return;
      var list = load(session, "deskOpen", []).filter(function (id) { return id !== win.id; });
      if (isOpen) list.push(win.id);
      save(session, "deskOpen", list);
    }
    function recall() {
      var g = passing || phone.matches ? null : load(local, "deskWins", {})[win.id];
      if (!g || !isFinite(g.l) || !isFinite(g.t)) return false;
      // Sizes come back no bigger than the screen they come back to.
      if (g.w >= 240) win.style.width = Math.min(g.w, window.innerWidth - (wide.matches ? 120 : 16)) + "px";
      if (g.h >= 200) {
        var h = Math.min(g.h, window.innerHeight - barH() - (wide.matches ? 16 : 88));
        win.style.height = h + "px"; win.style.setProperty("--win-h", h + "px"); win.classList.add("has-h");
      }
      place(+g.l, +g.t); fit();
      return true;
    }
    var body = win.querySelector(".win-body"), board = win.querySelector(".game-grid, .bs-board"), fitQueued = false;
    /* A window with a height of its own (resized or maximised) lays its content out to
       fit: the board takes the room the texts leave, goes beside them when the window
       is wide and short, and the secondary texts step aside when it is small. */
    function fit() {
      fitQueued = false;
      if (!board) return;
      board.style.width = ""; win.classList.remove("is-side", "is-tiny");
      if (win.hidden || phone.matches || !(win.classList.contains("has-h") || win.classList.contains("is-max"))) return;
      var cs = getComputedStyle(body);
      var bw = body.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var bh = body.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      var ratio = board.tagName === "CANVAS" && board.height ? board.width / board.height : 1;
      win.classList.toggle("is-tiny", bh < 330 || bw < 260);
      board.style.width = "0px";
      var top = Infinity, bottom = -Infinity;
      Array.prototype.forEach.call(body.children, function (k) { var r = k.getBoundingClientRect(); if (!r.height && !r.width) return; top = Math.min(top, r.top); bottom = Math.max(bottom, r.bottom); });
      var other = bottom - top - board.getBoundingClientRect().height;
      var size = Math.min(bw, (bh - other) * ratio), beside = Math.min(bw - 150, bh * ratio);
      if (beside > size * 1.2) { win.classList.add("is-side"); win.classList.toggle("is-tiny", bh < 230); size = beside; }
      board.style.width = Math.max(72, Math.floor(size)) + "px";
    }
    function queueFit() { if (fitQueued) return; fitQueued = true; (window.requestAnimationFrame || setTimeout)(fit); }
    if (board && window.ResizeObserver) new ResizeObserver(queueFit).observe(win);
    function place(x, y) {
      if (phone.matches || win.hidden || win.classList.contains("is-max")) return; // a sheet or a full screen: CSS places it
      // Keep clear of the dock: a column on the left when wide, a bar at the bottom otherwise.
      x = Math.min(window.innerWidth - win.offsetWidth - 8, Math.max(wide.matches ? 112 : 8, x));
      y = Math.max(barH() + 8, Math.min(window.innerHeight - win.offsetHeight - (wide.matches ? 8 : 80), y));
      win.style.left = x + "px"; win.style.top = y + "px";
    }
    function front() {
      // A maximised window covers the dock (96); the one in front must still come over it.
      var over = !!document.querySelector(".win.is-max:not([hidden])");
      Array.prototype.forEach.call(document.querySelectorAll(".win"), function (w) { w.style.zIndex = w === win ? (over ? 98 : 71) : (w.classList.contains("is-max") ? 96 : 70); });
    }
    function open() {
      if (leaving) { window.clearTimeout(leaving); leaving = 0; win.classList.remove("is-leaving"); }
      if (win.hidden) {
        // Each new window opens a step down and to the left of the ones already open,
        // so their title bars and close buttons stay in view.
        var others = document.querySelectorAll(".win:not([hidden])").length;
        win.hidden = false;
        btn.classList.add("is-running");
        if (!placed) { placed = true; if (!recall()) place(window.innerWidth - win.offsetWidth - (wide.matches ? 56 : 24) - others * 56, (wide.matches ? 104 : 76) + others * 52); }
        else place(win.offsetLeft, win.offsetTop);
        noteOpen(true);
      }
      front();
      if (onOpen) onOpen();
    }
    function close(quiet) {
      if (leaving) { window.clearTimeout(leaving); leaving = 0; win.classList.remove("is-leaving"); }
      btn.classList.remove("is-running"); // closed for good, minimised or not
      if (win.hidden) return;
      win.hidden = true;
      noteOpen(false);
      btn.classList.remove("is-running");
      if (quiet !== true) btn.focus({ preventScroll: true });
    }
    /* Minimised: out of the way but still running. Its icon keeps the mark and brings it
       back as it was; a window without an icon comes back from wherever it is opened. */
    var leaving = 0;
    function minimise() {
      if (win.hidden || leaving) return;
      var done = function () { leaving = 0; win.classList.remove("is-leaving"); win.hidden = true; noteOpen(false); btn.focus({ preventScroll: true }); };
      if (calm) { done(); return; }
      win.classList.add("is-leaving"); leaving = window.setTimeout(done, 150);
    }
    function isFront() {
      return !Array.prototype.some.call(document.querySelectorAll(".win:not([hidden])"), function (w) { return w !== win && +w.style.zIndex > +win.style.zIndex; });
    }
    sheets.push({ isOpen: function () { return !win.hidden; }, close: close });
    // Sheets cover each other: the icon of one that is underneath brings it back up.
    btn.addEventListener("click", function () {
      if (win.hidden) open(); else if (phone.matches && !isFront()) { front(); if (onOpen) onOpen(); } else close();
    });
    win.querySelector(".win-close").addEventListener("click", function () { close(); });
    var minBtn = win.querySelector(".win-min");
    if (minBtn) minBtn.addEventListener("click", minimise);
    // Big or small: the maximise button fills the desktop area and gives it back.
    var maxBtn = win.querySelector(".win-max");
    if (maxBtn) maxBtn.addEventListener("click", function () {
      var max = win.classList.toggle("is-max");
      maxBtn.setAttribute("aria-pressed", max ? "true" : "false");
      front();
      fit();
      if (!max) place(win.offsetLeft, win.offsetTop);
      if (onOpen) onOpen();
    });
    bar.addEventListener("dblclick", function (e) { if (maxBtn && !phone.matches && !(e.target.closest && e.target.closest("button"))) maxBtn.click(); });
    win.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); close(); } });
    win.addEventListener("pointerdown", front);
    window.addEventListener("resize", function () { if (!win.hidden && win.offsetWidth) { place(win.offsetLeft, win.offsetTop); queueFit(); } });

    bar.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || phone.matches || (e.target.closest && e.target.closest("button"))) return;
      // A maximised window is pulled out of it by dragging its bar, like a real one.
      drag = win.classList.contains("is-max") ? { max: true, x: e.clientX, y: e.clientY } : { x: e.clientX, y: e.clientY, dx: e.clientX - win.offsetLeft, dy: e.clientY - win.offsetTop };
      bar.setPointerCapture(e.pointerId);
      bar.classList.add("is-dragging");
    });
    bar.addEventListener("pointermove", function (e) {
      if (!drag) return;
      if (drag.max) {
        if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 8) return;
        var ratio = e.clientX / window.innerWidth;
        maxBtn.click();
        drag = { dx: Math.round(win.offsetWidth * ratio), dy: 18 };
      }
      if (before && !drag.moved) { // leaving a half: back to the size it had
        if (drag.x !== undefined && Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 8) return; // a click is not a drag
        var part = Math.max(0, Math.min(1, (e.clientX - win.offsetLeft) / win.offsetWidth));
        unsnap();
        drag.dx = Math.round(win.offsetWidth * part);
      }
      drag.moved = true;
      place(e.clientX - drag.dx, e.clientY - drag.dy);
      showSnap(snapZone(e));
    });
    var before = null;
    function unsnap() {
      if (!before) return false;
      win.style.width = before.w; win.style.height = before.h;
      if (before.h) win.style.setProperty("--win-h", before.h); else win.style.removeProperty("--win-h");
      win.classList.toggle("has-h", !!before.h);
      before = null; fit();
      return true;
    }
    function snapTo(z) {
      if (z === "top") { if (maxBtn && !win.classList.contains("is-max")) maxBtn.click(); return; }
      var r = snapRect(z);
      if (!before) before = { w: win.style.width, h: win.classList.contains("has-h") ? win.style.height : "" };
      win.style.left = (r.l + 8) + "px"; win.style.top = (r.t + 8) + "px"; win.style.width = (r.w - 16) + "px"; win.style.height = (r.h - 16) + "px";
      win.style.setProperty("--win-h", (r.h - 16) + "px"); win.classList.add("has-h");
      fit(); out_scroll();
    }
    var drop = function (e) {
      var z = drag && drag.moved ? snapZone(e) : null;
      var was = drag;
      drag = null; bar.classList.remove("is-dragging"); showSnap(null);
      if (z) snapTo(z);
      if (was && was.moved) remember();
    };
    bar.addEventListener("pointerup", drop);
    bar.addEventListener("pointercancel", drop);

    /* Resizing: the two sides, the bottom and the four corners. A side changes the
       width, the bottom the height, a corner both; the left and top ones also move the
       window so the opposite edge stays where it is. */
    ["b", "tl", "tr", "bl", "br"].forEach(function (d) {
      var h = document.createElement("span");
      h.className = d.length === 1 ? "win-edge win-edge-b" : "win-corner win-corner-" + d;
      h.setAttribute("data-edge", d); h.setAttribute("aria-hidden", "true");
      win.appendChild(h);
    });
    Array.prototype.forEach.call(win.querySelectorAll(".win-edge, .win-corner"), function (edge) {
      var dir = edge.getAttribute("data-edge"), from = null;
      var L = dir.indexOf("l") >= 0, R = dir.indexOf("r") >= 0, T = dir.indexOf("t") >= 0, B = dir.indexOf("b") >= 0;
      edge.addEventListener("pointerdown", function (e) {
        if (e.button !== 0 || phone.matches) return;
        from = { x: e.clientX, y: e.clientY, w: win.offsetWidth, h: win.offsetHeight, left: win.offsetLeft, top: win.offsetTop };
        before = null; // resized by hand: this is its size now
        edge.setPointerCapture(e.pointerId); edge.classList.add("is-dragging"); e.preventDefault();
      });
      edge.addEventListener("pointermove", function (e) {
        if (!from) return;
        var dx = e.clientX - from.x, dy = e.clientY - from.y;
        if (L || R) {
          var maxW = L ? from.left + from.w - (wide.matches ? 112 : 8) : window.innerWidth - from.left - 8;
          var width = Math.min(maxW, Math.max(240, from.w + (L ? -dx : dx)));
          win.style.width = width + "px";
          if (L) win.style.left = (from.left + from.w - width) + "px";
        }
        if (T || B) {
          var maxH = T ? from.top + from.h - barH() - 8 : window.innerHeight - from.top - (wide.matches ? 8 : 80);
          var height = Math.min(maxH, Math.max(200, from.h + (T ? -dy : dy)));
          win.style.height = height + "px";
          win.style.setProperty("--win-h", height + "px");
          win.classList.add("has-h");
          if (T) win.style.top = (from.top + from.h - height) + "px";
        }
        fit();
        if (onOpen && (T || B)) out_scroll();
      });
      var end = function () { if (!from) return; from = null; edge.classList.remove("is-dragging"); place(win.offsetLeft, win.offsetTop); remember(); };
      edge.addEventListener("pointerup", end);
      edge.addEventListener("pointercancel", end);
      // Double click on a handle: back to the window's own size.
      edge.addEventListener("dblclick", function () {
        win.style.width = ""; win.style.height = ""; win.style.removeProperty("--win-h"); win.classList.remove("has-h"); before = null;
        fit();
        place(win.offsetLeft, win.offsetTop);
        remember();
      });
    });
    function out_scroll() { var o = win.querySelector(".shell-out"); if (o) o.scrollTop = o.scrollHeight; }
    var api = {
      win: win, btn: btn, open: open, close: close, minimise: minimise,
      snap: function (z) { if (z !== "top" && win.classList.contains("is-max")) maxBtn.click(); snapTo(z); remember(); },
      restore: function () { if (win.classList.contains("is-max")) maxBtn.click(); else if (unsnap()) { place(win.offsetLeft, win.offsetTop); remember(); } }
    };
    wins.push(api);
    // Left open before a reload: it comes back, once its own script has finished loading.
    if (!passing && !phone.matches && load(session, "deskOpen", []).indexOf(win.id) >= 0) window.setTimeout(function () { if (win.hidden) open(); }, 0);
    return api;
  };

  /* Keyboard: Alt + Shift with an arrow places the window in front, with a letter it
     goes to a window. Alt + arrow alone belongs to the browser (back and forward). */
  function frontWin() {
    var best = null;
    wins.forEach(function (a) { if (!a.win.hidden && (!best || +a.win.style.zIndex > +best.win.style.zIndex)) best = a; });
    return best;
  }
  document.addEventListener("keydown", function (e) {
    if (!e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey || phone.matches) return;
    var key = e.key.length === 1 && /[a-z]/i.test(e.key) ? e.key.toLowerCase() : /^Key[A-Z]$/.test(e.code || "") && e.key.length === 1 ? e.code.slice(3).toLowerCase() : e.key;
    var a = frontWin(), max = wide.matches ? $("termMax") : null, field = e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
    if (field && /Mac|iP/.test(navigator.platform || "")) return; // there Option + Shift selects by word and types characters
    if (root.classList.contains("has-palette") || document.querySelector("dialog[open]")) return; // something modal is in front
    if (key === "ArrowLeft" || key === "ArrowRight") { if (!a) return; a.snap(key === "ArrowLeft" ? "left" : "right"); }
    else if (key === "ArrowUp") { if (a) a.snap("top"); else if (max && !isClosed() && !root.classList.contains("desk-max")) max.click(); else return; }
    else if (key === "ArrowDown") { if (a) a.restore(); else if (max && root.classList.contains("desk-max")) max.click(); else return; }
    else if (key === "t") { var sh = null; wins.forEach(function (w) { if (w.win.id === "shellWin") sh = w; }); if (!sh) return; sh.open(); }
    else if (key === "w") {
      var open = wins.filter(function (w) { return !w.win.hidden; }).sort(function (x, y) { return +x.win.style.zIndex - +y.win.style.zIndex; });
      if (open.length < 2) return;
      open[0].open(); if (open[0].win.focus && !open[0].win.contains(document.activeElement)) { var f = open[0].win.querySelector("input, canvas, button"); if (f) f.focus({ preventScroll: true }); }
    }
    else if (key === "m") { if (!a) return; a.minimise(); }
    else if (key === "s") app("settings");
    else return;
    e.preventDefault();
  });

  /* Files, settings and the certificate viewer are built by apps.js, fetched the first
     time one of them is asked for. */
  var appsAsked = false, appsQueue = [];
  function app(name, arg) {
    if (window.deskApps) { window.deskApps(name, arg); return; }
    appsQueue.push([name, arg]);
    if (appsAsked) return;
    appsAsked = true;
    var s = document.createElement("script"); s.src = "assets/js/apps.js?v=1"; s.async = true;
    s.onerror = function () { appsAsked = false; appsQueue = []; };
    document.head.appendChild(s);
  }
  window.deskApp = app;
  on("dockFiles", function () { if (!$("filesWin")) app("files"); }); // once it is built, the window answers its own icon

  /* Stickers are moved with the mouse and stay where they are left, in this browser.
     They sit behind the page, so the pointer never reaches them: a press counts when
     it lands on the bare desktop, over one of them. */
  var stickerBox = document.querySelector(".stickers"), stickers = stickerBox ? Array.prototype.slice.call(stickerBox.querySelectorAll(".sticker")) : [];
  var movedTo = {}, sdrag = null;
  function stickerName(el) { return (/\bst-([\w-]+)/.exec(el.className) || [])[1]; }
  (function () { // only what this page could have written is kept
    var kept = load(local, "stickers", {});
    stickers.forEach(function (el) { var n = stickerName(el), at = kept[n]; if (Array.isArray(at) && at.length === 2 && isFinite(at[0]) && isFinite(at[1])) movedTo[n] = [+at[0], +at[1]]; });
  })();
  function placeStickers() {
    if (!stickerBox || !stickerBox.offsetWidth) return;
    var W = stickerBox.offsetWidth, H = stickerBox.offsetHeight;
    stickers.forEach(function (el) {
      var at = movedTo[stickerName(el)];
      if (!at || !isFinite(at[0]) || !isFinite(at[1])) { el.style.translate = ""; return; }
      var z = parseFloat(getComputedStyle(el).zoom) || 1;
      el.style.translate = (at[0] * W / z).toFixed(1) + "px " + (at[1] * H / z).toFixed(1) + "px";
    });
  }
  function stickerAt(e) {
    if (!stickerBox || !stickerBox.offsetWidth || !bare(e.target)) return null;
    for (var i = stickers.length - 1; i >= 0; i--) {
      var r = stickers[i].getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) return stickers[i];
    }
    return null;
  }
  function dropSticker(keep) {
    if (!sdrag) return;
    var el = sdrag.el, wasMoved = sdrag.moved;
    sdrag = null; root.classList.remove("sticker-drag");
    if (wasMoved) save(local, "stickers", movedTo);
    else if (keep && /^cert-/.test(stickerName(el))) app("cert", stickerName(el)); // a click on a badge shows the certificate
  }
  document.addEventListener("pointerdown", function (e) {
    if (e.button !== 0 || e.ctrlKey || e.pointerType === "touch") return; // Ctrl + click is the right click of a Mac
    var el = stickerAt(e);
    if (!el) return;
    var r = el.getBoundingClientRect(), b = stickerBox.getBoundingClientRect(), at = movedTo[stickerName(el)] || [0, 0];
    // "home" is where its centre is when it has not been moved.
    sdrag = { el: el, id: e.pointerId, x: e.clientX, y: e.clientY, cx: r.left + r.width / 2, cy: r.top + r.height / 2, hx: r.left + r.width / 2 - at[0] * b.width, hy: r.top + r.height / 2 - at[1] * b.height, moved: false };
    root.classList.add("sticker-drag"); e.preventDefault();
  });
  document.addEventListener("pointermove", function (e) {
    if (!sdrag) { if (stickerBox && stickerBox.offsetWidth) root.classList.toggle("sticker-hover", !!stickerAt(e)); return; }
    if (e.pointerId !== sdrag.id) return;
    if (e.pointerType === "mouse" && !(e.buttons & 1)) { dropSticker(false); return; } // the release was lost
    var dx = e.clientX - sdrag.x, dy = e.clientY - sdrag.y;
    if (!sdrag.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
    sdrag.moved = true;
    var b = stickerBox.getBoundingClientRect();
    var cx = Math.max(b.left + 28, Math.min(b.right - 28, sdrag.cx + dx)), cy = Math.max(b.top + 28, Math.min(b.bottom - 28, sdrag.cy + dy));
    movedTo[stickerName(sdrag.el)] = [(cx - sdrag.hx) / b.width, (cy - sdrag.hy) / b.height];
    placeStickers();
  });
  document.addEventListener("pointerup", function (e) { if (sdrag && e.pointerId === sdrag.id) dropSticker(true); });
  document.addEventListener("pointercancel", function (e) { if (sdrag && e.pointerId === sdrag.id) dropSticker(false); });
  window.addEventListener("blur", function () { dropSticker(false); });
  window.addEventListener("resize", placeStickers);
  function resetStickers() { movedTo = {}; save(local, "stickers", movedTo); placeStickers(); }
  placeStickers();

  // What the settings window reads and changes.
  window.deskSet = {
    ui: ui,
    wallpaper: function (n) { if (n) chooseWallpaper(n); return wallpaper; },
    bar: function (hidden) { if (hidden !== undefined) setBar(hidden); return root.classList.contains("bar-hidden"); },
    stickersMoved: function () { return Object.keys(movedTo).length > 0; },
    resetStickers: resetStickers,
    take: function () { var q = appsQueue; appsQueue = []; return q; }
  };

  /* Right click on the bare desktop: the desktop's own menu, built from the icons so it
     speaks the page language. Anywhere else the browser's menu stays. */
  var menu = document.createElement("div");
  menu.className = "desk-menu"; menu.setAttribute("role", "menu"); menu.hidden = true; document.body.appendChild(menu);
  function bare(t) { return t === document.body || t === root || !!(t && t.classList && t.classList.contains("desk-idle")); }
  function closeMenu() { if (!menu.hidden) { menu.hidden = true; menu.textContent = ""; } }
  function menuItem(text, icon, act) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "desk-menu-item"; b.setAttribute("role", "menuitem");
    var slot = document.createElement("span"); slot.className = "desk-menu-icon"; slot.setAttribute("aria-hidden", "true");
    if (icon) slot.appendChild(icon.cloneNode(true));
    var label = document.createElement("span"); label.textContent = text;
    b.appendChild(slot); b.appendChild(label);
    b.addEventListener("click", function () { closeMenu(); act(); });
    menu.appendChild(b);
  }
  function sprite(id) {
    var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), use = document.createElementNS(NS, "use");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("fill", "none"); svg.setAttribute("stroke", "currentColor"); svg.setAttribute("stroke-width", "1.8"); svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("stroke-linejoin", "round");
    use.setAttribute("href", "assets/img/icons/lucide-1.47.0.svg#" + id); svg.appendChild(use);
    return svg;
  }
  function openMenu(x, y) {
    menu.textContent = "";
    Array.prototype.forEach.call(document.querySelectorAll(".dock .dock-item"), function (item) {
      var tip = item.querySelector(".dock-tip");
      if (item.classList.contains("dock-end")) menu.appendChild(document.createElement("hr"));
      menuItem(tip ? tip.textContent : item.id, item.querySelector("svg"), function () { item.click(); });
    });
    var hidden = root.classList.contains("bar-hidden"), bar = $(hidden ? "barShow" : "barHide"), theme = $("themeToggle");
    if (bar) menuItem(bar.getAttribute("aria-label"), $("barHide").querySelector("svg"), function () { setBar(!hidden); });
    if (theme) menuItem(theme.getAttribute("aria-label"), theme.querySelector("svg"), function () { theme.click(); });
    menuItem(ui("desk_settings"), sprite("wrench"), function () { app("settings"); });
    if (Object.keys(movedTo).length) menuItem(ui("desk_stickers_reset"), sprite("refresh"), resetStickers);
    menu.hidden = false;
    menu.style.left = Math.max(8, Math.min(x, window.innerWidth - menu.offsetWidth - 8)) + "px";
    menu.style.top = Math.max(8, Math.min(y, window.innerHeight - menu.offsetHeight - 8)) + "px";
    var first = menu.querySelector("button"); if (first) first.focus({ preventScroll: true });
  }
  document.addEventListener("contextmenu", function (e) {
    dropSticker(false);
    if (phone.matches || !bare(e.target)) { closeMenu(); return; }
    e.preventDefault(); openMenu(e.clientX, e.clientY);
  });
  document.addEventListener("pointerdown", function (e) { if (!menu.hidden && !menu.contains(e.target)) closeMenu(); });
  window.addEventListener("resize", closeMenu);
  window.addEventListener("scroll", closeMenu, { passive: true });
  window.addEventListener("blur", closeMenu);
  menu.addEventListener("keydown", function (e) {
    var items = Array.prototype.slice.call(menu.querySelectorAll("button")), at = items.indexOf(document.activeElement);
    if (e.key === "Escape") { e.preventDefault(); closeMenu(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); items[(at + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(at - 1 + items.length) % items.length].focus(); }
    else if (e.key === "Tab") closeMenu();
  });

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
  // The lazy windows left open before a reload come back too.
  // (once every script has run: the files window reads the terminal's tree)
  window.addEventListener("load", function () {
    if (!phone.matches) load(session, "deskOpen", []).forEach(function (id) { if (id === "filesWin") app("files"); else if (id === "setWin") app("settings"); });
  });
  window.deskReady = true;
})();
