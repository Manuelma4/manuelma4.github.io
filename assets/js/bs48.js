/* bs48.sh: Bubble Shooter 2048 in its own desktop window (window handling: desktop.js).
   A browser version of the Processing game BS48: a cannon shoots numbered bubbles into
   a staggered board; bubbles of the same number that touch merge into a higher power of
   two, chains included. Difficulty sets the rescue threshold, the number of misses
   before the ceiling drops and the odds of drawing an exposed value. The guide on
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
  var STEP = 3, TOUCH = D * 0.86, SPEED = 1150, TOP = 11;
  var levels = {
    easy:   { misses: 7, rescue: 32,  assist: 0.85 },
    normal: { misses: 5, rescue: 64,  assist: 0.70 },
    hard:   { misses: 4, rescue: 128, assist: 0.55 }
  };
  var selector = $("bsDifficulty"), level = "normal";
  try {
    var savedLevel = localStorage.getItem("bs48Difficulty");
    if (Object.prototype.hasOwnProperty.call(levels, savedLevel)) level = savedLevel;
  } catch (e) { /* private mode */ }
  var rules = levels[level];
  function selectLevel() { selector.querySelector('input[value="' + level + '"]').checked = true; }
  selectLevel();
  var MIN_A = 0.16, MAX_A = Math.PI - 0.16;
  var FILL = ["", "#e9e3d2", "#f3c969", "#f0935b", "#e2625d", "#c64f90", "#8b5fd1", "#4f7ce0", "#34a5c8", "#30b790", "#86c24c", "#f6f5f1"];
  var INK = ["", "#1c282c", "#1c282c", "#1c282c", "#fff", "#fff", "#fff", "#fff", "#10262e", "#0f2a22", "#182a0c", "#1c282c"];

  var grid = [], shift = 0, score = 0, misses = 0, over = false, reached = false, started = false;
  var cur = 1, next = 1, aim = Math.PI / 2, ball = null, busy = false, fx = [], pops = {}, raf = 0, prev = 0, guide = null, last = null;
  var colors = { bg: "#11181c", line: "#33424a", ink: "#e6ecee", muted: "#7f8f96", primary: "#5cc4b8" };
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(id) { return document.getElementById(id); }
  function tr(key) {
    var ui = window.SITE && window.SITE.ui, lang = document.documentElement.lang;
    return (ui && ((ui[lang] && ui[lang][key]) || (ui.en && ui.en[key]))) || key;
  }
  function showRules() {
    $("bsCeiling").textContent = tr("bs_ceiling").replace("{misses}", rules.misses);
    $("bsRescue").textContent = tr("bs_rescue").replace("{rescue}", rules.rescue);
  }

  /* ---- Sound: off until asked for. A few short tones made on the spot, no audio files;
     the audio context is only created by the first sound, which follows a click or a key. */
  var soundOn = false, audio = null;
  try { soundOn = localStorage.getItem("bs48Sound") === "1"; } catch (e) { /* private mode */ }
  function beep(freq, dur, to, type, vol, wait) {
    if (!soundOn) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audio) audio = new AC();
      if (audio.state === "suspended") audio.resume();
      var t = audio.currentTime + (wait || 0), o = audio.createOscillator(), g = audio.createGain();
      o.type = type || "sine"; o.frequency.setValueAtTime(freq, t);
      if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) { /* no audio here: the game stays silent */ }
  }
  function setSound(on) {
    soundOn = !!on;
    var b = $("bsSound"); if (b) b.setAttribute("aria-pressed", soundOn ? "true" : "false");
  }
  window.bsSound = setSound;

  /* ---- Separate records per level. Normal keeps the original browser keys. */
  var records = {}, peak = 0, logged = false;
  function recordKey(key) { return level === "normal" ? key : key + "." + level; }
  function loadRecords() {
    if (records[level]) return records[level];
    var entry = { best: 0, scores: [] };
    try {
      entry.best = +localStorage.getItem(recordKey("bs48Best")) || 0;
      var kept = JSON.parse(localStorage.getItem(recordKey("bs48Scores")));
      if (Array.isArray(kept)) entry.scores = kept.filter(function (s) { return s && isFinite(s.s) && s.s > 0; }).slice(0, 5);
    } catch (e) { /* private mode, or not JSON */ }
    if (!entry.scores.length && entry.best > 0) entry.scores.push({ s: entry.best, d: "", t: 0 });
    records[level] = entry;
    return entry;
  }
  var record = loadRecords();
  function logGame() {
    if (logged || score <= 0) return;
    logged = true;
    var d = new Date(), iso = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    record.scores.push({ s: score, d: iso, t: peak ? Math.pow(2, peak) : 0 });
    record.scores.sort(function (a, b) { return b.s - a.s; });
    record.scores = record.scores.slice(0, 5);
    try { localStorage.setItem(recordKey("bs48Scores"), JSON.stringify(record.scores)); } catch (e) { /* private mode */ }
    showScores();
  }
  function showScores() {
    var list = $("bsScoreList"); if (!list) return;
    list.textContent = "";
    if (!record.scores.length) { var none = document.createElement("li"); none.className = "is-none"; none.textContent = tr("bs_noscores"); list.appendChild(none); return; }
    record.scores.forEach(function (s) {
      var li = document.createElement("li"), b = document.createElement("b"), when = "";
      b.textContent = s.s;
      if (/^\d{4}-\d{2}-\d{2}$/.test(s.d || "")) {
        try { when = new Intl.DateTimeFormat(document.documentElement.lang || "en", { day: "numeric", month: "short", year: "numeric" }).format(new Date(+s.d.slice(0, 4), +s.d.slice(5, 7) - 1, +s.d.slice(8, 10))); } catch (e) { when = s.d; }
      }
      li.appendChild(b); li.appendChild(document.createTextNode((s.t ? "  ·  " + s.t : "") + (when ? "  ·  " + when : "")));
      list.appendChild(li);
    });
  }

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
  // Exponents for 2, 2, 4, 4, 8, 8, 16, 32. Only a merge can create 64 or more.
  var supply = [1, 1, 2, 2, 3, 3, 4, 5], shots = [];
  function drawFrom(bag) { return bag.splice(Math.floor(Math.random() * bag.length), 1)[0]; }
  function pick() {
    if (!shots.length) shots = supply.slice();
    // Assistance can change the order, never the contents of the next eight shots.
    if (Math.random() >= rules.assist) return drawFrom(shots);
    var seen = [];
    for (var c = 0; c < COLS; c++) {
      var i = (ROWS - 1) * COLS + c;
      while (i >= 0 && !grid[i]) i -= COLS;
      if (i >= 0 && shots.indexOf(grid[i]) >= 0 && seen.indexOf(grid[i]) < 0) seen.push(grid[i]);
    }
    if (seen.length) {
      var value = drawFrom(seen);
      shots.splice(shots.indexOf(value), 1);
      return value;
    }
    return drawFrom(shots);
  }
  function addRow() {
    var row = supply.slice(), i;
    shift ^= 1;
    for (i = ROWS * COLS - 1; i >= COLS; i--) grid[i] = grid[i - COLS];
    for (i = 0; i < COLS; i++) grid[i] = drawFrom(row);
    var moved = {}; Object.keys(pops).forEach(function (k) { moved[+k + COLS] = pops[k]; }); pops = moved;
  }
  // Breadth first from the impact, even for a preview where i is still empty.
  function cluster(i, n) {
    var seen = [i];
    for (var j = 0; j < seen.length; j++) neigh(seen[j]).forEach(function (m) {
      if (grid[m] === n && seen.indexOf(m) < 0) seen.push(m);
    });
    // Only a power of two can become a single bubble. Leave the surplus in place.
    seen.length = Math.pow(2, Math.floor(Math.log2(seen.length)));
    return seen;
  }
  function losesOnMiss(cell) {
    if (cell >= LIMIT * COLS) return true;
    return misses + 1 >= rules.misses && (cell >= (LIMIT - 1) * COLS || grid.slice((LIMIT - 1) * COLS).some(Boolean));
  }
  function supported() {
    var held = [], todo = [];
    for (var i = 0; i < COLS; i++) if (grid[i]) { held[i] = true; todo.push(i); }
    while (todo.length) neigh(todo.pop()).forEach(function (m) {
      if (grid[m] && !held[m]) { held[m] = true; todo.push(m); }
    });
    return held;
  }
  function later(fn, ms) { if (calm || !ms) fn(); else window.setTimeout(fn, ms); }

  var game = 0; // a new board cancels the merges still queued for the old one
  function newGame(nextLevel) {
    logGame(); // a board left half way still counts
    if (nextLevel && nextLevel !== level) {
      level = nextLevel;
      rules = levels[level];
      record = loadRecords();
      try { localStorage.setItem("bs48Difficulty", level); } catch (e) { /* private mode */ }
    }
    selectLevel(); selector.disabled = false;
    showRules(); showScores();
    game++; peak = 0; logged = false;
    grid = []; for (var i = 0; i < ROWS * COLS; i++) grid.push(0);
    shift = 0; score = 0; misses = 0; over = false; reached = false; started = true; ball = null; busy = false; fx = []; pops = {}; last = null;
    for (i = 0; i < 4 * COLS; i++) grid[i] = 1 + Math.floor(Math.random() * 3);
    shots = [];
    cur = pick(); next = pick();
    hud(); retrace(); kick();
  }
  function fire() {
    if (!started || over || busy || ball) return;
    var t = guide || trace(aim);
    if (t.cell < 0) return;
    ball = { pts: t.pts, seg: 0, x: CX, y: CY, n: cur, cell: t.cell };
    last = { x: t.x, y: t.y, cell: t.cell, dist: t.dist, cx: px(t.cell), cy: py(t.cell) };
    busy = true; guide = null; selector.disabled = true;
    beep(300, 0.09, 520, "triangle", 0.05);
    if (calm) { ball = null; land(t.cell, cur); } else kick();
  }
  function land(i, n) {
    grid[i] = n; if (!calm) pops[i] = performance.now();
    settle(i, false);
  }
  // Keep the result attached. Prefer a chain, then a spot that holds up a branch.
  function settle(i, merged) {
    var n = grid[i], group = cluster(i, n);
    if (group.length < 2) { finish(merged); return; }
    var up = n + Math.log2(group.length);
    group.forEach(function (k) { grid[k] = 0; delete pops[k]; });
    var held = supported(), target = i, bestRank = -1;
    group.forEach(function (k) {
      var around = neigh(k);
      if (k >= LIMIT * COLS || (k >= COLS && !around.some(function (m) { return held[m]; }))) return;
      var rank = ROWS - ((k / COLS) | 0);
      around.forEach(function (m) {
        if (grid[m] === up) rank += 100;
        if (grid[m] && !held[m]) rank += 10;
      });
      if (rank > bestRank) { bestRank = rank; target = k; }
    });
    var tx = px(target), ty = py(target), now = performance.now();
    grid[target] = up;
    if (!calm) {
      group.forEach(function (k) { fx.push({ kind: "join", x: px(k), y: py(k), tx: tx, ty: ty, n: n, t0: now, dur: 120 }); });
      pops[target] = now + 110;
      fx.push({ kind: "ring", x: tx, y: ty, n: up, a: Math.random() * 6.28, t0: now + 100, dur: 430 });
      fx.push({ kind: "plus", x: tx, y: ty, v: Math.pow(2, up), t0: now + 60, dur: 760 });
    }
    // Extra links buy room to build high values from small shots.
    if (merged) misses = Math.max(0, misses - (up >= 7 ? 2 : 1));
    score += Math.pow(2, up);
    if (up > peak) peak = up;
    beep(220 * Math.pow(2, up / 6), 0.16, 0, "sine", 0.08, 0.06);
    if (up >= TOP) reached = true;
    hud(); kick();
    var mine = game;
    later(function () { if (mine === game) settle(target, true); }, 170);
  }
  function finish(merged) {
    var held = supported(), i, now = performance.now(), fell = false;
    // Work top down so a rescued bubble always has a free path to a support.
    for (i = 0; i < grid.length; i++) if (grid[i] && !held[i]) {
      if (Math.pow(2, grid[i]) >= rules.rescue) {
        var to = i;
        while (to >= COLS && !grid[to - COLS]) to -= COLS;
        var saved = grid[i];
        grid[i] = 0; grid[to] = saved;
        if (!calm) {
          fx.push({ kind: "rise", x: px(i), y: py(i), tx: px(to), ty: py(to), n: saved, t0: now, dur: 240 });
          pops[to] = now + 240;
        }
        continue;
      }
      fell = true;
      if (!calm) fx.push({ kind: "fall", x: px(i), y: py(i), vx: (Math.random() - 0.5) * 36, n: grid[i], t0: now, dur: 560 });
      score += Math.pow(2, grid[i]); grid[i] = 0;
    }
    if (fell) beep(190, 0.22, 90, "sine", 0.07);
    // Check before shifting: a shot already over the line must not scroll off the grid.
    over = grid.slice(LIMIT * COLS).some(Boolean);
    if (!over && !merged && ++misses >= rules.misses) {
      misses = 0; addRow();
      over = grid.slice(LIMIT * COLS).some(Boolean);
    }
    if (score > record.best) {
      record.best = score;
      try { localStorage.setItem(recordKey("bs48Best"), String(score)); } catch (e) { /* private mode */ }
    }
    if (over) { beep(330, 0.5, 110, "triangle", 0.07); logGame(); }
    cur = next; next = pick(); busy = false; selector.disabled = false;
    hud(); retrace(); kick();
  }

  /* ---- Drawing: bubbles with some volume, a ghost where the shot will stay, a ring and
     the points going up when bubbles merge. Everything is drawn only while something
     moves; a still board costs nothing. */
  function tone(hex, k) { // k > 0 towards white, k < 0 towards black
    var v = parseInt(hex.slice(1), 16), r = v >> 16, g = (v >> 8) & 255, b = v & 255, t = k > 0 ? 255 : 0, a = Math.abs(k);
    return "rgb(" + Math.round(r + (t - r) * a) + "," + Math.round(g + (t - g) * a) + "," + Math.round(b + (t - b) * a) + ")";
  }
  var LIGHT = FILL.map(function (c) { return c ? tone(c, 0.42) : ""; }), DEEP = FILL.map(function (c) { return c ? tone(c, -0.24) : ""; });
  var FONT = "px ui-monospace, 'JetBrains Mono', Menlo, Consolas, monospace";
  function shadow(x, y, scale) {
    var r = (R - 1) * (scale || 1);
    ctx.beginPath(); ctx.ellipse(x + 0.6, y + r * 0.2, r * 0.97, r * 0.93, 0, 0, 6.2832); ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fill();
  }
  function bubble(x, y, n, scale, alpha) {
    var m = Math.min(n, TOP), s = scale || 1, r = (R - 1) * s;
    ctx.globalAlpha = alpha === undefined ? 1 : alpha;
    var g = ctx.createRadialGradient(x - r * 0.34, y - r * 0.4, r * 0.08, x, y, r);
    g.addColorStop(0, LIGHT[m]); g.addColorStop(0.5, FILL[m]); g.addColorStop(1, DEEP[m]);
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(0,0,0,.24)"; ctx.stroke();
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(x, y, r - 1.8, 3.45, 5.05); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1.5 * s; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 0.44, r * 0.3, r * 0.15, -0.55, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255,.36)"; ctx.fill();
    if (n >= TOP) { ctx.beginPath(); ctx.arc(x, y, r - 3.2, 0, 6.2832); ctx.strokeStyle = colors.primary; ctx.lineWidth = 2; ctx.stroke(); }
    var label = String(Math.pow(2, n));
    ctx.fillStyle = INK[m];
    ctx.font = "800 " + (label.length > 3 ? 11.5 : label.length > 2 ? 13.5 : 16.5) * s + FONT;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(label, x, y + 1);
    ctx.globalAlpha = 1;
  }
  function fitText(text, weight, size, max) {
    do { ctx.font = weight + " " + size + FONT; size -= 1; } while (size > 9 && ctx.measureText(text).width > max);
  }
  function draw(now) {
    var k = cv.width / W, i, g;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.fillStyle = colors.bg; ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(CX, CY, 0, CX, CY, H); g.addColorStop(0, "rgba(44,162,152,.13)"); g.addColorStop(1, "rgba(44,162,152,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = colors.muted; ctx.globalAlpha = 0.19;
    for (i = 0; i < LIMIT * COLS; i++) if (!grid[i]) {
      ctx.beginPath(); ctx.arc(px(i), py(i), 1.4, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // The line the board must not cross: it warms up when the bubbles come near.
    var ly = R + (LIMIT - 0.5) * RH, near = false;
    for (i = (LIMIT - 2) * COLS; i < grid.length; i++) if (grid[i]) near = true;
    g = ctx.createLinearGradient(0, ly, 0, H); g.addColorStop(0, "rgba(201,88,77," + (near ? 0.2 : 0.05) + ")"); g.addColorStop(1, "rgba(201,88,77,0)");
    ctx.fillStyle = g; ctx.fillRect(0, ly, W, H - ly);
    ctx.setLineDash([6, 5]); ctx.strokeStyle = near ? "#e0685c" : "#c9584d"; ctx.lineWidth = near ? 2 : 1.5; ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(W, ly); ctx.stroke(); ctx.setLineDash([]);
    // Guide: beads along the flight, fading, and a ghost of the bubble where it will stay.
    if (guide && !ball && !busy && !over) {
      var gap = 13, carry = gap, total = 0, n;
      ctx.fillStyle = FILL[Math.min(cur, TOP)];
      for (n = 1; n < guide.pts.length; n++) {
        var a = guide.pts[n - 1], b = guide.pts[n], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy), at = carry;
        for (; at < len; at += gap) {
          var far = (total + at) / 420;
          ctx.globalAlpha = Math.max(0.45, 0.9 - far * 0.5);
          ctx.beginPath(); ctx.arc(a[0] + dx * at / len, a[1] + dy * at / len, 2.3, 0, 6.2832); ctx.fill();
          ctx.strokeStyle = colors.ink; ctx.lineWidth = 0.9; ctx.stroke();
        }
        carry = at - len; total += len;
      }
      ctx.globalAlpha = 1;
      if (guide.cell >= 0) {
        bubble(px(guide.cell), py(guide.cell), cur, 1, 0.52);
        ctx.beginPath(); ctx.arc(px(guide.cell), py(guide.cell), R - 1.5, 0, 6.2832);
        ctx.strokeStyle = guide.danger ? "#e0685c" : colors.primary; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
      }
    }
    for (i = 0; i < grid.length; i++) if (grid[i]) shadow(px(i), py(i), 1);
    for (i = 0; i < grid.length; i++) if (grid[i]) {
      var age = pops[i] === undefined ? 1 : (now - pops[i]) / 180, s = 1;
      if (age < 0) continue;
      if (age < 1 && !calm) s = 1 + 0.18 * Math.sin(age * Math.PI); else delete pops[i];
      bubble(px(i), py(i), grid[i], s);
      if (guide && guide.group.indexOf(i) >= 0) {
        ctx.beginPath(); ctx.arc(px(i), py(i), R - 2, 0, 6.2832);
        ctx.strokeStyle = colors.bg; ctx.lineWidth = 4; ctx.stroke();
        ctx.strokeStyle = colors.primary; ctx.lineWidth = 2; ctx.stroke();
      }
    }
    fx.forEach(function (f) {
      var p = (now - f.t0) / f.dur;
      if (p < 0) { if (f.kind === "ring" || f.kind === "plus") return; p = 0; } // only these start late
      p = Math.min(1, p);
      if (f.kind === "rise") bubble(f.tx + (f.x - f.tx) * (1 - p) * (1 - p), f.ty + (f.y - f.ty) * (1 - p) * (1 - p), f.n);
      else if (f.kind === "join") bubble(f.x + (f.tx - f.x) * p, f.y + (f.ty - f.y) * p, f.n, 1 - 0.4 * p, 1 - 0.5 * p);
      else if (f.kind === "fall") bubble(f.x + f.vx * p, f.y - 26 * p + 300 * p * p, f.n, 1 - 0.15 * p, 1 - p * p);
      else if (f.kind === "ring") {
        var e = 1 - (1 - p) * (1 - p);
        ctx.globalAlpha = 1 - p;
        ctx.beginPath(); ctx.arc(f.x, f.y, R + 22 * e, 0, 6.2832); ctx.strokeStyle = FILL[Math.min(f.n, TOP)]; ctx.lineWidth = 3.5 * (1 - p) + 0.5; ctx.stroke();
        ctx.fillStyle = LIGHT[Math.min(f.n, TOP)];
        for (var q = 0; q < 7; q++) { var an = f.a + q * 0.8976, d = R + 26 * e; ctx.beginPath(); ctx.arc(f.x + Math.cos(an) * d, f.y + Math.sin(an) * d, 2.4 * (1 - p) + 0.4, 0, 6.2832); ctx.fill(); }
        ctx.globalAlpha = 1;
      } else if (f.kind === "plus") {
        ctx.globalAlpha = p < 0.7 ? 1 : (1 - p) / 0.3;
        ctx.font = "800 13" + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        var ty = f.y - R - 6 - 22 * (1 - (1 - p) * (1 - p)), tx = Math.max(22, Math.min(W - 22, f.x));
        ctx.lineWidth = 3; ctx.strokeStyle = colors.bg; ctx.lineJoin = "round"; ctx.strokeText("+" + f.v, tx, ty);
        ctx.fillStyle = colors.ink; ctx.fillText("+" + f.v, tx, ty);
        ctx.globalAlpha = 1;
      }
    });
    // Cannon: a base, the barrel along the aim, the bubble to shoot, then the one after it.
    var ax = Math.cos(aim), ay = -Math.sin(aim);
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(0,0,0,.22)"; ctx.lineWidth = 19; ctx.beginPath(); ctx.moveTo(CX, CY + 2); ctx.lineTo(CX + ax * 41, CY + ay * 41 + 2); ctx.stroke();
    ctx.strokeStyle = colors.line; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(CX + ax * 41, CY + ay * 41); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.16)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(CX - ay * 4.5 + ax * 20, CY + ax * 4.5 + ay * 20); ctx.lineTo(CX - ay * 4.5 + ax * 38, CY + ax * 4.5 + ay * 38); ctx.stroke();
    ctx.beginPath(); ctx.arc(CX, CY, R + 7, 0, 6.2832); ctx.fillStyle = colors.line; ctx.fill();
    ctx.beginPath(); ctx.arc(CX, CY, R + 7, 0, 6.2832); ctx.strokeStyle = colors.primary; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1;
    if (!ball && !over) bubble(CX, CY, cur, 1);
    ctx.fillStyle = colors.ink; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "700 10.5" + FONT;
    ctx.fillText(tr("bs_next").toUpperCase(), W - 55, CY - 21);
    ctx.fillText(tr("bs_margin").toUpperCase(), 55, CY - 21);
    bubble(W - 55, CY + 6, next, 0.82);
    // Shots left before the ceiling comes down.
    for (i = 0; i < rules.misses; i++) {
      ctx.beginPath(); ctx.arc(55 + (i - (rules.misses - 1) / 2) * 13, CY + 6, 4.2, 0, 6.2832);
      if (i < rules.misses - misses) { ctx.fillStyle = misses === rules.misses - 1 ? "#e0685c" : colors.primary; ctx.fill(); } else { ctx.strokeStyle = colors.muted; ctx.lineWidth = 1.2; ctx.stroke(); }
    }
    if (ball) { shadow(ball.x, ball.y, 1); bubble(ball.x, ball.y, ball.n, 1); }
    if (over) {
      g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(8,12,14,.5)"); g.addColorStop(0.5, "rgba(8,12,14,.82)"); g.addColorStop(1, "rgba(8,12,14,.6)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = "#f3c969"; fitText(String(score), 800, 54, W - 40); ctx.fillText(String(score), W / 2, H / 2 - 22);
      ctx.fillStyle = "#e6ecee"; fitText(tr("bs_lost"), 600, 14, W - 36); ctx.fillText(tr("bs_lost"), W / 2, H / 2 + 22);
    }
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
  function retrace() {
    if (!started || over || busy) { guide = null; return; }
    guide = trace(aim);
    guide.group = guide.cell < 0 ? [] : cluster(guide.cell, cur);
    guide.danger = guide.group.length === 1 && losesOnMiss(guide.cell);
    status();
  }
  function fit() {
    var w = cv.clientWidth; if (!w) return;
    var dpr = Math.min(3, window.devicePixelRatio || 1), px = Math.round(w * dpr);
    if (cv.width !== px) { cv.width = px; cv.height = Math.round(px * H / W); if (started) draw(performance.now()); } // resizing clears a canvas: paint it again at once
    var cs = window.getComputedStyle(cv);
    function v(name, fallback) { var s = cs.getPropertyValue(name).trim(); return s || fallback; }
    colors = { bg: v("--surface-2", colors.bg), line: v("--border-strong", colors.line), ink: v("--ink", colors.ink), muted: v("--muted", colors.muted), primary: v("--primary", colors.primary) };
    kick();
  }
  function status() {
    var won = reached && !over && !(guide && guide.danger);
    var label = over ? tr("bs_lost") : won ? tr("bs_won") : guide && guide.danger ? tr("bs_danger") : "";
    var message = $("bsStatus");
    if (message.textContent !== label) {
      message.textContent = label;
      message.classList.toggle("is-won", won);
    }
  }
  function hud() {
    $("bsScore").textContent = score;
    $("bsBest").textContent = record.best;
    status();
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
  var soundBtn = $("bsSound");
  if (soundBtn) soundBtn.addEventListener("click", function () {
    setSound(!soundOn);
    try { localStorage.setItem("bs48Sound", soundOn ? "1" : "0"); } catch (e) { /* private mode */ }
    beep(440, 0.12, 660, "triangle", 0.06);
  });
  setSound(soundOn);
  if (window.MutationObserver) new MutationObserver(function () { showRules(); showScores(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  selector.addEventListener("change", function (e) {
    var choice = e.target.value;
    if (choice === level) return;
    if (busy || (last && !over && !window.confirm(tr("bs_change").replace("{level}", tr("bs_" + choice))))) {
      selectLevel();
      return;
    }
    newGame(choice);
  });
  var panels = win.querySelectorAll(".bs-links button");
  panels.forEach(function (button) {
    button.addEventListener("click", function () {
      panels.forEach(function (item) {
        var open = item === button && item.getAttribute("aria-expanded") !== "true";
        item.setAttribute("aria-expanded", String(open));
        $(item.getAttribute("aria-controls")).hidden = !open;
      });
      button.closest(".bs-info").scrollIntoView({ block: "nearest" });
    });
  });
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
