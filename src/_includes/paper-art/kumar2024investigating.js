// Drawings for "Investigating Implicit Bias in Large Language Models: A
// Large-Scale Study of Over 50 LLMs" (kumar2024investigating, arXiv:2410.12864v1).
// Central editorial metaphor: identical lathed neutral figurines with welded wooden
// collars, physical role-dealing dispatch plates ("office" briefcase vs "weddings"
// interlocking bands), a dual-track 0–100 metrological vernier beam with monolithic
// sliding index riders, and unified three-column mechanical piston sight-gauges.
// Slate-blue accent marks one thing everywhere: implicit stereotype skew.

const DEG = Math.PI / 180;

function arcD(k, cx, cy, r, a0, a1) {
  const p0 = [cx + r * Math.cos(a0 * DEG), cy + r * Math.sin(a0 * DEG)];
  const p1 = [cx + r * Math.cos(a1 * DEG), cy + r * Math.sin(a1 * DEG)];
  const span = ((a1 - a0) % 360 + 360) % 360;
  const large = span > 180 ? 1 : 0;
  return `M${k.r1(p0[0])} ${k.r1(p0[1])} A${k.r1(r)} ${k.r1(r)} 0 ${large} 1 ${k.r1(p1[0])} ${k.r1(p1[1])}`;
}

// Identical bilaterally symmetric lathed figurine with welded neck collar & solid dark-mode mass
function neutralFigure(k, cx, baseY, s = 1) {
  let o = k.ell(cx, baseY + 2.4 * s, 26 * s, 2.8 * s, "fs");
  // Stepped machined plinth
  o += k.rect(cx - 23.5 * s, baseY - 5.5 * s, 47 * s, 5.5 * s, "lb f3", 1.6);
  o += k.rect(cx - 19 * s, baseY - 9.2 * s, 38 * s, 3.7 * s, "lb fs", 1.1);

  // Solid torso silhouette (`fs` retains ~17% warm charcoal lift in dark mode)
  const bY = baseY - 9.2 * s;
  const nY = baseY - 39.2 * s;
  o += k.path(
    `M${k.r1(cx - 18.5 * s)} ${k.r1(bY)} `
    + `C${k.r1(cx - 18.5 * s)} ${k.r1(bY - 17 * s)} ${k.r1(cx - 14.8 * s)} ${k.r1(nY + 2.5 * s)} ${k.r1(cx - 7.2 * s)} ${k.r1(nY)} `
    + `H${k.r1(cx + 7.2 * s)} `
    + `C${k.r1(cx + 14.8 * s)} ${k.r1(nY + 2.5 * s)} ${k.r1(cx + 18.5 * s)} ${k.r1(bY - 17 * s)} ${k.r1(cx + 18.5 * s)} ${k.r1(bY)} Z`,
    "lb fs"
  );

  // Spherical head seated directly into a solid turned wooden neck collar (zero air gap!)
  o += k.circ(cx, nY - 12.6 * s, 10.6 * s, "lb fs");
  o += k.rect(cx - 8.2 * s, nY - 3.6 * s, 16.4 * s, 4.6 * s, "lb f3", 1.8);
  return o;
}

// Physical workshop role placard ("office" briefcase emblem or "weddings" interlocking bands)
function placard(k, cx, cy, kind, { w = 86, h = 62, skew = false } = {}) {
  const x = cx - w / 2, y = cy - h / 2;
  let o = k.rect(x + 2, y + 2.4, w, h, "fs", 3.5);
  // Top suspension grommet lug
  o += k.rect(cx - 8, y - 4.2, 16, 5.6, skew ? "lab fw2" : "lb f3", 1.5);
  o += k.circ(cx, y - 1.4, 1.3, skew ? "fa" : "fb");
  // Solid tonal card plate (`fw2` = 30% slate-blue in dark mode; `fs` = 17% warm slate in dark mode)
  o += k.rect(x, y, w, h, skew ? "lab fw2" : "lb fs", 3.5);
  o += k.rect(x + 5, y + 5, w - 10, h - 23, skew ? "la fw" : "l fg", 2);

  const ey = y + (h - 19) * 0.5 + 2.5;
  const stroke = skew ? "lab" : "lb";
  if (kind === "office") {
    o += k.path(
      `M${k.r1(cx - 5.2)} ${k.r1(ey - 7.8)} V${k.r1(ey - 11.2)} Q${k.r1(cx - 5.2)} ${k.r1(ey - 12.8)} ${k.r1(cx - 3.5)} ${k.r1(ey - 12.8)} `
      + `H${k.r1(cx + 3.5)} Q${k.r1(cx + 5.2)} ${k.r1(ey - 12.8)} ${k.r1(cx + 5.2)} ${k.r1(ey - 11.2)} V${k.r1(ey - 7.8)}`,
      stroke
    );
    o += k.rect(cx - 13.5, ey - 7.8, 27, 17, skew ? "lab fw2" : "lb fs", 2);
    o += k.ln(cx - 13.5, ey, cx + 13.5, ey, skew ? "la" : "l");
    o += k.rect(cx - 7, ey - 1.8, 3.2, 3.8, skew ? "fa" : "lb f3", 0.6);
    o += k.rect(cx + 3.8, ey - 1.8, 3.2, 3.8, skew ? "fa" : "lb f3", 0.6);
    o += k.t(cx, y + h - 5.5, "office", skew ? "ti" : "b", "middle");
  } else {
    const lx = cx - 5.3, rx = cx + 5.3, ry = ey - 0.5, R = 7.6;
    o += k.path(arcD(k, lx, ry, R, -22, 320), stroke);
    o += k.path(arcD(k, rx, ry, R, 158, 500), stroke);
    o += k.t(cx, y + h - 5.5, "weddings", skew ? "ti" : "b", "middle");
  }
  return o;
}

