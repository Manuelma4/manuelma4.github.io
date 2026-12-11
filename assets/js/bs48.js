/* bs48.sh: Bubble Shooter 2048 in its own desktop window (window handling: desktop.js).
   A browser version of the Processing game BS48: a cannon shoots numbered bubbles into
   a staggered board; bubbles of the same number that touch merge into a higher power of
   two, chains included, and whatever is left hanging falls. Shots that merge nothing
   bring the ceiling down one row. The shot is traced before it flies, so the guide on
   screen and the place where the bubble lands are always the same. */
(function () {
  "use strict";
  var win = document.getElementById("bsWin");
  var cv = document.getElementById("bsBoard");
  var dockBtn = document.getElementById("dockBs");
  if (!win || !cv || !dockBtn || !cv.getContext || !window.deskWindow) return;
  var ctx = cv.getContext("2d");

  var COLS = 8, R = 20, D = 40, RH = R * Math.sqrt(3), LIMIT = 9, ROWS = LIMIT + 1;
  var W = COLS * D + R, H = Math.round(R + LIMIT * RH + 72), CX = W / 2, CY = H - 30;
  var STEP = 3, TOUCH = D * 0.86, SPEED = 1150, MISSES = 5, TOP = 11;
  var MIN_A = 0.16, MAX_A = Math.PI - 0.16;
  var FILL = ["", "#e9e3d2", "#f3c969", "#f0935b", "#e2625d", "#c64f90", "#8b5fd1", "#4f7ce0", "#34a5c8", "#30b790", "#86c24c", "#f6f5f1"];
  var INK = ["", "#1c282c", "#1c282c", "#1c282c", "#fff", "#fff", "#fff", "#fff", "#10262e", "#0f2a22", "#182a0c", "#1c282c"];

  var grid = [], shift = 0, score = 0, best = 0, misses = 0, over = false, reached = false, started = false;
  var cur = 1, next = 1, aim = Math.PI / 2, ball = null, busy = false, fx = [], pops = {}, raf = 0, prev = 0, guide = null, last = null;
  var colors = { bg: "#11181c", line: "#33424a", ink: "#e6ecee", muted: "#7f8f96", primary: "#5cc4b8" };
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(id) { return document.getElementById(id); }
  function tr(key) {
    var ui = window.SITE && window.SITE.ui, lang = document.documentElement.lang;
    return (ui && ((ui[lang] && ui[lang][key]) || (ui.en && ui.en[key]))) || key;
  }
  try { best = +localStorage.getItem("bs48Best") || 0; } catch (e) { /* private mode */ }

  /* ---- Board geometry: odd rows (counting the ceiling shift) sit half a bubble right. */
  function shifted(r) { return ((r + shift) & 1) === 1; }
  function px(i) { var r = (i / COLS) | 0; return R + (i % COLS) * D + (shifted(r) ? R : 0); }
  function py(i) { return R + ((i / COLS) | 0) * RH; }
  function neigh(i) {
    var r = (i / COLS) | 0, c = i % COLS, o = shifted(r) ? 0 : -1, out = [];
    function add(rr, cc) { if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS) out.push(rr * COLS + cc); }
    add(r, c - 1); add(r, c + 1); add(r - 1, c + o); add(r - 1, c + o + 1); add(r + 1, c + o); add(r + 1, c + o + 1);
    return out;
  }
  function hits(x, y) {
    for (var i = 0; i < grid.length; i++) {
      if (!grid[i]) continue;
      var dx = px(i) - x, dy = py(i) - y;
      if (dx * dx + dy * dy < TOUCH * TOUCH) return true;
    }
    return false;
  }
  // The free cell a bubble stopping at (x, y) settles in: the nearest one that hangs
  // from the ceiling or from another bubble.
  function snap(x, y) {
    var bestI = -1, bestD = Infinity;
    for (var i = 0; i < grid.length; i++) {
      if (grid[i]) continue;
      var held = i < COLS || neigh(i).some(function (n) { return grid[n]; });
      if (!held) continue;
      var dx = px(i) - x, dy = py(i) - y, d = dx * dx + dy * dy;
      if (d < bestD) { bestD = d; bestI = i; }
    }
    return { cell: bestI, dist: Math.sqrt(bestD) };
  }
  // The whole flight for an angle: straight segments, mirrored on the side walls, until
  // the bubble touches the ceiling or another bubble.
  function trace(a) {
    var x = CX, y = CY, dx = Math.cos(a), dy = -Math.sin(a), pts = [[x, y]], n = 0;
    while (n++ < 3000) {
      x += dx * STEP; y += dy * STEP;
      if (x < R) { x = 2 * R - x; dx = -dx; pts.push([R, y]); }
      else if (x > W - R) { x = 2 * (W - R) - x; dx = -dx; pts.push([W - R, y]); }
      if (y <= R || hits(x, y)) break;
    }
    pts.push([x, y]);
    var s = snap(x, y);
    return { pts: pts, x: x, y: y, cell: s.cell, dist: s.dist };
  }

  /* ---- Rules */
  function top() { var m = 0; for (var i = 0; i < grid.length; i++) if (grid[i] > m) m = grid[i]; return m; }
  // The numbers in play grow with the board: up to three steps under its highest bubble.
  function pool() { var cap = Math.max(3, Math.min(TOP - 3, top() - 3)), p = []; for (var n = 1; n <= cap; n++) p.push(n); return p; }
  function pick() {
    var p = pool(), cap = p[p.length - 1], seen = [];
    for (var i = 0; i < grid.length; i++) if (grid[i] && grid[i] <= cap && seen.indexOf(grid[i]) < 0) seen.push(grid[i]);
    var from = seen.length ? seen : p;
    return from[Math.floor(Math.random() * from.length)];
  }
  function addRow() {
    var p = pool(), i;
    shift ^= 1;
    for (i = ROWS * COLS - 1; i >= COLS; i--) grid[i] = grid[i - COLS];
    for (i = 0; i < COLS; i++) grid[i] = p[Math.floor(Math.random() * p.length)];
    var moved = {}; Object.keys(pops).forEach(function (k) { moved[+k + COLS] = pops[k]; }); pops = moved;
  }
  function cluster(i) {
    var n = grid[i], seen = [i], todo = [i];
    while (todo.length) neigh(todo.pop()).forEach(function (m) { if (grid[m] === n && seen.indexOf(m) < 0) { seen.push(m); todo.push(m); } });
    return seen;
  }
  function later(fn, ms) { if (calm || !ms) fn(); else window.setTimeout(fn, ms); }

  var game = 0; // a new board cancels the merges still queued for the old one
  function newGame() {
    game++;
    grid = []; for (var i = 0; i < ROWS * COLS; i++) grid.push(0);
    shift = 0; score = 0; misses = 0; over = false; reached = false; started = true; ball = null; busy = false; fx = []; pops = {}; last = null;
    for (i = 0; i < 4 * COLS; i++) grid[i] = 1 + Math.floor(Math.random() * 3);
    cur = pick(); next = pick();
    hud(); retrace(); kick();
  }
  function fire() {
    if (!started || over || busy || ball) return;
    var t = trace(aim);
    if (t.cell < 0) return;
    ball = { pts: t.pts, seg: 0, x: CX, y: CY, n: cur, cell: t.cell };
    last = { x: t.x, y: t.y, cell: t.cell, dist: t.dist, cx: px(t.cell), cy: py(t.cell) };
    busy = true; guide = null;
    if (calm) { ball = null; land(t.cell, cur); } else kick();
  }
  function land(i, n) {
    grid[i] = n; pops[i] = performance.now();
    settle(i, false);
  }
  // One step of the chain: the group of equal bubbles around `i` becomes one bubble, one
  // or two powers of two higher when three or more join (2 + 2 = 4, 2 + 2 + 2 = 8), placed where it can go on merging (next to its new equal) or, failing
  // that, as high as possible.
  function settle(i, merged) {
    var n = grid[i], group = cluster(i);
    if (group.length < 2) { finish(merged); return; }
    var up = n + Math.min(2, group.length - 1), target = i, bestRank = -1;
    group.forEach(function (k) {
      var rank = ROWS - ((k / COLS) | 0) + (k === i ? 0.5 : 0);
      neigh(k).forEach(function (m) { if (grid[m] === up && group.indexOf(m) < 0) rank += 100; });
      if (rank > bestRank) { bestRank = rank; target = k; }
    });
    var tx = px(target), ty = py(target), now = performance.now();
    group.forEach(function (k) { if (k !== target) fx.push({ kind: "join", x: px(k), y: py(k), tx: tx, ty: ty, n: n, t0: now, dur: 120 }); grid[k] = 0; });
    grid[target] = up; pops[target] = now + 110;
    score += Math.pow(2, up);
    if (up >= TOP) reached = true;
    hud(); kick();
    var mine = game;
    later(function () { if (mine === game) settle(target, true); }, 170);
  }
  function finish(merged) {
    // Whatever no longer hangs from the ceiling falls.
    var held = [], todo = [], i, now = performance.now();
    for (i = 0; i < COLS; i++) if (grid[i]) { held.push(i); todo.push(i); }
    while (todo.length) neigh(todo.pop()).forEach(function (m) { if (grid[m] && held.indexOf(m) < 0) { held.push(m); todo.push(m); } });
    for (i = 0; i < grid.length; i++) if (grid[i] && held.indexOf(i) < 0) {
      fx.push({ kind: "fall", x: px(i), y: py(i), n: grid[i], t0: now, dur: 520 });
      score += Math.pow(2, grid[i]); grid[i] = 0;
    }
    if (!merged && ++misses >= MISSES) { misses = 0; addRow(); }
    if (!top()) { addRow(); addRow(); addRow(); }
    for (i = LIMIT * COLS; i < ROWS * COLS; i++) if (grid[i]) over = true;
    if (score > best) { best = score; try { localStorage.setItem("bs48Best", String(best)); } catch (e) { /* private mode */ } }
    cur = next; next = pick(); busy = false;
    hud(); retrace(); kick();
  }

  /* ---- Drawing */
  function bubble(x, y, n, scale, alpha) {
    var r = (R - 1) * (scale || 1);
    ctx.globalAlpha = alpha === undefined ? 1 : alpha;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = FILL[Math.min(n, TOP)]; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(0,0,0,.28)"; ctx.stroke();
    ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.34, r * 0.26, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255,.3)"; ctx.fill();
    if (n >= TOP) { ctx.beginPath(); ctx.arc(x, y, r - 3, 0, 6.2832); ctx.strokeStyle = colors.primary; ctx.lineWidth = 2; ctx.stroke(); }
    var label = String(Math.pow(2, n));
    ctx.fillStyle = INK[Math.min(n, TOP)];
    ctx.font = "700 " + (label.length > 3 ? 11.5 : label.length > 2 ? 13.5 : 16) * (scale || 1) + "px ui-monospace, 'JetBrains Mono', Menlo, Consolas, monospace";
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(label, x, y + 1);
    ctx.globalAlpha = 1;
  }
  function draw(now) {
    var k = cv.width / W, i;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.fillStyle = colors.bg; ctx.fillRect(0, 0, W, H);
    // The line the board must not cross.
    var ly = R + (LIMIT - 0.5) * RH;
    ctx.fillStyle = "rgba(201,88,77,.10)"; ctx.fillRect(0, ly, W, H - ly);
    ctx.setLineDash([6, 5]); ctx.strokeStyle = "#c9584d"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(W, ly); ctx.stroke(); ctx.setLineDash([]);
    // Guide: the flight and the cell where the bubble will stay.
    if (guide && !ball && !busy && !over) {
      ctx.setLineDash([2, 7]); ctx.lineCap = "round"; ctx.strokeStyle = colors.muted; ctx.lineWidth = 2; ctx.beginPath();
      guide.pts.forEach(function (p, n) { if (n) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      ctx.stroke(); ctx.setLineDash([]);
      if (guide.cell >= 0) { ctx.beginPath(); ctx.arc(px(guide.cell), py(guide.cell), R - 2, 0, 6.2832); ctx.strokeStyle = colors.primary; ctx.lineWidth = 2; ctx.stroke(); }
    }
    for (i = 0; i < grid.length; i++) if (grid[i]) {
      var age = pops[i] === undefined ? 1 : (now - pops[i]) / 180, s = 1;
      if (age < 0) s = 0.6; else if (age < 1 && !calm) s = 1 + 0.18 * Math.sin(age * Math.PI); else delete pops[i];
      bubble(px(i), py(i), grid[i], s);
    }
    fx.forEach(function (f) {
      var p = Math.min(1, (now - f.t0) / f.dur);
      if (f.kind === "join") bubble(f.x + (f.tx - f.x) * p, f.y + (f.ty - f.y) * p, f.n, 1 - 0.4 * p, 1 - 0.5 * p);
      else bubble(f.x, f.y + 260 * p * p, f.n, 1, 1 - p);
    });
    // Cannon: barrel along the aim, the bubble to shoot, then the one after it.
    var ax = Math.cos(aim), ay = -Math.sin(aim);
    ctx.lineCap = "round"; ctx.strokeStyle = colors.line; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(CX + ax * 40, CY + ay * 40); ctx.stroke();
    ctx.beginPath(); ctx.arc(CX, CY, R + 6, 0, 6.2832); ctx.fillStyle = colors.line; ctx.fill();
    if (!ball && !over) bubble(CX, CY, cur, 1);
    bubble(CX + 70, CY + 8, next, 0.62, 0.9);
    // Shots left before the ceiling comes down.
    for (i = 0; i < MISSES; i++) {
      ctx.beginPath(); ctx.arc(16 + i * 13, CY + 8, 4, 0, 6.2832);
      if (i < MISSES - misses) { ctx.fillStyle = colors.primary; ctx.fill(); } else { ctx.strokeStyle = colors.muted; ctx.lineWidth = 1.2; ctx.stroke(); }
    }
    if (ball) bubble(ball.x, ball.y, ball.n, 1);
    if (over) { ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.fillRect(0, 0, W, H); }
  }
  function tick(now) {
    raf = 0;
    var dt = Math.min(0.05, (now - (prev || now)) / 1000); prev = now;
    if (ball) {
      var left = SPEED * dt;
      while (left > 0 && ball) {
        var to = ball.pts[ball.seg + 1], dx = to[0] - ball.x, dy = to[1] - ball.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d <= left) {
          ball.x = to[0]; ball.y = to[1]; left -= d; ball.seg++;
          if (ball.seg >= ball.pts.length - 1) { var b = ball; ball = null; land(b.cell, b.n); }
        } else { ball.x += dx / d * left; ball.y += dy / d * left; left = 0; }
      }
    }
    fx = fx.filter(function (f) { return now - f.t0 < f.dur; });
    draw(now);
    // A pop whose bubble has since merged or fallen is over: without this the loop never rests.
    Object.keys(pops).forEach(function (k) { if (!grid[k]) delete pops[k]; });
    if (raf) return; // landing already asked for the next frame
    if (!win.hidden && (ball || fx.length || Object.keys(pops).length)) raf = window.requestAnimationFrame(tick); else prev = 0;
  }
  function kick() { if (!raf && !win.hidden) raf = window.requestAnimationFrame(tick); }
  function retrace() { guide = started && !over ? trace(aim) : null; }
  function fit() {
    var w = cv.clientWidth; if (!w) return;
    var dpr = Math.min(3, window.devicePixelRatio || 1), px = Math.round(w * dpr);
    if (cv.width !== px) { cv.width = px; cv.height = Math.round(px * H / W); if (started) draw(performance.now()); } // resizing clears a canvas: paint it again at once
    var cs = window.getComputedStyle(cv);
    function v(name, fallback) { var s = cs.getPropertyValue(name).trim(); return s || fallback; }
    colors = { bg: v("--surface-2", colors.bg), line: v("--border-strong", colors.line), ink: v("--ink", colors.ink), muted: v("--muted", colors.muted), primary: v("--primary", colors.primary) };
    kick();
  }
  function hud() {
    $("bsScore").textContent = score;
    $("bsBest").textContent = best;
    $("bsStatus").textContent = over ? tr("bs_lost") : reached ? tr("bs_won") : "";
  }

  /* ---- Input: the pointer aims, releasing it shoots; arrows and space on the keyboard. */
  function aimAt(e) {
    var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    aim = Math.min(MAX_A, Math.max(MIN_A, Math.atan2(CY - Math.min(y, CY - 6), x - CX)));
    retrace(); kick();
  }
  var down = false;
  cv.addEventListener("pointermove", aimAt);
  cv.addEventListener("pointerdown", function (e) { if (e.button !== 0) return; down = true; cv.focus({ preventScroll: true }); aimAt(e); });
  cv.addEventListener("pointerup", function (e) { if (!down) return; down = false; aimAt(e); fire(); });
  cv.addEventListener("pointercancel", function () { down = false; });
  cv.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var step = e.shiftKey ? 0.14 : 0.035;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "q") aim = Math.min(MAX_A, aim + step);
    else if (e.key === "ArrowRight" || e.key === "d") aim = Math.max(MIN_A, aim - step);
    else if (e.key === " " || e.key === "Enter" || e.key === "ArrowUp") { e.preventDefault(); fire(); return; }
    else return;
    e.preventDefault(); retrace(); kick();
  });

  window.deskWindow(win, dockBtn, function () { fit(); if (!started) newGame(); cv.focus({ preventScroll: true }); kick(); });
  $("bsNew").addEventListener("click", function () { newGame(); cv.focus({ preventScroll: true }); });
  if (window.ResizeObserver) new ResizeObserver(fit).observe(cv); else window.addEventListener("resize", fit);
  if (window.MutationObserver) new MutationObserver(function () { fit(); if (started) hud(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });

  // For the automated check only: the board as numbers, and a shot at a given angle.
  cv.snapshot = function () {
    return { grid: grid.slice(), shift: shift, cols: COLS, rows: ROWS, score: score, misses: misses, over: over, reached: reached, busy: busy || !!ball, cur: cur, next: next, last: last, w: W, h: H, d: D };
  };
  cv.probe = function (a) { return trace(a).cell; };
  cv.fireAt = function (a) { aim = a; retrace(); fire(); };
})();
