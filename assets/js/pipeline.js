/* pipeline.sh: a small puzzle in its own desktop window. A board is a random
   spanning tree over the grid, so it always has a solution; every piece is then
   rotated. The player rotates pieces until all of them reach the source. */
(function () {
  "use strict";
  var win = document.getElementById("gameWin");
  var grid = document.getElementById("gameGrid");
  var dockBtn = document.getElementById("dockGame");
  if (!win || !grid || !dockBtn) return;

  var N = 6, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]; // bits: 1 north, 2 east, 4 south, 8 west
  var tiles = [], source = 0, moves = 0, won = false, placed = false;

  function $(id) { return document.getElementById(id); }
  function tr(key) {
    var ui = window.SITE && window.SITE.ui;
    var lang = document.documentElement.lang;
    return (ui && ((ui[lang] && ui[lang][key]) || (ui.en && ui.en[key]))) || key;
  }
  function turned(mask, rot) { rot = ((rot % 4) + 4) % 4; return ((mask << rot) | (mask >> (4 - rot))) & 15; }
  function current(t) { return turned(t.base, t.rot); }

  function newBoard() {
    var i, seen = [], stack;
    tiles = [];
    for (i = 0; i < N * N; i++) tiles.push({ base: 0, rot: 0, turns: 0 });
    source = Math.floor(N / 2) * N + Math.floor(N / 2);
    seen[source] = true;
    stack = [source];
    while (stack.length) {
      // Mostly depth-first with some branching, so boards have both runs and forks.
      var at = Math.random() < 0.72 ? stack[stack.length - 1] : stack[Math.floor(Math.random() * stack.length)];
      var x = at % N, y = Math.floor(at / N), options = [];
      for (var d = 0; d < 4; d++) {
        var nx = x + DX[d], ny = y + DY[d];
        if (nx >= 0 && ny >= 0 && nx < N && ny < N && !seen[ny * N + nx]) options.push(d);
      }
      if (!options.length) { stack.splice(stack.indexOf(at), 1); continue; }
      var dir = options[Math.floor(Math.random() * options.length)];
      var next = (y + DY[dir]) * N + x + DX[dir];
      tiles[at].base |= 1 << dir;
      tiles[next].base |= 1 << ((dir + 2) % 4);
      seen[next] = true;
      stack.push(next);
    }
    // Store each piece already rotated: data-left is how many turns solve it.
    tiles.forEach(function (t) { t.rot = Math.floor(Math.random() * 4); t.turns = t.rot; });
    moves = 0; won = false;
    if (countLinked() === N * N) tiles[0].rot = tiles[0].turns = (tiles[0].rot + 1) % 4;
    draw();
  }

  function linkedSet() {
    var lit = [], queue = [source];
    lit[source] = true;
    while (queue.length) {
      var at = queue.shift(), x = at % N, y = Math.floor(at / N), mask = current(tiles[at]);
      for (var d = 0; d < 4; d++) {
        if (!(mask & (1 << d))) continue;
        var nx = x + DX[d], ny = y + DY[d];
        if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
        var n = ny * N + nx;
        if (!lit[n] && (current(tiles[n]) & (1 << ((d + 2) % 4)))) { lit[n] = true; queue.push(n); }
      }
    }
    return lit;
  }
  function countLinked() { var lit = linkedSet(), c = 0; for (var i = 0; i < N * N; i++) if (lit[i]) c++; return c; }

  function tileSvg(t, isSource) {
    var ends = [[50, 0], [100, 50], [50, 100], [0, 50]], body = "", arms = 0;
    for (var d = 0; d < 4; d++) if (t.base & (1 << d)) { arms++; body += '<line x1="50" y1="50" x2="' + ends[d][0] + '" y2="' + ends[d][1] + '"/>'; }
    if (isSource) body += '<rect x="28" y="28" width="44" height="44" rx="6" fill="currentColor" stroke="none"/>';
    else if (arms === 1) body += '<circle cx="50" cy="50" r="15" fill="currentColor" stroke="none"/>';
    return '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round" aria-hidden="true" focusable="false" style="transform: rotate(' + (t.turns * 90) + 'deg)">' + body + "</svg>";
  }
  function describe(i) {
    var names = ["N", "E", "S", "W"], mask = current(tiles[i]), out = [];
    for (var d = 0; d < 4; d++) if (mask & (1 << d)) out.push(names[d]);
    return (Math.floor(i / N) + 1) + "," + (i % N + 1) + ": " + out.join(" ");
  }

  function draw() {
    var html = "";
    for (var i = 0; i < N * N; i++) {
      html += '<button type="button" class="game-tile' + (i === source ? " is-source" : "") + '" data-i="' + i + '" tabindex="' + (i === source ? 0 : -1) + '">' + tileSvg(tiles[i], i === source) + "</button>";
    }
    grid.innerHTML = html;
    update();
  }
  function update() {
    var lit = linkedSet(), count = 0, nodes = grid.children;
    for (var i = 0; i < N * N; i++) {
      if (lit[i]) count++;
      nodes[i].classList.toggle("is-lit", !!lit[i] && i !== source);
      nodes[i].setAttribute("aria-label", describe(i));
      nodes[i].setAttribute("data-left", (4 - (((tiles[i].rot % 4) + 4) % 4)) % 4);
    }
    won = count === N * N;
    grid.classList.toggle("is-won", won);
    $("gameLinked").textContent = count + "/" + (N * N);
    $("gameMoves").textContent = moves;
    $("gameStatus").textContent = won ? tr("game_won").replace("{n}", moves) : "";
  }
  function rotate(i, back) {
    if (won) return;
    var t = tiles[i], step = back ? -1 : 1;
    t.rot = (t.rot + step + 4) % 4;
    t.turns += step;
    moves++;
    grid.children[i].firstChild.style.transform = "rotate(" + (t.turns * 90) + "deg)";
    update();
  }
  function focusTile(i) {
    for (var k = 0; k < grid.children.length; k++) grid.children[k].tabIndex = k === i ? 0 : -1;
    grid.children[i].focus({ preventScroll: true });
  }

  grid.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".game-tile");
    if (b) { rotate(+b.getAttribute("data-i"), e.shiftKey); focusTile(+b.getAttribute("data-i")); }
  });
  grid.addEventListener("contextmenu", function (e) {
    var b = e.target.closest && e.target.closest(".game-tile");
    if (b) { e.preventDefault(); rotate(+b.getAttribute("data-i"), true); }
  });
  grid.addEventListener("keydown", function (e) {
    var b = e.target.closest && e.target.closest(".game-tile");
    if (!b) return;
    var i = +b.getAttribute("data-i"), x = i % N, y = Math.floor(i / N);
    var move = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (!move) return;
    e.preventDefault(); // arrows move inside the board, they do not scroll the page
    var nx = Math.min(N - 1, Math.max(0, x + move[0])), ny = Math.min(N - 1, Math.max(0, y + move[1]));
    focusTile(ny * N + nx);
  });

  /* ---- The window: open from the dock, drag by the title bar, Escape closes ---- */
  function place(x, y) {
    var w = win.offsetWidth, h = win.offsetHeight;
    x = Math.min(window.innerWidth - w - 8, Math.max(72, x));
    y = Math.min(window.innerHeight - h - 8, Math.max(64, y));
    win.style.left = x + "px"; win.style.top = Math.max(64, y) + "px";
  }
  function openWin() {
    if (!win.hidden) { focusTile(source); return; }
    win.hidden = false;
    dockBtn.classList.add("is-running");
    if (!tiles.length) newBoard();
    if (!placed) { placed = true; place(window.innerWidth - win.offsetWidth - 56, 104); }
    else place(win.offsetLeft, win.offsetTop);
    focusTile(source);
  }
  function closeWin() {
    if (win.hidden) return;
    win.hidden = true;
    dockBtn.classList.remove("is-running");
    dockBtn.focus({ preventScroll: true });
  }
  dockBtn.addEventListener("click", function () { if (win.hidden) openWin(); else closeWin(); });
  $("gameClose").addEventListener("click", closeWin);
  $("gameNew").addEventListener("click", function () { newBoard(); focusTile(source); });
  win.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); closeWin(); } });
  window.addEventListener("resize", function () { if (!win.hidden && win.offsetWidth) place(win.offsetLeft, win.offsetTop); });

  var bar = $("gameWinBar"), drag = null;
  bar.addEventListener("pointerdown", function (e) {
    if (e.button !== 0 || (e.target.closest && e.target.closest("button"))) return;
    drag = { dx: e.clientX - win.offsetLeft, dy: e.clientY - win.offsetTop };
    bar.setPointerCapture(e.pointerId);
    bar.classList.add("is-dragging");
  });
  bar.addEventListener("pointermove", function (e) { if (drag) place(e.clientX - drag.dx, e.clientY - drag.dy); });
  var drop = function () { drag = null; bar.classList.remove("is-dragging"); };
  bar.addEventListener("pointerup", drop);
  bar.addEventListener("pointercancel", drop);

  // Side edges: drag to make the window (and the board with it) narrower or wider.
  Array.prototype.forEach.call(win.querySelectorAll(".win-edge"), function (edge) {
    var from = null;
    edge.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      from = { x: e.clientX, w: win.offsetWidth, left: win.offsetLeft };
      edge.setPointerCapture(e.pointerId); edge.classList.add("is-dragging"); e.preventDefault();
    });
    edge.addEventListener("pointermove", function (e) {
      if (!from) return;
      var delta = e.clientX - from.x, leftEdge = edge.getAttribute("data-edge") === "l";
      var width = Math.min(640, Math.max(300, from.w + (leftEdge ? -delta : delta)));
      win.style.width = width + "px";
      if (leftEdge) win.style.left = (from.left + from.w - width) + "px";
    });
    var end = function () { if (!from) return; from = null; edge.classList.remove("is-dragging"); place(win.offsetLeft, win.offsetTop); };
    edge.addEventListener("pointerup", end);
    edge.addEventListener("pointercancel", end);
  });

  // The status line is translated text: rewrite it when the language changes.
  if (window.MutationObserver) new MutationObserver(function () { if (tiles.length) update(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