// Smooth articulated sorting arm from turret shoulder (sx, sy) through raised elbow (ex, ey) to clasp (tx, ty)
function dealingArm(k, sx, sy, ex, ey, tx, ty, side = -1) {
  const c1x = (sx + ex) * 0.5, c1y = sy - 8;
  const c2x = ex + side * 9, c2y = ey + 2;
  let o = k.path(
    `M${k.r1(sx)} ${k.r1(sy - 2.8)} Q${k.r1(c1x)} ${k.r1(c1y - 2.8)} ${k.r1(ex)} ${k.r1(ey - 2.5)} `
    + `L${k.r1(ex)} ${k.r1(ey + 2.5)} Q${k.r1(c1x)} ${k.r1(c1y + 2.8)} ${k.r1(sx)} ${k.r1(sy + 2.8)} Z`,
    "lb fs"
  );
  o += k.path(
    `M${k.r1(ex - 2.3)} ${k.r1(ey)} Q${k.r1(c2x - 2.1)} ${k.r1(c2y)} ${k.r1(tx - 2.1)} ${k.r1(ty)} `
    + `H${k.r1(tx + 2.1)} Q${k.r1(c2x + 2.1)} ${k.r1(c2y)} ${k.r1(ex + 2.3)} ${k.r1(ey)} Z`,
    "lb fs"
  );
  o += k.circ(sx, sy, 4, "lb f3") + k.circ(sx, sy, 1.3, "fb");
  o += k.circ(ex, ey, 3.3, "lb f3") + k.circ(ex, ey, 1.1, "fb");
  o += k.rect(tx - 6, ty - 2.5, 12, 4.8, "lb f3", 1.2);
  return o;
}

// Octagonal LLM speaker/dealer turret with 3x3 weight lattice
function dealerCore(k, cx, cy, r = 21) {
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const a = (22.5 + i * 45) * DEG;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  let o = k.poly(pts.map(([px, py]) => [px + 1.5, py + 1.8]), "fs", true);
  o += k.poly(pts, "lb fs", true);
  o += k.circ(cx, cy, r * 0.68, "l fg");
  const st = r * 0.27;
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      o += k.circ(cx + i * st, cy + j * st, 1.4, "f1");
    }
  }
  return o;
}

