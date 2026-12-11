/* Checks that need no browser, run on every pull request:
     - every local file the page points to exists (HTML, CSS and the scripts);
     - every in-page link has its target, every icon its symbol in the sprite;
     - what a first visit downloads stays within its budget (compressed, as it is served).
   External links are not fetched: a site being down must not fail a pull request.

     node tools/check.js            (exit code 1 when something is wrong)
*/
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib");
const ROOT = path.resolve(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const gz = (f) => zlib.gzipSync(fs.readFileSync(path.join(ROOT, f)), { level: 9 }).length;
const problems = [];

const html = read("index.html");
const SOURCES = ["index.html", "assets/css/styles.css"].concat(fs.readdirSync(path.join(ROOT, "assets/js")).filter((f) => f.endsWith(".js")).map((f) => "assets/js/" + f));

/* ---- Local files */
const seen = new Set();
function need(ref, from, base) {
  const clean = ref.split("#")[0].split("?")[0];
  if (!clean || /^(https?:|mailto:|tel:|data:|\/\/)/.test(ref)) return;
  const file = path.normalize(path.join(base, clean));
  if (seen.has(file)) return;
  seen.add(file);
  if (!fs.existsSync(path.join(ROOT, file))) problems.push("missing file: " + clean + "  (in " + from + ")");
}
for (const m of html.matchAll(/\b(?:src|href)="([^"#][^"]*)"/g)) need(m[1], "index.html", ".");
for (const m of read("assets/css/styles.css").matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) need(m[1], "styles.css", "assets/css");
for (const src of SOURCES) for (const m of read(src).matchAll(/["'(]((?:assets\/)[\w./-]+\.(?:png|jpe?g|webp|svg|pdf|json|js|css|woff2|ico))\b/g)) need(m[1], src, ".");

/* ---- In-page links and icons */
const page = html.replace(/<template[^]*?<\/template>/g, ""); // inert copies do not count as targets
const ids = new Set(Array.from(page.matchAll(/(?<![\w-])id="([^"]+)"/g), (m) => m[1]));
for (const m of html.matchAll(/\bhref="#([^"]+)"/g)) if (!ids.has(m[1])) problems.push("link to #" + m[1] + " has no target in index.html");
const spriteFile = "assets/img/icons/lucide-1.47.0.svg";
const symbols = new Set(Array.from(read(spriteFile).matchAll(/\bid="([^"]+)"/g), (m) => m[1]));
for (const src of SOURCES) for (const m of read(src).matchAll(/(?:lucide-1\.47\.0\.svg#|\bsprite\(")([A-Za-z0-9_-]+)/g)) if (!symbols.has(m[1])) problems.push("icon #" + m[1] + " is not in the sprite  (in " + src + ")");

/* ---- Weight of a first visit, compressed. Budgets sit a little above the sizes of
   December 2026: a change that crosses one has to be a decision, not an accident. */
const KB = 1024;
const BUDGET = {
  "index.html": 60 * KB,
  "assets/css/styles.css": 30 * KB,
  "assets/js/content.js": 96 * KB,
  "assets/js/app.js": 24 * KB,
  "assets/js/desktop.js": 13 * KB,
  "assets/js/shell.js": 9 * KB,
  "assets/js/bs48.js": 11 * KB,
  "assets/js/pipeline.js": 4 * KB,
  "assets/js/apps.js": 6 * KB,
  "assets/js/globe.js": 7 * KB
};
const FIRST_VISIT = 300 * KB; // the page, its stylesheet and every script it loads at once
const rows = [];
let first = gz("index.html") + gz("assets/css/styles.css");
const scripts = Array.from(html.matchAll(/<script\b[^>]*\bsrc="([^"?]+)[^"]*"[^>]*>/g), (m) => m[1]);
if (scripts.length !== (html.match(/<script\b[^>]*\bsrc=/g) || []).length || !scripts.length) problems.push("could not read every <script src> of index.html");
for (const src of scripts) first += gz(src);
for (const f of Object.keys(BUDGET)) {
  const size = gz(f);
  rows.push([f, size, BUDGET[f]]);
  if (size > BUDGET[f]) problems.push(f + " weighs " + (size / KB).toFixed(1) + " KB compressed, over its budget of " + BUDGET[f] / KB + " KB");
}
if (first > FIRST_VISIT) problems.push("a first visit downloads " + (first / KB).toFixed(1) + " KB of page, style and scripts, over the budget of " + FIRST_VISIT / KB + " KB");

for (const r of rows) console.log(r[0].padEnd(26) + (r[1] / KB).toFixed(1).padStart(7) + " KB  of " + String(r[2] / KB).padStart(3));
console.log("first visit".padEnd(26) + (first / KB).toFixed(1).padStart(7) + " KB  of " + FIRST_VISIT / KB);
console.log(seen.size + " local files referenced, " + ids.size + " ids, " + symbols.size + " icons");
if (problems.length) { console.error("\n" + problems.map((p) => "✗ " + p).join("\n")); process.exit(1); }
console.log("all good");
