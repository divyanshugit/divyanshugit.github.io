// Screenshot a post's banner at 1440/390 in Day and Night proof.
// Usage: node .claude/skills/blog-banner/shoot.js /blog/<permalink>.html [outDir] [port]
const path = require("path");
const fs = require("fs");
const { chromium } = require(process.env.HOME + "/.claude/skills/gstack/node_modules/playwright");

const [, , url = "/", outDir = "/tmp/blog-banner-shots", port = "8890"] = process.argv;
fs.mkdirSync(outDir, { recursive: true });
const name = path.basename(url, ".html") || "home";

(async () => {
  const b = await chromium.launch();
  const problems = [];
  for (const theme of ["light", "dark"]) {
    for (const [w, h] of [[1440, 900], [390, 844]]) {
      const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2, reducedMotion: "reduce" });
      p.on("pageerror", (e) => problems.push(`${theme} ${w}: ${e.message}`));
      // failed requests, by URL (the post's old missing /assets/img/* files are known and ignored)
      p.on("response", (r) => r.status() >= 400 && !/\/assets\/img\/|google-analytics/.test(r.url()) && problems.push(`${theme} ${w}: ${r.status()} ${r.url()}`));
      await p.addInitScript((t) => { try { localStorage.setItem("theme", t); } catch (e) {} }, theme);
      await p.goto(`http://localhost:${port}${url}`, { waitUntil: "networkidle" });
      await p.evaluate(() => document.fonts.ready);
      if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) problems.push(`${theme} ${w}: horizontal overflow`);
      const fig = p.locator("figure.bn").first();
      const file = path.join(outDir, `${name}-${w}-${theme}.png`);
      if (await fig.count()) await fig.screenshot({ path: file });
      else { problems.push(`${theme} ${w}: no figure.bn on the page`); await p.screenshot({ path: file }); }
      console.log(file);
      await p.close();
    }
  }
  console.log(problems.length ? "PROBLEMS:\n  " + problems.join("\n  ") : "no console errors, no overflow");
  await b.close();
})();