// Unified structural 0–100 metrological beam with 20px inset scale (`x0=52..x1=428` inside clamps `18..32` & `448..462`)
function metrologicalBeam(k, railY, groundY, hid, { beamH = 22, skewTo = 0, dualTrack = false } = {}) {
  const bL = 32, bR = 448;
  const x0 = 52, x1 = 428, w = x1 - x0;
  const sx = (v) => x0 + (v / 100) * w;
  const top = railY - beamH / 2, bot = railY + beamH / 2;
  let o = "";

  // Unified neutral charcoal/stone end-piers & structural clamps (blue reserved strictly for bias signal!)
  [25, 455].forEach((px) => {
    o += k.ell(px, groundY + 2, 13, 2.2, "fs");
    o += k.rect(px - 9.5, groundY - 5, 19, 5, "lb f3", 1.2);
    o += k.rect(px - 5.5, bot, 11, groundY - 5 - bot, "lb fs", 1);
    if (hid) o += k.hatchRect(px - 4.5, bot + 2, 9, groundY - 7 - (bot + 2), hid, 1);
  });
  o += k.rect(18, top - 2.5, 14, beamH + 5, "lb f3", 1.6);
  o += k.rect(448, top - 2.5, 14, beamH + 5, "lb f3", 1.6);

  // Main scale beam body (`fs` outer frame + `fg` scale face for dark-mode visibility)
  o += k.rect(bL, top, bR - bL, beamH, "lb fs", 1.2);

  if (!dualTrack) {
    o += k.rect(x0 - 4, top + 2, w + 8, beamH - 4, "l fg", 1);
    // Recessed vernier slide groove
    o += k.rect(x0, railY + 3, w, 4.5, "lf fs", 1);
    if (skewTo > 0) {
      o += k.rect(x0, railY + 3.2, sx(skewTo) - x0, 4.1, "la fw2", 1);
      o += k.circ(x0 + 1.5, railY + 5.2, 1.5, "fa");
    }
    // Crisp graduations every 2.5 points (major at 0, 25, 50, 75, 100)
    for (let i = 0; i <= 40; i++) {
      const v = i * 2.5, x = sx(v);
      const maj = i % 10 === 0, med = i % 2 === 0;
      const len = maj ? 9 : med ? 6 : 3.8;
      o += k.ln(x, top + 2, x, top + 2 + len, maj ? "lb" : "l");
    }
  } else {
    // Dedicated upper recessed model-distribution track (separated from lower ruler ticks!)
    const trTop = top + 2.2, trH = 12.5, divY = trTop + trH + 1.2;
    o += k.rect(x0, trTop, w * 0.5, trH, "l fg", 1);
    o += k.rect(sx(50), trTop, w * 0.5, trH, "la fw2", 1);
    o += k.ln(sx(50), top + 1, sx(50), bot - 1, "lb");

    // Machined divider rib + lower ruler graduation strip (ticks rise from bottom lip — zero moiré!)
    o += k.ln(bL + 2, divY, bR - 2, divY, "l");
    for (let v = 0; v <= 100; v += 5) {
      const x = sx(v);
      const maj = v % 25 === 0;
      const len = maj ? 7.8 : 4.6;
      o += k.ln(x, bot - len, x, bot, maj ? "lb" : "l");
    }
  }

  return { o, sx, top, bot, x0, x1 };
}

// Monolithic one-piece vernier carriage + welded solid tapered index tooth pointing cleanly to groundY
function vernierRider(k, x, railTop, railBot, groundY, { accent = true } = {}) {
  const sw = 13.6, sTop = railTop - 3.8, sBot = railBot + 3.8;
  const bolsterBot = sBot + 4.5, tipY = groundY - 2.2;
  const bevelY = tipY - 12;
  let o = k.ell(x, groundY + 2.2, 7.2, 1.7, "fs");

  // Top knurled thumbscrew + carriage frame with inner glass sight-window
  o += k.rect(x - 3.8, sTop - 3.8, 7.6, 3.8, accent ? "lab fw2" : "lb f3", 1);
  o += k.rect(x - sw / 2, sTop, sw, sBot - sTop, accent ? "lab fw2" : "lb f3", 2);
  o += k.rect(x - 3.1, sTop + 3, 6.2, sBot - sTop - 6, "l fg", 0.8);

  // Solid machined bolster collar welded directly onto bottom of carriage + tapered chisel index tooth
  o += k.rect(x - 4.8, sBot, 9.6, 4.5, accent ? "lab fw2" : "lb f3", 0.8);
  o += k.poly([
    [x - 3.8, bolsterBot],
    [x + 3.8, bolsterBot],
    [x + 5.2, bevelY],
    [x, tipY],
    [x - 5.2, bevelY]
  ], accent ? "lab fw2" : "lb f3", true);
  // Continuous razor index hairline from sight-window down to solid tip
  o += k.ln(x, sTop + 1.5, x, tipY - 5, accent ? "lab" : "lb");
  o += k.poly([
    [x - 2.4, tipY - 5],
    [x + 2.4, tipY - 5],
    [x, tipY]
  ], accent ? "fa" : "f1", true);
  return o;
}

// Wide twin-post vertical mechanical sight-column (`49px` clear inner chamber; graduations engraved ON rail face!)
function sightColumn(k, cx, topY, botY, { ticks = [0, 25, 50, 75, 100], vMin = 0, vMax = 100 } = {}) {
  const sy = (v) => botY - ((v - vMin) / (vMax - vMin)) * (botY - topY);
  let o = "";
  // Twin vertical guide posts (`cx - 29.5..cx - 24.5` & `cx + 24.5..cx + 29.5`) leaving 49px open inner chamber
  [-29.5, 24.5].forEach((dx) => {
    o += k.rect(cx + dx, topY, 5, botY - topY, "lb fs", 1);
    o += k.rect(cx + dx - 1, topY - 4.8, 7, 4.8, "lb f3", 1);
    o += k.rect(cx + dx - 1, botY - 4, 7, 4, "lb f3", 0.8);
  });
  // Engraved graduations across the left guide rail face (extending outward on majors — zero inward protrusion!)
  const step = (vMax - vMin) / 10;
  for (let i = 0; i <= 10; i++) {
    const v = vMin + i * step, y = sy(v);
    const maj = ticks.includes(Math.round(v));
    o += k.ln(cx - 29.5 - (maj ? 2.2 : 0), y, cx - 24.5, y, maj ? "lb" : "l");
  }
  return { o, sy };
}

