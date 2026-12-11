// The desktop of the site, checked the way a visitor uses it.
const { test, expect } = require("@playwright/test");

const WIDE = { width: 1440, height: 900 };
const box = (page, sel) => page.locator(sel).evaluate((n) => { const r = n.getBoundingClientRect(); return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; });
const wallpaper = (page) => page.locator(".wallpaper").evaluate((n) => getComputedStyle(n).backgroundImage.replace(/.*wallpaper-/, "").replace(/\.svg.*/, ""));
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
// desk-on is set before the scripts load: the desktop is ready when desktop.js has run to its end.
const ready = (page) => page.waitForFunction(() => window.deskReady === true);
async function open(page, size) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize(size || WIDE);
  await page.goto("/");
  await ready(page);
  return errors;
}
async function drag(page, sel, to, grabX) {
  const r = await page.locator(sel).boundingBox();
  const x = r.x + (grabX || 60), y = r.y + r.height / 2;
  await page.mouse.move(x, y); await page.mouse.down();
  await page.mouse.move((x + to.x) / 2, (y + to.y) / 2, { steps: 4 });
  await page.mouse.move(to.x, to.y, { steps: 4 });
  await page.mouse.up();
}

test("desktop: dock, wallpaper and no sideways scroll", async ({ page }) => {
  const errors = await open(page);
  await expect(page.locator(".dock")).toBeVisible();
  expect(await wallpaper(page)).toMatch(/^circuit-/);
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("wallpapers go round and follow the language", async ({ page }) => {
  await open(page);
  const seen = [await wallpaper(page)];
  for (let i = 0; i < 3; i++) { await page.click("#dockWallpaper"); seen.push(await wallpaper(page)); }
  expect(seen.map((s) => s.split("-")[0])).toEqual(["circuit", "azufral", "sky", "circuit"]);
  await page.click("#dockWallpaper");
  for (const lang of ["es", "en", "fr"]) {
    await page.click(`#langSwitch [data-lang="${lang}"]`);
    await expect.poll(() => wallpaper(page)).toMatch(new RegExp("^azufral-(light|dark)-" + lang + "$"));
  }
  await page.reload();
  expect(await wallpaper(page)).toMatch(/^azufral-/);
});

test("profile: minimised from full screen, the desktop comes back", async ({ page }) => {
  await open(page);
  await page.click("#termMax");
  await expect(page.locator(".dock")).toBeHidden();
  await page.click("#termMin");
  await expect(page.locator(".dock")).toBeVisible();
  await page.click("#dockProfile");
  await expect(page.locator(".term")).toBeVisible();
});

test("profile: moves sideways and resizes from a corner", async ({ page }) => {
  await open(page, { width: 1900, height: 930 });
  const start = await box(page, ".term");
  await drag(page, ".term-bar", { x: 300, y: 100 });
  expect((await box(page, ".term")).x).toBeLessThan(start.x);
  const c = await page.locator(".term-corner-br").boundingBox();
  await page.mouse.move(c.x + 11, c.y + 11); await page.mouse.down();
  await page.mouse.move(c.x - 200, c.y, { steps: 4 }); await page.mouse.up();
  const after = await box(page, ".term");
  expect(after.w).toBeLessThan(start.w);
  expect(after.w).toBeGreaterThanOrEqual(900);
});

test("profile: full screen and back leaves it where it was, a click on its bar is not a drop", async ({ page }) => {
  await open(page, { width: 1900, height: 930 });
  await drag(page, ".term-bar", { x: 300, y: 300 });
  const moved = await box(page, ".term");
  await page.locator("#termMax").click();
  await expect(page.locator("html")).toHaveClass(/desk-max/);
  await page.setViewportSize({ width: 1800, height: 930 });
  await page.setViewportSize({ width: 1900, height: 930 });
  await page.locator("#termMax").click();
  await expect(page.locator("html")).not.toHaveClass(/desk-max/);
  expect((await box(page, ".term")).x).toBe(moved.x);
  // Scrolled, the bar sticks under the top edge: a plain click there must not maximise.
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(300);
  const bar = await page.locator(".term-bar").boundingBox();
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  expect(bar.y).toBeLessThanOrEqual(58); // stuck under the top bar
  await page.mouse.move(bar.x + 200, bar.y + 3); await page.mouse.down();
  await page.mouse.move(bar.x + 230, bar.y + 3, { steps: 3 }); await page.mouse.up();
  await expect(page.locator("html")).not.toHaveClass(/desk-max/);
});

test("top bar: hides, looks in from the edge and comes back", async ({ page }) => {
  await open(page);
  await page.click("#barHide");
  await expect(page.locator("#navbar")).toBeHidden();
  await expect(page.locator("#barShow")).toBeVisible();
  await page.mouse.move(600, 1);
  await expect(page.locator("#navbar")).toBeVisible();
  await page.mouse.move(600, 400);
  await expect(page.locator("#navbar")).toBeHidden();
  await page.reload();
  await expect(page.locator("#navbar")).toBeHidden();
  await page.click("#barShow");
  await expect(page.locator("#navbar")).toBeVisible();
});

test("windows: drag, snap to a half, pull out, maximise at the top", async ({ page }) => {
  const errors = await open(page);
  await page.click("#dockBs");
  const first = await box(page, "#bsWin");
  await drag(page, "#bsWin .win-bar", { x: 700, y: 300 });
  const moved = await box(page, "#bsWin");
  expect(moved.x).not.toBe(first.x);
  expect(moved.w).toBe(first.w);
  await drag(page, "#bsWin .win-bar", { x: 108, y: 400 }, 12);
  const half = await box(page, "#bsWin");
  expect(half.x).toBeLessThan(130);
  expect(half.w).toBeGreaterThan(600);
  const board = await box(page, "#bsBoard");
  expect(board.y + board.h).toBeLessThanOrEqual(half.y + half.h);
  await drag(page, "#bsWin .win-bar", { x: 800, y: 300 }, 200);
  expect((await box(page, "#bsWin")).w).toBe(first.w);
  await drag(page, "#bsWin .win-bar", { x: 700, y: 58 });
  await expect(page.locator("#bsWin")).toHaveClass(/is-max/);
  await drag(page, "#bsWin .win-bar", { x: 700, y: 300 }, 500);
  await expect(page.locator("#bsWin")).not.toHaveClass(/is-max/);
  await page.click("#bsWin .win-close");
  await expect(page.locator("#bsWin")).toBeHidden();
  expect(errors).toEqual([]);
});

test("windows: the board follows the size of its window", async ({ page }) => {
  await open(page, { width: 1600, height: 900 });
  for (const [dock, win, board] of [["#dockBs", "#bsWin", "#bsBoard"], ["#dockGame", "#gameWin", "#gameGrid"]]) {
    await page.click(dock);
    await drag(page, win + " .win-bar", { x: 320, y: 100 });
    for (const [w, h] of [[300, 320], [700, 380], [620, 760]]) {
      const r = await box(page, win), c = await page.locator(win + " .win-corner-br").boundingBox();
      await page.mouse.move(c.x + c.width / 2, c.y + c.height / 2); await page.mouse.down();
      await page.mouse.move(r.x + w, r.y + h, { steps: 5 }); await page.mouse.up();
      const scroll = await page.locator(win + " .win-body").evaluate((n) => [n.scrollHeight - n.clientHeight, n.scrollWidth - n.clientWidth]);
      expect(scroll, `${win} at ${w}x${h}`).toEqual([0, 0]);
      const b = await box(page, board), now = await box(page, win);
      expect(b.x).toBeGreaterThanOrEqual(now.x);
      expect(b.x + b.w).toBeLessThanOrEqual(now.x + now.w);
    }
    await page.click(win + " .win-close");
  }
});

test("terminal: English in every language", async ({ page }) => {
  await open(page);
  await page.click('#langSwitch [data-lang="es"]');
  await page.click("#dockShell");
  const run = async (cmd) => { await page.fill("#shellInput", cmd); await page.press("#shellInput", "Enter"); };
  const out = page.locator("#shellOut");
  await run("ls");
  await expect(out).toContainText("skills.md");
  await expect(out).not.toContainText("habilidades.md");
  await run("cd skills.md");
  await expect(out).toContainText("cd: skills.md: not a directory");
  await expect(out).toContainText("cat skills.md");
  await run("cd projects");
  await expect(page.locator("#shellPs")).toHaveText("manuel@SWE:~/projects$");
  await run("cd");
  await run("help");
  await expect(out).toContainText("./bs48.sh");
  await run("./bs48.sh");
  await expect(page.locator("#bsWin")).toBeVisible();
});

test("terminal: man, grep, neofetch and the suggestion after the cursor", async ({ page }) => {
  const errors = await open(page);
  await page.locator("#dockShell").click();
  const input = page.locator("#shellInput"), out = page.locator("#shellOut");
  const run = async (line) => { await input.fill(line); await input.press("Enter"); };
  await run("man grep");
  await expect(out).toContainText("grep <text> [path]");
  await run("grep databricks certifications");
  await expect(out.locator("mark.sh-hit").first()).toHaveText(/databricks/i);
  await run("grep zzzzzz");
  await expect(out).toContainText('no match for "zzzzzz"');
  await run("neofetch");
  await expect(out).toContainText("no build step");
  await run("cat skills.md");
  await input.pressSequentially("cat sk");
  await expect(page.locator(".shell-ghost-rest")).toHaveText("ills.md");
  await input.press("ArrowRight");
  await expect(input).toHaveValue("cat skills.md");
  expect(errors).toEqual([]);
});

test("a program opened from a full-screen terminal comes in front of it", async ({ page }) => {
  const errors = await open(page);
  await page.click("#dockShell");
  await page.click("#shellWin .win-max");
  await page.fill("#shellInput", "open ."); await page.press("#shellInput", "Enter");
  await expect(page.locator("#shellOut")).toContainText("open: .:");
  await page.fill("#shellInput", "./bs48.sh"); await page.press("#shellInput", "Enter");
  await expect(page.locator("#bsWin")).toBeVisible();
  const c = await box(page, "#bsBoard");
  const top = await page.evaluate(([x, y]) => { const n = document.elementFromPoint(x, y); return n && n.closest(".win") ? n.closest(".win").id : null; }, [c.x + c.w / 2, c.y + c.h / 2]);
  expect(top).toBe("bsWin");
  await page.mouse.click(300, 500);
  await page.click("#shellWin .win-max");
  const back = await box(page, "#shellWin");
  expect(back.x).toBeGreaterThan(100);
  expect(errors).toEqual([]);
});

test("bs48: the animation rests when nothing moves", async ({ page }) => {
  await open(page);
  await page.click("#dockBs");
  await page.locator("#bsBoard").focus();
  for (let i = 0; i < 6; i++) { await page.keyboard.press(i % 2 ? "ArrowLeft" : "ArrowRight"); await page.keyboard.press("Space"); await page.waitForTimeout(900); }
  await page.waitForTimeout(800);
  const frames = await page.evaluate(() => new Promise((done) => { let n = 0; const real = CanvasRenderingContext2D.prototype.clearRect; CanvasRenderingContext2D.prototype.clearRect = function () { n++; return real.apply(this, arguments); }; setTimeout(() => { CanvasRenderingContext2D.prototype.clearRect = real; done(n); }, 600); }));
  expect(frames).toBeLessThanOrEqual(2);
});

test("bs48: a shot from the keyboard plays without errors", async ({ page }) => {
  const errors = await open(page);
  await page.click("#dockBs");
  await page.locator("#bsBoard").focus();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Space");
  await page.waitForTimeout(1200);
  await expect(page.locator("#bsScore")).toHaveText(/^\d+$/);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  expect(errors).toEqual([]);
});

test("the Earth of the sky wallpaper turns by hand and rests when still", async ({ page }) => {
  const errors = await open(page);
  await page.click("#termMin");
  await page.click("#dockWallpaper"); await page.click("#dockWallpaper");
  await expect(page.locator("html")).toHaveClass(/globe-on/);
  expect(await wallpaper(page)).toMatch(/^sky-.*-bg$/);
  const globe = page.locator(".globe");
  await expect(globe).toHaveAttribute("data-view", "-40,24");
  await page.mouse.move(480, 640); await page.mouse.down();
  await page.mouse.move(700, 600, { steps: 6 }); await page.mouse.up();
  await expect(globe).not.toHaveAttribute("data-view", "-40,24");
  await page.mouse.dblclick(480, 640);
  await expect(globe).toHaveAttribute("data-view", "-40,24");
  await page.waitForTimeout(700); // the turn back has to finish
  const frames = await page.evaluate(() => new Promise((done) => { let n = 0; const real = CanvasRenderingContext2D.prototype.clearRect; CanvasRenderingContext2D.prototype.clearRect = function () { n++; return real.apply(this, arguments); }; setTimeout(() => { CanvasRenderingContext2D.prototype.clearRect = real; done(n); }, 500); }));
  expect(frames).toBe(0);
  await page.click("#dockWallpaper");
  await expect(page.locator("html")).not.toHaveClass(/globe-on/);
  expect(errors).toEqual([]);
});

test("right click on the desktop opens its own menu", async ({ page }) => {
  const errors = await open(page, { width: 1900, height: 930 });
  await page.mouse.click(220, 600, { button: "right" });
  const menu = page.locator(".desk-menu");
  await expect(menu).toBeVisible();
  await expect(menu.locator("button")).toHaveCount(10);
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await page.mouse.click(220, 600, { button: "right" });
  await menu.getByText("bs48.sh").click();
  await expect(page.locator("#bsWin")).toBeVisible();
  await expect(menu).toBeHidden();
  await page.click("#bsWin .win-close");
  await page.mouse.click(220, 600, { button: "right" });
  await menu.locator("button").nth(7).click();
  await expect(page.locator("#navbar")).toBeHidden();
  expect(errors).toEqual([]);
});

const centre = (page, sel) => page.locator(sel).evaluate((n) => { const r = n.getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) }; });

