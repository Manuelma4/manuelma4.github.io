/* pipeline.sh: a small puzzle in its own desktop window (window handling: desktop.js). A board is a random
   spanning tree over the grid, so it always has a solution; every piece is then
   rotated. The player rotates pieces until all of them reach the source. */
(function () {
  "use strict";
  var win = document.getElementById("gameWin");
  var grid = document.getElementById("gameGrid");
  var dockBtn = document.getElementById("dockGame");
  if (!win || !grid || !dockBtn) return;

  var N = 6, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]; // bits: 1 north, 2 east, 4 south, 8 west
  var tiles = [], source = 0, moves = 0, won = false;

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

  if (!window.deskWindow) return;
  window.deskWindow(win, dockBtn, function () { if (!tiles.length) newBoard(); focusTile(source); });
  $("gameNew").addEventListener("click", function () { newBoard(); focusTile(source); });

  // The status line is translated text: rewrite it when the language changes.
  if (window.MutationObserver) new MutationObserver(function () { if (tiles.length) update(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