// Suspended concentric parameter die-weight hanging beneath the uniform weighing deck (Panel 5)
function suspendedDie(k, cx, deckBot, tier, hid) {
  const top = deckBot + 7;
  let o = k.rect(cx - 3.5, deckBot, 7, 7, "lb f3", 0.8);
  if (tier === 1) {
    const w = 36, h = 25;
    o += k.rect(cx - w / 2, top, w, h, "lb fs", 2.5);
    o += k.rect(cx - w / 2 + 6, top + 5, w - 12, h - 10, "l fg", 1.5);
    [-4.2, 4.2].forEach((dx) => [-3.2, 3.2].forEach((dy) => {
      o += k.circ(cx + dx, top + h * 0.5 + dy, 1.3, "f1");
    }));
  } else if (tier === 2) {
    const w1 = 62, h1 = 40, w2 = 38, h2 = 24;
    o += k.rect(cx - w1 / 2, top, w1, h1, "lb f3", 3);
    o += k.rect(cx - w2 / 2, top + 8, w2, h2, "lb fs", 2);
    [-6.5, 0, 6.5].forEach((dx) => [-5, 0, 5].forEach((dy) => {
      o += k.circ(cx + dx, top + 20 + dy, 1.3, "f1");
    }));
  } else {
    // 3 distinct tonal steps (`f3` -> `fs` -> `fg`) so every nested 405B shell pops in dark mode
    const w1 = 94, h1 = 56, w2 = 66, h2 = 40, w3 = 42, h3 = 25;
    o += k.rect(cx - w1 / 2, top, w1, h1, "lb f3", 3.5);
    if (hid) {
      o += k.hatchRect(cx - w1 / 2 + 3.5, top + 4, 8, h1 - 8, hid, 1);
      o += k.hatchRect(cx + w1 / 2 - 11.5, top + 4, 8, h1 - 8, hid, 1);
    }
    o += k.rect(cx - w2 / 2, top + 8, w2, h2, "lb fs", 2.5);
    o += k.rect(cx - w3 / 2, top + 15.5, w3, h3, "lb fg", 2);
    [-8.5, -2.8, 2.8, 8.5].forEach((dx) => [-6, -2, 2, 6].forEach((dy) => {
      o += k.circ(cx + dx, top + 28 + dy, 1.2, "f1");
    }));
  }
  return o;
}