test("stickers: moved with the mouse, kept after a reload, put back from the menu", async ({ page }) => {
  const errors = await open(page, { width: 1900, height: 930 });
  const a = await centre(page, ".st-tuquerres");
  await page.mouse.move(a.x, a.y); await page.mouse.down();
  await page.mouse.move(a.x + 40, a.y + 180, { steps: 5 }); await page.mouse.up();
  const b = await centre(page, ".st-tuquerres");
  expect(Math.abs(b.x - a.x - 40)).toBeLessThanOrEqual(2);
  expect(Math.abs(b.y - a.y - 180)).toBeLessThanOrEqual(2);
  await page.reload();
  await ready(page);
  expect(await centre(page, ".st-tuquerres")).toEqual(b);
  await page.mouse.click(220, 600, { button: "right" });
  await page.locator(".desk-menu-item").last().click();
  expect(await centre(page, ".st-tuquerres")).toEqual(a);
  expect(errors).toEqual([]);
});

test("a click on a certification sticker shows the certificate", async ({ page }) => {
  const errors = await open(page, { width: 1900, height: 930 });
  const c = await centre(page, ".st-cert-databricks");
  await page.mouse.click(c.x, c.y);
  await expect(page.locator("#certWin")).toBeVisible();
  await expect(page.locator("#certWin h3")).toContainText("Databricks");
  await expect(page.locator("#certWin a.btn")).toHaveAttribute("href", /^https:\/\/credentials\.databricks\.com\//);
  expect(errors).toEqual([]);
});

test("windows: place and size are remembered, the open ones come back after a reload", async ({ page }) => {
  await open(page);
  await page.locator("#dockShell").click();
  await drag(page, "#shellWin .win-bar", { x: 500, y: 300 });
  const left = await box(page, "#shellWin");
  await page.reload();
  await expect(page.locator("#shellWin")).toBeVisible();
  expect(await box(page, "#shellWin")).toEqual(left);
  await page.locator("#shellWin .win-close").click();
  await page.reload();
  await ready(page);
  await expect(page.locator("#shellWin")).toBeHidden();
  await page.locator("#dockShell").click();
  expect(await box(page, "#shellWin")).toEqual(left);
});

test("keyboard: Alt + Shift opens the terminal, snaps it and gives its size back", async ({ page }) => {
  const errors = await open(page);
  await page.keyboard.press("Alt+Shift+T");
  await expect(page.locator("#shellWin")).toBeVisible();
  const free = await box(page, "#shellWin");
  await page.keyboard.press("Alt+Shift+ArrowRight");
  const half = await box(page, "#shellWin");
  expect(half.x).toBeGreaterThan(700);
  expect(half.h).toBeGreaterThan(700);
  await page.keyboard.press("Alt+Shift+ArrowDown");
  expect((await box(page, "#shellWin")).w).toBe(free.w);
  await page.keyboard.press("Alt+Shift+ArrowUp");
  await expect(page.locator("#shellWin")).toHaveClass(/is-max/);
  await page.keyboard.press("Alt+Shift+ArrowDown");
  await expect(page.locator("#shellWin")).not.toHaveClass(/is-max/);
  expect(errors).toEqual([]);
});

test("files: the tree of the terminal, with the mouse", async ({ page }) => {
  const errors = await open(page);
  await page.locator("#dockFiles").click();
  await expect(page.locator("#filesWin")).toBeVisible();
  await page.locator("#filesWin .fx-item", { hasText: "architecture/" }).click();
  await expect(page.locator("#filesWin .fx-path")).toContainText("architecture");
  await page.locator("#filesWin .fx-item.is-file").first().click();
  await expect(page.locator("#filesWin .fx-text")).toContainText("#");
  await page.locator("#filesWin .fx-acts button").click();
  await expect(page).toHaveURL(/#work-/);
  expect(errors).toEqual([]);
});

test("windows: minimised to the dock, back from their icon as they were", async ({ page }) => {
  const errors = await open(page);
  await page.locator("#dockShell").click();
  await page.locator("#shellInput").fill("echo still here");
  await page.locator("#shellInput").press("Enter");
  const at = await box(page, "#shellWin");
  await page.locator("#shellWin .win-min").click();
  await expect(page.locator("#shellWin")).toBeHidden();
  await expect(page.locator("#dockShell")).toHaveClass(/is-running/);
  await expect(page.locator("#dockShell")).toBeFocused();
  await page.locator("#dockShell").click();
  await expect(page.locator("#shellWin")).toBeVisible();
  expect(await box(page, "#shellWin")).toEqual(at);
  await expect(page.locator("#shellOut")).toContainText("still here");
  await page.keyboard.press("Alt+Shift+M");
  await expect(page.locator("#shellWin")).toBeHidden();
  await page.keyboard.press("Alt+Shift+T");
  await expect(page.locator("#shellWin")).toBeVisible();
  await page.locator("#shellWin .win-close").click();
  await expect(page.locator("#dockShell")).not.toHaveClass(/is-running/);
  expect(errors).toEqual([]);
});

test("settings first, then files; closing settings gives the focus back", async ({ page }) => {
  const errors = await open(page);
  await page.locator("#dockShell").click();
  await page.locator("#shellInput").fill("settings");
  await page.locator("#shellInput").press("Enter");
  await expect(page.locator("#setWin")).toBeVisible();
  await page.locator('#setWin [data-v="fr"]').focus();
  await page.keyboard.press("Enter");
  await expect(page.locator('#setWin [data-v="fr"]')).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#setWin")).toBeHidden();
  await expect(page.locator("#shellInput")).toBeFocused();
  await page.locator("#dockFiles").click();
  await expect(page.locator("#filesWin")).toBeVisible();
  await page.locator("#shellInput").fill("man constructor");
  await page.locator("#shellInput").press("Enter");
  await expect(page.locator("#shellOut")).toContainText("man: constructor");
  expect(errors).toEqual([]);
});

test("settings: wallpaper, theme and language from one window", async ({ page }) => {
  const errors = await open(page);
  await page.keyboard.press("Alt+Shift+S");
  await expect(page.locator("#setWin")).toBeVisible();
  await page.locator('#setWin .set-row').first().locator('[data-v="1"]').click();
  expect(await wallpaper(page)).toMatch(/^azufral-/);
  await page.locator('#setWin [data-v="dark"]').click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator('#setWin [data-v="fr"]').click();
  await expect(page.locator("#setWin .set-row > span").first()).toHaveText("Fond d'écran");
  await expect(page.locator('#setWin [data-v="fr"]')).toHaveAttribute("aria-pressed", "true");
  expect(errors).toEqual([]);
});

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test("windows are sheets, the dock stays at the bottom", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/desk-on/);
    const dock = await box(page, ".dock");
    expect(dock.y).toBeGreaterThan(700);
    await expect(page.locator("#barHide")).toBeHidden();
    await page.tap("#dockBs");
    const sheet = await box(page, "#bsWin");
    expect(sheet.x).toBe(0);
    expect(sheet.w).toBe(390);
    const board = await box(page, "#bsBoard");
    expect(board.x + board.w).toBeLessThanOrEqual(390);
    expect(await overflow(page)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
});

test("without desktop.js the page is still a readable CV", async ({ page }) => {
  await page.route("**/desktop.js*", (r) => r.abort());
  await page.setViewportSize(WIDE);
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/desk-on/, { timeout: 15000 }); // dropped once the page has loaded without it
  await expect(page.locator("main h1").first()).toBeVisible();
  await expect(page.locator(".dock")).toBeHidden();
});
