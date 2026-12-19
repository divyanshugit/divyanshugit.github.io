// Screenshot a paper page's storyboard and check it.
//   PORT=8893 OUT=<dir> node .claude/skills/paper-explainer/shoot.js <paper id> [...ids]
// Writes <id>-d.png (desktop), <id>-p.png (phone), <id>-dk.png (dark) of the whole storyboard, plus
// <id>-art-<n>.png: each drawing ALONE, with no headline or paragraph (for the "cover the words" test).
// Prints ok, or ERRORS / OVERFLOW / TEXT OUTSIDE (a label poking out of its drawing).
const fs = require("fs");
const { chromium } = require(process.env.HOME + "/.claude/skills/gstack/node_modules/playwright");
const PORT = process.env.PORT || 8893, OUT = process.env.OUT;
if (!OUT) { console.error("set OUT to a scratch folder"); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    for (const [tag, w, scheme] of [["d", 1440, "light"], ["p", 390, "light"], ["dk", 1440, "dark"]]) {
      const pg = await b.newPage({ viewport: { width: w, height: 900 }, colorScheme: scheme, deviceScaleFactor: 2 });
      const errs = []; pg.on("pageerror", e => errs.push(e.message)); pg.on("console", m => m.type() === "error" && errs.push(m.text()));
      const res = await pg.goto(`http://localhost:${PORT}/publications/${id}.html`, { waitUntil: "networkidle" });
      const el = await pg.$(".sb");
      if (!res.ok() || !el) { console.log(id, tag, "NO STORYBOARD (wrong id, or the build did not run)"); await pg.close(); continue; }
      const ovf = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      const out = await pg.evaluate(() => [...document.querySelectorAll(".pa")].flatMap((svg, i) => { const r = svg.getBoundingClientRect(); return [...svg.querySelectorAll("text")].filter(t => getComputedStyle(t).display !== "none").filter(t => { const q = t.getBoundingClientRect(); return q.right > r.right + 1.5 || q.left < r.left - 1.5 || q.bottom > r.bottom + 2 || q.top < r.top - 2; }).map(t => `panel ${i + 1}: "${t.textContent}"`); }));
      await el.screenshot({ path: `${OUT}/${id}-${tag}.png` });
      if (tag === "d") { const arts = await pg.$$(".sb-art"); for (let i = 0; i < arts.length; i++) await arts[i].screenshot({ path: `${OUT}/${id}-art-${i + 1}.png` }); }
      console.log(id, tag, errs.length ? "ERRORS " + errs.join(" | ") : "ok", ovf > 0 ? "OVERFLOW " + ovf : "", out.length ? "TEXT OUTSIDE: " + out.join("; ") : "");
      await pg.close();
    }
  }
  await b.close();
})();
