/* compact.sh: a slide-and-merge puzzle in its own desktop window (window handling:
   desktop.js). Blocks are storage units: two equal ones merge into the next unit,
   from b up to YB. Every tenth move drops a conflict (✕) instead of a block: it
   slides, never merges, and is resolved by merging two blocks right next to it. */
(function () {
  "use strict";
  var win = document.getElementById("compactWin");
  var board = document.getElementById("compactBoard");
  var dockBtn = document.getElementById("dockCompact");
  if (!win || !board || !dockBtn || !window.deskWindow) return;

  var N = 4, UNITS = ["", "b", "B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"], TOP = 10, CONFLICT = -1;
  var cells = [], score = 0, best = 0, moves = 0, reached = false, over = false, started = false;

  function $(id) { return document.getElementById(id); }
  function tr(key) {
    var ui = window.SITE && window.SITE.ui, lang = document.documentElement.lang;
    return (ui && ((ui[lang] && ui[lang][key]) || (ui.en && ui.en[key]))) || key;
  }
  try { best = +localStorage.getItem("compactBest") || 0; } catch (e) { /* private mode */ }

  function empties() { var out = []; for (var i = 0; i < N * N; i++) if (!cells[i]) out.push(i); return out; }
  function spawn(conflict) {
    var free = empties();
    if (!free.length) return -1;
    var at = free[Math.floor(Math.random() * free.length)];
    cells[at] = conflict ? CONFLICT : (Math.random() < 0.9 ? 1 : 2);
    return at;
  }
  function newGame() {
    cells = []; for (var i = 0; i < N * N; i++) cells.push(0);
    score = 0; moves = 0; reached = false; over = false; started = true;
    draw([spawn(false), spawn(false)], []);
  }

  // Index of the k-th cell of line `line` when sliding towards `dir` (0 up, 1 right, 2 down, 3 left).
  function at(dir, line, k) {
    if (dir === 3) return line * N + k;
    if (dir === 1) return line * N + (N - 1 - k);
    if (dir === 0) return k * N + line;
    return (N - 1 - k) * N + line;
  }
  function slide(dir, grid) {
    var changed = false, merged = [], gained = 0;
    for (var line = 0; line < N; line++) {
      var vals = [], k;
      for (k = 0; k < N; k++) if (grid[at(dir, line, k)]) vals.push(grid[at(dir, line, k)]);
      var out = [], mergedAt = [];
      for (k = 0; k < vals.length; k++) {
        if (vals[k] > 0 && vals[k] < TOP && vals[k] === vals[k + 1]) { out.push(vals[k] + 1); mergedAt.push(out.length - 1); gained += Math.pow(2, vals[k] + 1); k++; }
        else out.push(vals[k]);
      }
      for (k = 0; k < N; k++) {
        var v = out[k] || 0, idx = at(dir, line, k);
        if (grid[idx] !== v) changed = true;
        grid[idx] = v;
      }
      mergedAt.forEach(function (m) { merged.push(at(dir, line, m)); });
    }
    return { changed: changed, merged: merged, gained: gained };
  }
  function canMove() {
    for (var d = 0; d < 4; d++) if (slide(d, cells.slice()).changed) return true;
    return false;
  }
  function neighbours(i) {
    var x = i % N, y = Math.floor(i / N), out = [];
    if (y > 0) out.push(i - N); if (y < N - 1) out.push(i + N);
    if (x > 0) out.push(i - 1); if (x < N - 1) out.push(i + 1);
    return out;
  }

  function move(dir) {
    if (over || !started) return;
    var res = slide(dir, cells);
    if (!res.changed) return;
    moves++; score += res.gained;
    // A merge right next to a conflict resolves it.
    res.merged.forEach(function (m) { neighbours(m).forEach(function (n) { if (cells[n] === CONFLICT) { cells[n] = 0; score += 8; } }); });
    var conflicts = cells.filter(function (c) { return c === CONFLICT; }).length;
    var fresh = spawn(moves % 10 === 0 && conflicts < 2);
    if (score > best) { best = score; try { localStorage.setItem("compactBest", String(best)); } catch (e) { /* private mode */ } }
    if (!reached && cells.indexOf(TOP) >= 0) reached = true;
    over = !canMove();
    draw([fresh], res.merged);
  }

  function draw(fresh, merged) {
    var html = "";
    for (var i = 0; i < N * N; i++) {
      var c = cells[i], cls = "cp-cell" + (fresh.indexOf(i) >= 0 ? " is-new" : "") + (merged.indexOf(i) >= 0 && c ? " is-merged" : "");
      html += '<div class="' + cls + '"' + (c ? ' data-l="' + (c === CONFLICT ? "x" : c) + '"' : "") + ">" + (c === CONFLICT ? "✕" : UNITS[c] || "") + "</div>";
    }
    board.innerHTML = html;
    $("compactScore").textContent = score;
    $("compactBest").textContent = best;
    status();
  }
  function status() { $("compactStatus").textContent = over ? tr("compact_lost") : reached ? tr("compact_won") : ""; }

  var KEYS = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3, w: 0, d: 1, s: 2, a: 3, z: 0, q: 3 };
  board.addEventListener("keydown", function (e) {
    var dir = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (dir === undefined || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault(); // arrows play the board, they do not scroll the page
    move(dir);
  });
  // Mouse or touch: drag across the board.
  var swipe = null;
  board.addEventListener("pointerdown", function (e) { swipe = { x: e.clientX, y: e.clientY }; board.focus({ preventScroll: true }); });
  board.addEventListener("pointerup", function (e) {
    if (!swipe) return;
    var dx = e.clientX - swipe.x, dy = e.clientY - swipe.y; swipe = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0));
  });
  board.addEventListener("pointercancel", function () { swipe = null; });

  window.deskWindow(win, dockBtn, function () { if (!started) newGame(); board.focus({ preventScroll: true }); });
  $("compactNew").addEventListener("click", function () { newGame(); board.focus({ preventScroll: true }); });
  if (window.MutationObserver) new MutationObserver(function () { if (started) status(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  // For the automated check only: the board as numbers.
  board.snapshot = function () { return { cells: cells.slice(), score: score, moves: moves, over: over, reached: reached }; };
})();
