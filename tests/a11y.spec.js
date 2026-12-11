// Accessibility: axe looks at the page and at each window of the desktop, in both themes.
const { test, expect } = require("@playwright/test");
const { AxeBuilder } = require("@axe-core/playwright");

const WIDE = { width: 1440, height: 900 }, PHONE = { width: 390, height: 800 };
async function scan(page, include) {
  let axe = new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]);
  if (include) axe = axe.include(include);
  const { violations } = await axe.analyze();
  return violations.map((v) => v.id + " (" + v.impact + "): " + v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | "));
}
async function open(page, size, query) {
  await page.setViewportSize(size);
  await page.emulateMedia({ reducedMotion: "reduce" }); // nothing half-way through a fade when it is measured
  await page.goto("/" + (query || ""));
  await page.waitForFunction(() => window.deskReady === true);
  await expect(page.locator("html")).not.toHaveClass(/i18n-pending/);
}

for (const theme of ["light", "dark"]) {
  test(`the page, ${theme} theme`, async ({ page }) => {
    await open(page, WIDE, "?lang=en&theme=" + theme);
    expect(await scan(page)).toEqual([]);
  });
  test(`the page on a phone, ${theme} theme`, async ({ page }) => {
    await open(page, PHONE, "?lang=fr&theme=" + theme);
    expect(await scan(page)).toEqual([]);
  });
  test(`the windows, ${theme} theme`, async ({ page }) => {
    await open(page, WIDE, "?lang=es&theme=" + theme);
    const found = [];
    for (const [btn, win] of [["#dockShell", "#shellWin"], ["#dockGame", "#gameWin"], ["#dockBs", "#bsWin"], ["#dockFiles", "#filesWin"]]) {
      await page.locator(btn).click();
      await expect(page.locator(win)).toBeVisible();
      if (win === "#shellWin") { await page.locator("#shellInput").fill("neofetch"); await page.locator("#shellInput").press("Enter"); }
      if (win === "#filesWin") await page.locator("#filesWin .fx-item.is-file").first().click();
      found.push(...await scan(page, win));
      await page.locator(win + " .win-close").click();
    }
    await page.keyboard.press("Alt+Shift+S");
    await expect(page.locator("#setWin")).toBeVisible();
    found.push(...await scan(page, "#setWin"));
    expect(found).toEqual([]);
  });
}

test("the idle screen and the right-click menu", async ({ page }) => {
  await open(page, WIDE, "?lang=en");
  await page.locator("#termClose").click();
  await page.mouse.click(700, 760, { button: "right" });
  await expect(page.locator(".desk-menu")).toBeVisible();
  expect(await scan(page)).toEqual([]);
});
