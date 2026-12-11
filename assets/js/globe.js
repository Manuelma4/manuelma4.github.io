/* The Earth of the sky wallpaper, turned by hand. desktop.js loads this file only when
   that wallpaper is chosen. Until it is ready the wallpaper shows its own still globe;
   then a canvas over the same spot takes its place, drawn with the same projection.
   It draws only while it is being turned: a still globe costs nothing. */
(function () {
  "use strict";
  var root = document.documentElement, wall = document.querySelector(".wallpaper");
  if (!wall || window.deskGlobe || !document.createElement("canvas").getContext) return;
  window.deskGlobe = true;

  var SW = 1920, SH = 1080, GX = 960, GY = 610, GR = 372, PAD = 84, BOX = (GR + PAD) * 2; // the wallpaper's own units
  var HOME = [-40, 24], A = [-77.62, 1.09], B = [2.35, 48.86], RAD = Math.PI / 180;
  var TH = {
    dark: { line: "92,196,184", warm: "#e9b872", ink: "#9fb4b8", halo: "#06100f", sea0: "#123038", sea1: "#050b0e", air: 0.34, shade: 0.55, night: "1,6,9", dusk: 0.42 },
    light: { line: "15,107,102", warm: "#b9771c", ink: "#4d5f63", halo: "#e6e3d6", sea0: "#f3f1e8", sea1: "#d3cfbf", air: 0.22, shade: 0.16, night: "34,58,70", dusk: 0.16 }
  };
  var lon0 = HOME[0], lat0 = HOME[1], data = null, asked = false, cv = null, ctx = null, scale = 1, left = 0, top = 0;
  var raf = 0, drag = null, turn = null, on = false, seen = "", swap = null, dusk0 = 0, clock = 0;
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function wanted() { return root.classList.contains("desk-on") && root.classList.contains("wp-2"); }
  // Orthographic projection: x, y in the wallpaper's units and v > 0 on the near side.
  function proj(lon, lat) {
    var l = (lon - lon0) * RAD, p = lat * RAD, c0 = Math.cos(lat0 * RAD), s0 = Math.sin(lat0 * RAD), cp = Math.cos(p), sp = Math.sin(p), cl = Math.cos(l);
    return [GX + GR * cp * Math.sin(l), GY - GR * (c0 * sp - s0 * cp * cl), s0 * sp + c0 * cp * cl];
  }
  // The wallpaper image covers the screen from its centre: the canvas follows the same maths.
  function layout() {
    var w = wall.clientWidth || window.innerWidth, h = wall.clientHeight || window.innerHeight; // without the scrollbar, like the image
    scale = Math.max(w / SW, h / SH);
    left = (w - SW * scale) / 2 + (GX - GR - PAD) * scale; top = (h - SH * scale) / 2 + (GY - GR - PAD) * scale;
    var size = BOX * scale, dpr = Math.min(2, window.devicePixelRatio || 1), px = Math.round(size * dpr);
    cv.style.left = left + "px"; cv.style.top = top + "px"; cv.style.width = size + "px"; cv.style.height = size + "px";
    if (cv.width !== px) { cv.width = px; cv.height = px; }
  }
  function path(fn, from, to, step) {
    var pen = false;
    for (var v = from; v <= to + 1e-6; v += step) { var q = fn(v); if (q[2] > 0.02) { if (pen) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); pen = true; } else pen = false; }
  }
  function label(x, y, name, coords, t) {
    // Away from the middle, where the clock is; the other side when the edge of the canvas is too near.
    ctx.font = "600 17px 'JetBrains Mono', ui-monospace, Consolas, monospace";
    var need = Math.max(ctx.measureText(name).width, ctx.measureText(coords).width * 0.76) + 26, right = x >= GX;
    if (right && x + need > GX + GR + PAD) right = false; else if (!right && x - need < GX - GR - PAD) right = true;
    var tx = x + (right ? 20 : -20);
    ctx.textAlign = right ? "left" : "right"; ctx.textBaseline = "alphabetic"; ctx.lineJoin = "round";
    ctx.font = "600 17px 'JetBrains Mono', ui-monospace, Consolas, monospace";
    ctx.lineWidth = 5; ctx.strokeStyle = t.halo; ctx.strokeText(name, tx, y - 6);
    ctx.fillStyle = t.ink; ctx.fillText(name, tx, y - 6);
    ctx.font = "500 12.5px 'JetBrains Mono', ui-monospace, Consolas, monospace";
    ctx.lineWidth = 4; ctx.strokeText(coords, tx, y + 12);
    ctx.globalAlpha = 0.75; ctx.fillText(coords, tx, y + 12); ctx.globalAlpha = 1;
  }
  function draw() {
    raf = 0;
    if (!on || !data) return;
    if (turn) { // going back to the first view
      var f = Math.min(1, (performance.now() - turn.t0) / 520), e = 1 - Math.pow(1 - f, 3);
      lon0 = turn.lon + turn.dLon * e; lat0 = turn.lat + (HOME[1] - turn.lat) * e;
      if (f >= 1) turn = null;
    }
    var t = TH[root.getAttribute("data-theme") === "dark" ? "dark" : "light"], k = cv.width / BOX, i, q, g;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(k, 0, 0, k, -(GX - GR - PAD) * k, -(GY - GR - PAD) * k);
    g = ctx.createRadialGradient(GX, GY, (GR + 46) * 0.88, GX, GY, GR + 46);
    g.addColorStop(0, "rgba(" + t.line + "," + t.air + ")"); g.addColorStop(1, "rgba(" + t.line + ",0)");
    ctx.beginPath(); ctx.arc(GX, GY, GR + 46, 0, 6.2832); ctx.fillStyle = g; ctx.fill();
    g = ctx.createRadialGradient(820, 470, 0, 820, 470, 560); g.addColorStop(0, t.sea0); g.addColorStop(1, t.sea1);
    ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 6.2832); ctx.fillStyle = g; ctx.fill();
    // graticule and the equator
    ctx.beginPath();
    for (var lon = -180; lon < 180; lon += 15) path(function (la) { return proj(lon, la); }, -90, 90, 3);
    for (var lat = -75; lat <= 75; lat += 15) path(function (lo) { return proj(lo, lat); }, -180, 180, 3);
    ctx.strokeStyle = "rgba(" + t.line + ",.2)"; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.beginPath(); path(function (lo) { return proj(lo, 0); }, -180, 180, 3);
    ctx.setLineDash([6, 5]); ctx.strokeStyle = "rgba(" + t.line + ",.45)"; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
    // land: a field of dots, fainter towards the edge
    var d = data.dots, near = [], far = [];
    for (i = 0; i < d.length; i += 2) { q = proj(d[i] / 10, d[i + 1] / 10); if (q[2] > 0.45) near.push(q[0], q[1]); else if (q[2] > 0.04) far.push(q[0], q[1]); }
    ctx.fillStyle = "rgba(" + t.line + ",.9)"; ctx.beginPath();
    for (i = 0; i < near.length; i += 2) { ctx.moveTo(near[i] + 1.55, near[i + 1]); ctx.arc(near[i], near[i + 1], 1.55, 0, 6.2832); }
    ctx.fill();
    ctx.fillStyle = "rgba(" + t.line + ",.55)"; ctx.beginPath();
    for (i = 0; i < far.length; i += 2) { ctx.moveTo(far[i] + 1.15, far[i + 1]); ctx.arc(far[i], far[i + 1], 1.15, 0, 6.2832); }
    ctx.fill();
    ctx.beginPath();
    data.coast.forEach(function (ring) {
      var pen = false;
      for (var n = 0; n < ring.length; n += 2) { var c = proj(ring[n] / 10, ring[n + 1] / 10); if (c[2] > 0.02) { if (pen) ctx.lineTo(c[0], c[1]); else ctx.moveTo(c[0], c[1]); pen = true; } else pen = false; }
    });
    ctx.strokeStyle = "rgba(" + t.line + ",.75)"; ctx.lineWidth = 1.1; ctx.lineJoin = "round"; ctx.stroke();
    /* Night: the half of the Earth the sun is not on at this moment. The sun is over the
       meridian where it is noon, at the latitude of the season; the edge of the night is
       the great circle a quarter turn away from it. */
    var today = new Date(), day = (Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) - Date.UTC(today.getUTCFullYear(), 0, 0)) / 864e5;
    q = proj((12 - today.getUTCHours() - today.getUTCMinutes() / 60) * 15, -23.44 * Math.cos(2 * Math.PI * (day + 10) / 365));
    var sx = (q[0] - GX) / GR, sy = (q[1] - GY) / GR, sz = q[2], sh = Math.sqrt(sx * sx + sy * sy);
    if (!dusk0) dusk0 = performance.now();
    var come = calm ? 1 : Math.min(1, (performance.now() - dusk0) / 450); // it comes in softly when the canvas takes over
    ctx.save();
    ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 6.2832); ctx.clip();
    ctx.beginPath();
    if (sh < 1e-3) { if (sz < 0) ctx.arc(GX, GY, GR, 0, 6.2832); }
    else {
      var ux = sy / sh, uy = -sx / sh, wx = sz * uy, wy = -sz * ux; // u: where the edge meets the rim; w: its middle, on the near side
      for (i = 0; i <= 24; i++) {
        var th = i * Math.PI / 24, ex = GX + (ux * Math.cos(th) + wx * Math.sin(th)) * GR, ey = GY + (uy * Math.cos(th) + wy * Math.sin(th)) * GR;
        if (i) ctx.lineTo(ex, ey); else ctx.moveTo(ex, ey);
      }
      var a2 = Math.atan2(-uy, -ux), mid = a2 + Math.PI / 2;
      ctx.arc(GX, GY, GR, a2, Math.atan2(uy, ux), Math.cos(mid) * sx + Math.sin(mid) * sy >= 0); // round the rim, on the side away from the sun
      ctx.closePath();
    }
    ctx.fillStyle = ctx.shadowColor = "rgba(" + t.night + "," + (t.dusk * come).toFixed(3) + ")"; ctx.shadowBlur = 26 * k;
    ctx.fill();
    ctx.restore();
    if (come < 1) kick();
    g = ctx.createRadialGradient(800, 450, 0, 800, 450, 640); g.addColorStop(0.45, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0," + t.shade + ")");
    ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 6.2832); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = "rgba(" + t.line + ",.85)"; ctx.lineWidth = 1.6; ctx.stroke();
    // the way from Túquerres to Paris: on the ground and lifted off it in the middle
    var va = vec(A), vb = vec(B), om = Math.acos(va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]), arc = [], ground = [], apex = null;
    for (i = 0; i <= 60; i++) {
      var s = i / 60, s1 = Math.sin((1 - s) * om) / Math.sin(om), s2 = Math.sin(s * om) / Math.sin(om);
      var v = [s1 * va[0] + s2 * vb[0], s1 * va[1] + s2 * vb[1], s1 * va[2] + s2 * vb[2]];
      q = proj(Math.atan2(v[1], v[0]) / RAD, Math.asin(v[2]) / RAD);
      var lift = 1 + 0.17 * Math.sin(s * Math.PI), seen = q[2] > 0.02;
      ground.push(seen ? [q[0], q[1]] : null);
      arc.push(seen ? [GX + (q[0] - GX) * lift, GY + (q[1] - GY) * lift - 26 * Math.sin(s * Math.PI)] : null);
      if (i === 30 && seen) apex = arc[30];
    }
    function trace(pts) { var pen = false; ctx.beginPath(); pts.forEach(function (p) { if (!p) { pen = false; return; } if (pen) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); pen = true; }); }
    ctx.lineCap = "round"; ctx.strokeStyle = t.warm;
    ctx.globalAlpha = 0.3; trace(ground); ctx.lineWidth = 1.2; ctx.stroke();
    trace(arc); ctx.lineWidth = 6; ctx.stroke();
    ctx.globalAlpha = 1; trace(arc); ctx.lineWidth = 1.9; ctx.setLineDash([3, 8]); ctx.stroke(); ctx.setLineDash([]);
    if (apex) { ctx.beginPath(); ctx.arc(apex[0], apex[1], 3.6, 0, 6.2832); ctx.fillStyle = t.warm; ctx.fill(); }
    var paris = root.lang === "es" ? "PARÍS" : "PARIS";
    [[A, "TÚQUERRES", "1.09° N · 77.62° W"], [B, paris, "48.86° N · 2.35° E"]].forEach(function (c) {
      q = proj(c[0][0], c[0][1]);
      if (q[2] <= 0.02) return;
      ctx.fillStyle = t.warm; ctx.strokeStyle = t.warm;
      ctx.globalAlpha = 0.14; ctx.beginPath(); ctx.arc(q[0], q[1], 20, 0, 6.2832); ctx.fill();
      ctx.globalAlpha = 0.7; ctx.beginPath(); ctx.arc(q[0], q[1], 12, 0, 6.2832); ctx.lineWidth = 1; ctx.stroke();
      ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(q[0], q[1], 5.2, 0, 6.2832); ctx.fill();
      label(q[0], q[1], c[1], c[2], t);
    });
    cv.setAttribute("data-view", Math.round(lon0) + "," + Math.round(lat0));
    if (!root.classList.contains("globe-on")) handOver();
    if (turn) kick();
  }
  // The sky without its still globe is fetched first, so the switch never shows a bare screen.
  function handOver() {
    if (swap) return;
    var m = /url\(["']?([^"')]+)["']?\)/.exec(window.getComputedStyle(wall).backgroundImage || "");
    if (!m || m[1].indexOf("-bg.svg") >= 0) { root.classList.add("globe-on"); return; }
    var done = function () { swap = null; if (on) root.classList.add("globe-on"); };
    swap = new Image(); swap.onload = done; swap.onerror = done;
    swap.src = m[1].replace(/\.svg/, "-bg.svg");
  }
  function vec(c) { var l = c[0] * RAD, p = c[1] * RAD; return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)]; }
  function kick() { if (!raf) raf = window.requestAnimationFrame(draw); }

  function start() {
    if (on) { kick(); return; }
    if (!data) {
      if (asked) return;
      asked = true;
      fetch("assets/data/globe.json?v=1").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (json) { data = json; update(); })
        .catch(function () { asked = false; }); // the still globe of the wallpaper stays
      return;
    }
    if (!cv) { cv = document.createElement("canvas"); cv.className = "globe"; cv.setAttribute("aria-hidden", "true"); wall.appendChild(cv); ctx = cv.getContext("2d"); }
    on = true; layout(); kick();
    // The night moves a quarter of a degree a minute: one frame every ten minutes keeps up with it.
    if (!clock) clock = window.setInterval(function () { if (on && !document.hidden) kick(); }, 600000);
  }
  function stop() {
    if (!on) return;
    on = false; drag = null; turn = null; dusk0 = 0;
    if (clock) { window.clearInterval(clock); clock = 0; }
    root.classList.remove("globe-on", "globe-hover", "globe-drag");
    cv.width = cv.height = 0; // give the pixels back
  }
  function update() { if (wanted()) start(); else stop(); }

  /* The wallpaper sits behind the page, so the pointer never reaches the canvas itself:
     a press counts when it lands on the bare desktop, inside the globe. */
  function onGlobe(e) {
    if (!on) return false;
    var t = e.target;
    if (!(t === document.body || t === root || (t.classList && (t.classList.contains("desk-idle") || t.classList.contains("stickers"))))) return false;
    var x = e.clientX - left - (GR + PAD) * scale, y = e.clientY - top - (GR + PAD) * scale;
    return x * x + y * y <= GR * scale * GR * scale;
  }
  document.addEventListener("pointerdown", function (e) {
    if (e.button !== 0 || e.defaultPrevented || !onGlobe(e)) return; // a sticker under the pointer takes the press
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lon: lon0, lat: lat0 }; turn = null;
    root.classList.add("globe-drag"); e.preventDefault();
  });
  document.addEventListener("pointermove", function (e) {
    if (!on) return;
    if (!drag) { root.classList.toggle("globe-hover", onGlobe(e)); return; }
    if (e.pointerId !== drag.id) return;
    if (e.pointerType === "mouse" && !(e.buttons & 1)) { release(e); return; } // the release was lost
    var per = 1 / (GR * scale * RAD);
    lon0 = drag.lon - (e.clientX - drag.x) * per;
    lat0 = Math.max(-80, Math.min(80, drag.lat + (e.clientY - drag.y) * per));
    kick();
  });
  function release(e) { if (drag && e.pointerId === drag.id) { drag = null; root.classList.remove("globe-drag"); } }
  document.addEventListener("pointerup", release);
  document.addEventListener("pointercancel", release);
  window.addEventListener("blur", function () { drag = null; root.classList.remove("globe-drag"); });
  // Double click: back to the first view.
  document.addEventListener("dblclick", function (e) {
    if (!onGlobe(e)) return;
    var dLon = ((HOME[0] - lon0) % 360 + 540) % 360 - 180;
    if (calm) { lon0 = HOME[0]; lat0 = HOME[1]; } else turn = { t0: performance.now(), lon: lon0, lat: lat0, dLon: dLon };
    kick();
  });
  window.addEventListener("resize", function () { if (on) { layout(); kick(); } });
  if (window.MutationObserver) new MutationObserver(function () {
    // Only what is painted counts: the other classes of the page change all the time.
    var key = wanted() + "|" + root.getAttribute("data-theme") + "|" + root.lang;
    if (key === seen) return;
    seen = key; update(); if (on) kick();
  }).observe(root, { attributes: true, attributeFilter: ["class", "data-theme", "lang"] });
  update();
})();
