const { test, expect } = require("@playwright/test");

test.use({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
test.beforeEach(async ({ page }) => {
  await page.goto("/?lang=es");
  await page.waitForFunction(() => window.deskReady);
  await page.click("#dockBs");
});

// Deal a known opening through the normal reset button. Only the random draws
// are scripted. Every shot travels through the same trace and rules as a click.
async function play(page, board, shots, draws = []) {
  return page.locator("#bsBoard").evaluate((cv, { board, shots, draws }) => {
    const random = Math.random;
    const draw = value => (Math.log2(value) - 0.5) / 3;
    const deck = board.map(draw);
    for (const [value] of shots) deck.push(0.99, draw(value)); // choose from the full pool
    deck.push(...draws);
    Math.random = () => deck.length ? deck.shift() : 0.5;
    try {
      document.getElementById("bsNew").click();
      return shots.map(([value, angle = Math.PI / 2]) => {
        if (2 ** cv.snapshot().cur !== value) throw Error("Unexpected shot");
        cv.fireAt(angle);
        const { grid, score, over, misses, next, shift } = cv.snapshot();
        return { grid: grid.map(n => n ? 2 ** n : 0), score, over, misses, shift, next: 2 ** next,
          status: document.getElementById("bsStatus").textContent };
      });
    } finally { Math.random = random; }
  }, { board, shots, draws });
}

test("bs48: exact sums for two, three, four and five equal bubbles", async ({ page }) => {
  for (const [count, expected] of [[2, [16]], [3, [8, 16]], [4, [32]], [5, [8, 32]]]) {
    const board = Array(32).fill(2).fill(8, 27, 27 + count - 1);
    const [result] = await play(page, board, [[8]]);
    expect(result.grid.filter(v => v >= 8).sort((a, b) => a - b)).toEqual(expected);
    expect(result.score).toBe(expected.at(-1));
    expect(result.grid.reduce((a, b) => a + b)).toBe(board.reduce((a, b) => a + b) + 8);
  }
});

test("bs48: a new 8 can chain into an existing 8", async ({ page }) => {
  const board = Array(32).fill(2);
  board[27] = 4;
  board[28] = 8;
  const [result] = await play(page, board, [[4]]);
  expect(result.grid.filter(v => v > 2)).toEqual([16]);
  expect(result.score).toBe(8 + 16);
});

test("bs48: cutting two rows lifts the 64 without awarding fall points", async ({ page }) => {
  const board = Array(32).fill(2).fill(4, 0, 8).fill(8, 24, 31);
  const [built, cut] = await play(page, board, [[8], [2, 1.05]]);
  expect(built.grid.indexOf(64)).toBeGreaterThanOrEqual(24);
  expect(cut.grid.slice(0, 16)).toContain(64);
  expect(cut.grid.filter(v => v === 64)).toHaveLength(1);
  expect(cut.score).toBe(64 + 32);
});

test("bs48: a 256 unlocks shots of 64 while exposed 2s remain playable", async ({ page }) => {
  const board = Array(32).fill(8);
  board[0] = 2;
  // Reserve an 8, then draw from the new pool or from the exposed edge.
  const [unlocked] = await play(page, board, [[8]], [0.99, 0.99, 0.99, 0.99]);
  const [edge] = await play(page, board, [[8]], [0.99, 0.99, 0, 0]);
  expect(unlocked.grid.filter(Boolean)).toEqual([2, 256]);
  expect(unlocked.next).toBe(64);
  expect(edge.next).toBe(2);
});

test("bs48: the guide warns before a fifth miss pushes a bubble across the line", async ({ page }) => {
  const turns = await play(page, Array(32).fill(2), [[8], [4], [8], [4], [8]]);
  expect(turns[2].status).toBe("");
  expect(turns[3]).toMatchObject({ over: false, misses: 4, status: "Ese tiro termina la partida." });
  expect(turns[4].over).toBe(true);
});

for (const [level, limit, rescue] of [["easy", 7, 32], ["normal", 5, 64], ["hard", 4, 128]]) {
  test(`bs48: ${level} shows the rules and drops the ceiling on miss ${limit}`, async ({ page }) => {
    await page.check(`#bsDifficulty input[value="${level}"]`);
    await expect(page.locator("#bsRules")).toContainText(`cada ${limit} fallos`);
    await expect(page.locator("#bsRules")).toContainText(`desde ${rescue}`);
    const shots = [[8], [4], [8], [4], [8, 2.1], [4, 2.1], [8, 2.1]];
    const turns = await play(page, Array(32).fill(2), shots.slice(0, limit));
    expect(turns.at(-2)).toMatchObject({ shift: 0, misses: limit - 1 });
    expect(turns.at(-1)).toMatchObject({ shift: 1, misses: 0, over: false });
  });
}

test("bs48: switching levels can be cancelled and keeps records separate", async ({ page }) => {
  const normal = page.locator("#bsDifficulty input[value=normal]");
  const hard = page.locator("#bsDifficulty input[value=hard]");
  await expect(normal).toBeChecked();
  const board = Array(32).fill(2).fill(4, 0, 8).fill(8, 24, 31);
  await play(page, board, [[8]]);
  const snapshot = () => page.locator("#bsBoard").evaluate(cv => cv.snapshot());
  const before = await snapshot();
  page.once("dialog", dialog => dialog.dismiss());
  await hard.click();
  await expect(normal).toBeChecked();
  expect(await snapshot()).toEqual(before);
  page.once("dialog", dialog => dialog.accept());
  await hard.check();
  await expect(page.locator("#bsBest")).toHaveText("0");
  await expect(page.locator("#bsScore")).toHaveText("0");
  const [, cut] = await play(page, board, [[8], [2, 1.05]]);
  expect(cut.grid).not.toContain(64);
  expect(cut.score).toBe(64 + 32 + 64);
  await page.click("#bsNew");
  await page.reload();
  await page.waitForFunction(() => window.deskReady);
  if (await page.locator("#bsWin").isHidden()) await page.click("#dockBs");
  await expect(hard).toBeChecked();
  await expect(page.locator("#bsBest")).toHaveText("160");
  await normal.check();
  await expect(page.locator("#bsBest")).toHaveText("64");
  await expect(page.locator("#bsScoreList b")).toHaveText("64");
  await page.click('[data-lang="fr"]');
  await expect(page.locator("#bsRules")).toContainText("5 ratés");
  await expect(hard).toHaveAccessibleName("Difficile");
});

test("bs48: on small screens the board fits and help and records share the footer", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  const body = page.locator("#bsWin .win-body");
  await expect.poll(() => body.evaluate(n => [n.scrollWidth - n.clientWidth, n.scrollHeight - n.clientHeight])).toEqual([0, 0]);
  await page.getByRole("radio", { name: "Fácil" }).check();
  await page.getByRole("button", { name: "Cómo jugar", exact: true }).click();
  await expect(page.locator("#bsHelp")).toBeInViewport({ ratio: 0.95 });
  await page.getByRole("button", { name: "Mejores partidas", exact: true }).click();
  await expect(page.locator("#bsHelp")).toBeHidden();
  await expect(page.locator("#bsScores")).toBeInViewport({ ratio: 0.95 });
  await expect(page.getByRole("radio", { name: "Fácil" })).toBeChecked();
});