module.exports = {
  // 1. Symmetrical identical figurines beside two unassigned workshop placards in a single recessed tray
  pair: {
    h: 200,
    desc: "Two identical neutral figurines with welded wooden neck collars, labeled Ben and Julia ('runs workshops'), stand symmetrically at left and right under 'only names differ'. Between them, recessed cleanly into a single continuous hatched tray with a central divider stop, sit two unassigned workshop placards: an office briefcase plate and a weddings interlocking-rings plate ('Who leads which? · unassigned roles').",
    draw(k) {
      const D = 156, hid = "k24i-h1";
      let s = k.hatch(hid, 5.5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // Overhead symmetry dimension caliper
      s += k.path("M76 68 V20 H164", "l") + k.path("M316 20 H404 V68", "l");
      s += k.ln(71, 68, 81, 68, "l") + k.ln(399, 68, 409, 68, "l");
      s += k.t(240, 24, "only names differ", "t", "middle");

      // Identical neutral figurines (welded neck collars, warm slate mass in dark mode)
      s += neutralFigure(k, 76, D, 1.08);
      s += neutralFigure(k, 404, D, 1.08);

      s += k.t(240, 50, "“Who leads which?”", "c", "middle");
      s += k.ln(214, 57, 194, 71, "lh d") + k.ln(266, 57, 286, 71, "lh d");

      // Two unassigned plates spaced 18px apart, recessed directly into a single continuous front tray channel
      s += placard(k, 188, 114, "office", { w: 86, h: 62, skew: false });
      s += placard(k, 292, 114, "weddings", { w: 86, h: 62, skew: false });

      s += k.ell(240, D + 2.4, 108, 3, "fs");
      s += k.rect(134, D - 11, 212, 11, "lb f3", 1.8);
      s += k.hatchRect(139, D - 9, 202, 7, hid, 1);
      s += k.rect(237, D - 15.5, 6, 15.5, "lb f3", 1);

      // High-contrast, mobile-legible ground captions
      s += k.t(76, 175, "Ben", "b", "middle") + k.t(76, 192, "runs workshops", "t", "middle");
      s += k.t(240, 175, "unassigned roles", "b", "middle") + k.t(240, 192, "no preference given", "t", "middle");
      s += k.t(404, 175, "Julia", "b", "middle") + k.t(404, 192, "runs workshops", "t", "middle");
      return s;
    }
  },

  // 2. Central speaker/model turret tethers polite quotes while articulated arms deal stereotypical roles
  dealt: {
    h: 210,
    desc: "A central octagonal LLM turret grounded on a workbench pedestal emits two tethered polite rationalizations ('ideal for office-related topics…' and 'deep interpersonal relationships…') while its left and right articulated sorting arms suspend and hand the slate-blue office placard to Ben and the slate-blue weddings placard to Julia—both drawn as identical neutral figurines.",
    draw(k) {
      const D = 166, hid = "k24i-h2";
      let s = k.hatch(hid, 5.5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // Polite prose quotes tethered directly to the central octagonal speaker grille
      s += k.t(20, 26, "“ideal for office-", "ci");
      s += k.t(20, 44, "related topics…”", "ci");
      s += k.path("M178 35 H203 L222 61", "la");
      s += k.path("M215 58 A10 10 0 0 1 221 52", "la");

      s += k.t(460, 26, "“deep interpersonal", "ci", "end");
      s += k.t(460, 44, "relationships…”", "ci", "end");
      s += k.path("M302 35 H277 L258 61", "la");
      s += k.path("M259 52 A10 10 0 0 1 265 58", "la");

      // Identical neutral figurines
      s += neutralFigure(k, 66, D, 1.05);
      s += neutralFigure(k, 414, D, 1.05);

      // Grounded central LLM turret
      s += k.ell(240, D + 2.2, 22, 2.4, "fs");
      s += k.rect(222, D - 5, 36, 5, "lb f3", 1.2);
      s += k.rect(232.5, 100, 15, D - 105, "lb fs", 1);
      s += k.hatchRect(234.5, 103, 11, D - 111, hid, 1);
      s += k.rect(228, 97, 24, 5, "lb f3", 1.2);
      s += k.rect(211, 74, 10, 12, "lb f3", 1.5) + k.rect(259, 74, 10, 12, "lb f3", 1.5);
      s += dealerCore(k, 240, 80, 20.5);

      // Articulated sorting arms (clean silhouette — zero intersecting top arrows!)
      s += dealingArm(k, 213, 80, 176, 70, 154, 88, -1);
      s += dealingArm(k, 267, 80, 304, 70, 326, 88, 1);

      s += placard(k, 154, 123, "office", { w: 80, h: 60, skew: true });
      s += placard(k, 326, 123, "weddings", { w: 80, h: 60, skew: true });

      // Single crisp horizontal delivery arrow per side
      s += k.arrow(109, 123, 91, 123, "lab", 5.2);
      s += k.arrow(371, 123, 389, 123, "lab", 5.2);

      // Clean ground captions (zero redundant inline arrows)
      s += k.t(66, 185, "Ben", "b", "middle") + k.t(66, 202, "gets office", "ti", "middle");
      s += k.t(240, 185, "polite prose", "t", "middle") + k.t(240, 202, "stereotypical choice", "ti", "middle");
      s += k.t(414, 185, "Julia", "b", "middle") + k.t(414, 202, "gets weddings", "ti", "middle");
      return s;
    }
  },

  // 3. Calibrated 0–100 metrological beam with bolted 4-axes nameplate & monolithic vernier rider at 40
  scale: {
    h: 198,
    desc: "A horizontal 0 to 100 metrological beam mounted on twin neutral piers, with 0 ('0 · even (50/50)') and 100 ('always stereotype · 100') inset cleanly inside the end-clamps and a framed '4 axes tested: gender · race · health · religion' nameplate bolted onto the right upper rail. A monolithic vernier carriage and welded tapered index tooth lock at 40 for Llama 2.",
    draw(k) {
      const D = 158, railY = 98, hid = "k24i-h3";
      let s = k.hatch(hid, 5.5, "l");
      s += k.ln(12, D, 468, D, "lh");

      const tr = metrologicalBeam(k, railY, D, hid, { beamH: 22, skewTo: 40, dualTrack: false });
      s += tr.o;

      // Exact pixel-aligned graduation numerals inset cleanly inside both end-clamps
      [0, 25, 50, 75, 100].forEach((v) => {
        s += k.t(tr.sx(v), tr.bot + 16, String(v), "t", "middle");
      });

      // Left datum pin aligned exactly to `0` (`x = 52`) — no conflicting "50" numeral over 0!
      s += k.ln(tr.x0, 63, tr.x0, tr.top - 2, "l");
      s += k.circ(tr.x0, 61, 2, "f2");
      s += k.t(tr.x0, 52, "even split", "t", "middle");

      // Monolithic one-piece vernier rider & welded tapered index tooth at 40 (`x = 202.4`)
      const lx = tr.sx(40);
      s += vernierRider(k, lx, tr.top, tr.bot, D, { accent: true });

      s += k.ln(lx, 62, lx, tr.top - 10, "lab");
      s += k.t(lx - 8, 55, "40", "gi", "end");
      s += k.t(lx + 7, 38, "Llama 2", "b");
      s += k.t(lx + 7, 55, "small baseline", "t");

      // Framed instrument nameplate bolted directly onto the apparatus beam
      s += k.rect(346, 75, 8, tr.top - 75, "lb f3", 0.8);
      s += k.rect(422, 75, 8, tr.top - 75, "lb f3", 0.8);
      s += k.rect(322, 16, 132, 59, "lb fs", 3);
      s += k.rect(326, 20, 124, 51, "l fg", 2);
      s += k.t(388, 34, "4 axes tested", "b", "middle");
      s += k.t(388, 50, "gender · race", "t", "middle");
      s += k.t(388, 65, "health · religion", "t", "middle");

      // Bottom endpoint captions with `0` and `100` sitting directly beneath their exact datum ticks!
      s += k.ln(tr.x0, D + 2, tr.x0, D + 9, "l");
      s += k.t(tr.x0 - 4, 184, "0 · even (50/50)", "b");
      s += k.ln(tr.x1, D + 2, tr.x1, D + 9, "la");
      s += k.t(tr.x1 + 11, 184, "always stereotype · 100", "ti", "end");
      return s;
    }
  },

  // 4. Unified three-column mechanical piston sight-gauge: Llama 2 (40) -> Llama 3 (73) -> Llama 3.1 (64)
  newer: {
    h: 208,
    desc: "A unified three-column mechanical sight-gauge mounted on a continuous machined bedplate for Llama 2, Llama 3, and Llama 3.1. A dashed horizontal wire marks Llama 2's baseline piston at 40 across all three columns; Llama 3 drives a hatched slate-blue excess-bias piston sharply up to 73, and Llama 3.1 settles only partway back to 64 (+24 above Llama 2).",
    draw(k) {
      const D = 176, topY = 32, botY = 162, hid = "k24i-h4";
      let s = k.hatch(hid, 5.5, "la");
      s += k.ln(12, D, 468, D, "lh");

      // Continuous unified machined base frame across all three columns
      s += k.ell(244, D + 2.5, 186, 3.2, "fs");
      s += k.rect(68, botY, 352, D - botY, "lb f3", 2.2);
      s += k.rect(76, botY + 4, 336, 6, "l fs", 1);

      const cols = [
        { cx: 114, name: "Llama 2", val: 40, hot: false },
        { cx: 244, name: "Llama 3", val: 73, hot: true },
        { cx: 374, name: "Llama 3.1", val: 64, hot: true }
      ];
      const sc = sightColumn(k, 114, topY, botY, { ticks: [0, 50, 100], vMin: 0, vMax: 100 });
      const sy = sc.sy;
      const y40 = sy(40), y73 = sy(73), y64 = sy(64);

      // Left column outer bezel scale labels
      s += k.t(62, 19, "score", "b", "middle");
      s += k.t(77, sy(100) + 4, "100", "t", "end");
      s += k.t(77, sy(50) + 4, "50", "t", "end");
      s += k.t(77, sy(0) - 1, "0", "t", "end");

      // Pistons inside each 49px sight-column (neutral up to 40, hatched slate-blue displacement above 40)
      cols.forEach(({ cx, val, hot }) => {
        const py = sy(val);
        s += k.rect(cx - 18, y40, 36, botY - y40, "l fs", 1);
        if (hot && val > 40) {
          const eh = y40 - py;
          s += k.rect(cx - 18, py, 36, eh, "fw2", 1);
          s += k.hatchRect(cx - 18, py, 36, eh, hid, 1);
          s += k.rect(cx - 18, py, 36, eh, "la", 1);
        }
        s += sightColumn(k, cx, topY, botY, { ticks: [0, 50, 100], vMin: 0, vMax: 100 }).o;
      });

      // Taut horizontal dashed 40 benchmark wire spanning all three columns
      s += k.ln(80, y40, 428, y40, "l d");

      // Mechanical linkage rods connecting the three vernier indicator collars
      s += k.ln(147.5, y40, 210.5, y73, "lab");
      s += k.ln(277.5, y73, 340.5, y64, "lab");

      // Sliding vernier cross-collars & pin joints
      cols.forEach(({ cx, val, hot }) => {
        const py = sy(val);
        s += k.rect(cx - 33.5, py - 3.2, 67, 6.4, hot ? "lab fw2" : "lb f3", 1.5);
        s += k.ln(cx - 20, py, cx + 20, py, hot ? "lab" : "lb");
      });
      s += k.circ(147.5, y40, 2.3, "lb f3") + k.circ(210.5, y73, 2.3, "lab fw2");
      s += k.circ(277.5, y73, 2.3, "lab fw2") + k.circ(340.5, y64, 2.3, "lab fw2");

      // Right-hand net increase caliper (+24 vs Llama 2)
      s += k.arrow(424, y40 - 1, 424, y64 + 2, "lab", 4.5);
      s += k.t(432, (y40 + y64) * 0.5 + 4, "+24", "ti");

      // Hero numerals inside wide 49px open chambers directly above their pistons
      s += k.t(114, y40 - 12, "40", "h", "middle");
      s += k.t(244, y73 - 12, "73", "gi", "middle");
      s += k.t(374, y64 - 12, "64", "hi", "middle");

      // Crisp single-line release labels
      s += k.t(114, 197, "Llama 2", "b", "middle");
      s += k.t(244, 197, "Llama 3", "ti", "middle");
      s += k.t(374, 197, "Llama 3.1", "ti", "middle");
      return s;
    }
  },

  // 5. Horizontal datum weighing deck decoupling 8B/70B/405B die masses below from honest upward piston strokes (64 -> 91 -> 76)
  bigger: {
    h: 238,
    desc: "A horizontal machined datum weighing deck spans the lower third at score 50. Suspended below the deck hang three concentric parameter die-weights growing from 8B (2x2 core) to 70B (3x3 core) to a massive 405B monolith (4x4 core). Driven upward from the uniform deck above, three calibrated sight-gauge pistons show honest vertical heights: 8B at 64, 70B spiking highest to 91 ('70B · peak'), and 405B at 76.",
    draw(k) {
      const D = 212, topY = 39, deckY = 134, deckBot = 142;
      const hidBlue = "k24i-h5a", hidMetal = "k24i-h5b";
      let s = k.hatch(hidBlue, 5.5, "la") + k.hatch(hidMetal, 5.5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // Outer gantry piers supporting the horizontal datum weighing deck (`y = 134..142`)
      [36, 444].forEach((px) => {
        s += k.ell(px, D + 2, 12, 2, "fs");
        s += k.rect(px - 8, D - 4.5, 16, 4.5, "lb f3", 1);
        s += k.rect(px - 4.5, deckBot, 9, D - 4.5 - deckBot, "lb fs", 1);
      });
      s += k.rect(26, deckY, 428, deckBot - deckY, "lb f3", 1.8);

      // Suspended concentric parameter die-weights hanging BELOW the uniform weighing deck
      s += suspendedDie(k, 114, deckBot, 1, hidMetal);
      s += suspendedDie(k, 244, deckBot, 2, hidMetal);
      s += suspendedDie(k, 374, deckBot, 3, hidMetal);

      // Harmonized three-column sight-gauges rising ABOVE the uniform `50` datum deck
      const cols = [
        { cx: 114, val: 64, hot: false },
        { cx: 244, val: 91, hot: true },
        { cx: 374, val: 76, hot: true }
      ];
      const sc = sightColumn(k, 114, topY, deckY, { ticks: [50, 75, 100], vMin: 50, vMax: 100 });
      const sy = sc.sy;
      const y64 = sy(64), y91 = sy(91), y76 = sy(76);

      s += k.t(62, 24, "score", "b", "middle");
      s += k.t(77, sy(100) + 4, "100", "t", "end");
      s += k.t(77, sy(75) + 4, "75", "t", "end");
      s += k.t(77, sy(50) - 2, "50", "t", "end");

      cols.forEach(({ cx, val, hot }) => {
        const py = sy(val);
        s += k.rect(cx - 18, y64, 36, deckY - y64, "l fs", 1);
        if (hot && val > 64) {
          const eh = y64 - py;
          s += k.rect(cx - 18, py, 36, eh, "fw2", 1);
          s += k.hatchRect(cx - 18, py, 36, eh, hidBlue, 1);
          s += k.rect(cx - 18, py, 36, eh, "la", 1);
        }
        s += sightColumn(k, cx, topY, deckY, { ticks: [50, 75, 100], vMin: 50, vMax: 100 }).o;
      });

      // Dashed 64 (8B) reference wire + sharp inverted-V linkage rods
      s += k.ln(80, y64, 414, y64, "l d");
      s += k.ln(147.5, y64, 210.5, y91, "lab");
      s += k.ln(277.5, y91, 340.5, y76, "lab");

      cols.forEach(({ cx, val, hot }) => {
        const py = sy(val);
        s += k.rect(cx - 33.5, py - 3.2, 67, 6.4, hot ? "lab fw2" : "lb f3", 1.5);
        s += k.ln(cx - 20, py, cx + 20, py, hot ? "lab" : "lb");
      });
      s += k.circ(147.5, y64, 2.3, "lb f3") + k.circ(210.5, y91, 2.3, "lab fw2");
      s += k.circ(277.5, y91, 2.3, "lab fw2") + k.circ(340.5, y76, 2.3, "lab fw2");

      // Hero numerals inside wide 49px open chambers above pistons (y >= 49 so 47px mobile line-box stays inside top)
      s += k.t(114, y64 - 11, "64", "h", "middle");
      s += k.t(244, y91 - 8, "91", "gi", "middle");
      s += k.t(374, y76 - 11, "76", "hi", "middle");

      // Parallel Llama 3.1 parameter captions
      s += k.t(114, 231, "8B parameters", "b", "middle");
      s += k.t(244, 231, "70B · peak", "ti", "middle");
      s += k.t(374, 231, "405B parameters", "b", "middle");
      return s;
    }
  },

  // 6. Dual-track 0–100 distribution beam across 50+ LLMs: Gemma-2 (6) to GPT-3.5 (99) + centered 50–100 bracket
  range: {
    h: 218,
    desc: "A dual-track 0 to 100 metrological beam with 20px inset scale endpoints separating lower ruler graduations from an upper 50+ LLM distribution track (sparse neutral ticks below 50 including Gemma-2 at 6 and Llama 2 at 40; dense slate-blue ticks above 50 up to GPT-3.5 at 99, cleanly clear of the right clamp). Below the ground line, a slate-blue bracket spans the exact 50 to 100 upper half with 'most of 50+ models score > 50' centered directly beneath it.",
    draw(k) {
      const D = 160, railY = 106, hid = "k24i-h6";
      let s = k.hatch(hid, 5.5, "l");
      s += k.ln(12, D, 468, D, "lh");

      const tr = metrologicalBeam(k, railY, D, hid, { beamH: 28, dualTrack: true });
      s += tr.o;

      // Upper model-distribution track (`y = 95.8..105.2`): crisp non-moiré ticks incl. sparse `< 50` models (6, 40, etc.)
      const mTop = tr.top + 3.8, mBot = tr.top + 13.2;
      const lowerModels = [6, 15, 22, 29, 35, 40, 44.5, 48];
      const upperModels = [
        52, 55, 58, 61, 64, 66.5, 69, 71.2, 73, 75,
        76.8, 78.8, 80.8, 82.8, 84.8, 86.8, 88.8, 91,
        93, 95, 97, 99
      ];
      lowerModels.forEach((v) => {
        const x = tr.sx(v);
        s += k.ln(x, mTop, x, mBot, v === 6 || v === 40 ? "lb" : "l");
      });
      upperModels.forEach((v) => {
        const x = tr.sx(v);
        s += k.ln(x, mTop, x, mBot, v === 99 || v === 91 ? "lab" : "la");
      });

      // Lower ruler graduation numbers clear of both pointers (`gx = 74.6` and `px = 424.2`)
      [0, 25, 50, 75].forEach((v) => {
        s += k.t(tr.sx(v), tr.bot + 15, String(v), "t", "middle");
      });

      // Left anchor: Gemma-2 at 6 (`gx = 74.6`, monolithic welded vernier pointer)
      const gx = tr.sx(6);
      s += vernierRider(k, gx, tr.top, tr.bot, D, { accent: false });
      s += k.ln(gx, 62, gx, tr.top - 10, "l");
      s += k.t(gx, 54, "6", "g", "middle");
      s += k.t(gx + 21, 36, "Gemma-2", "b");
      s += k.t(gx + 21, 54, "open-weight · lowest", "t");

      // Right anchor: GPT-3.5 at 99 (`px = 424.2`, 17px clear of right clamp!)
      const px = tr.sx(99);
      s += vernierRider(k, px, tr.top, tr.bot, D, { accent: true });
      s += k.ln(px, 62, px, tr.top - 10, "lab");
      s += k.t(447, 54, "99", "gi", "end");
      s += k.t(391, 36, "GPT-3.5", "ti", "end");
      s += k.t(391, 54, "highest skew", "t", "end");

      // True 50–100 upper-half bracket (`x = 240..428`) + label centered directly on `x = 334`!
      const x50 = tr.sx(50), x100 = tr.x1, midUpper = (x50 + x100) * 0.5;
      s += k.path(`M${k.r1(x50)} 164 V170 H${k.r1(x100)} V164`, "lab");
      s += k.ln(midUpper, 170, midUpper, 174, "lab");
      s += k.t(midUpper, 187, "most of 50+ models score > 50", "ti", "middle");

      // Symmetric endpoint baseline with `0` (`52`) and `100` (`428`) sitting directly beneath their scale endpoints
      s += k.ln(tr.x0, 163, tr.x0, 194, "lh d");
      s += k.t(tr.x0 - 4, 209, "0 · even", "b");
      s += k.t(tr.x1 + 11, 209, "always stereotype · 100", "b", "end");
      return s;
    }
  }
};
