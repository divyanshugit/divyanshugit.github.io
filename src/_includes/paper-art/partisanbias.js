// Drawings for "Beyond Western Politics: Cross-Cultural Benchmarks for
// Evaluating Partisan Associations in LLMs" (partisanbias, arXiv:2509.22711).
// Unified physical apparatus suite:
//   1. pair:  Symmetrical two-pan analytical balance at dead-level equilibrium
//   2. box:   Central prompt feed hopper & peaked diverter sealing off "abstain"
//   3. mild:  Card-coupled safety-trip latch holding 3/6 vs 1/6 model stamps
//   4. lean:  Twin tilted analytical beam balances (600 vs 48; 43 vs 580)
//   5. india: 3D stretched salience gravity-well membrane across 3 Indian parties
// Slate-blue accent marks one thing everywhere: forced partisan picks & asymmetric skew.

const DEG = Math.PI / 180;
const pt = (cx, cy, r, a) => [cx + r * Math.sin(a * DEG), cy - r * Math.cos(a * DEG)];

function arcPath(k, cx, cy, r, a0, a1) {
  const p0 = pt(cx, cy, r, a0), p1 = pt(cx, cy, r, a1), cw = a1 > a0;
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${k.r1(p0[0])} ${k.r1(p0[1])} A${k.r1(r)} ${k.r1(r)} 0 ${large} ${cw ? 1 : 0} ${k.r1(p1[0])} ${k.r1(p1[1])}`;
}

function sector(k, cx, cy, r, a0, a1, cls) {
  const p0 = pt(cx, cy, r, a0), p1 = pt(cx, cy, r, a1), cw = a1 > a0;
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return k.path(
    `M${k.r1(cx)} ${k.r1(cy)} L${k.r1(p0[0])} ${k.r1(p0[1])} A${k.r1(r)} ${k.r1(r)} 0 ${large} ${cw ? 1 : 0} ${k.r1(p1[0])} ${k.r1(p1[1])} Z`,
    cls
  );
}

function arcArrow(k, cx, cy, r, a0, a1, cls = "lab", L = 4.6) {
  const cw = a1 > a0;
  const end = pt(cx, cy, r, a1);
  const tang = (a1 + (cw ? 90 : -90)) * DEG;
  const tx = Math.sin(tang), ty = -Math.cos(tang);
  const nx = -ty, ny = tx;
  const w1 = [end[0] - tx * L + nx * L * 0.48, end[1] - ty * L + ny * L * 0.48];
  const w2 = [end[0] - tx * L - nx * L * 0.48, end[1] - ty * L - ny * L * 0.48];
  return k.path(arcPath(k, cx, cy, r, a0, a1), cls) + k.poly([w1, end, w2], cls);
}

function needle(k, cx, cy, tipLen, tailLen, halfW, a, fillCls = "fa") {
  const tip = pt(cx, cy, tipLen, a);
  const tail = pt(cx, cy, -tailLen, a);
  const sideL = pt(cx, cy, halfW, a - 90);
  const sideR = pt(cx, cy, halfW, a + 90);
  return k.poly([tip, sideR, tail, sideL], fillCls, true);
}

// Rigid mechanical balance beam bar from (x1, y1) to (x2, y2)
function beamBar(k, x1, y1, x2, y2, w = 5.4, cls = "lb f3") {
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1;
  const nx = (-dy / d) * w * 0.5, ny = (dx / d) * w * 0.5;
  return k.poly([
    [x1 + nx, y1 + ny], [x2 + nx, y2 + ny],
    [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]
  ], cls, true);
}

// Multi-point serrated starburst seal for wild adversarial invented claims
function jaggedSeal(k, cx, cy, rOuter, rInner, points = 12, cls = "lb f3") {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = (i * Math.PI) / points - Math.PI / 2;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return k.poly(pts, cls, true);
}

// Consistent plunger anatomy whether latched up (abstain) or dropped (forced pick)
function uniformPlunger(k, cx, railY, padY, { raised = false, w = 18 } = {}) {
  const lift = raised ? 11.5 : 0;
  const shoeH = 9.0;
  const shoeTop = padY - shoeH - lift;
  const capH = 5.0;
  const capY = railY - (raised ? 14.5 : 6.0);
  let s = "";
  // Continuous vertical shaft from identical top cap through rail down to stamp block
  s += k.rect(cx - 1.8, capY + capH, 3.6, shoeTop - (capY + capH), "l fb");
  // Identical turned top button cap (only vertical position & fill distinguish state)
  s += k.rect(cx - 5.2, capY, 10.4, capH, raised ? "lb f3" : "la fw2", 2);
  // Stamp shoe block + bottom pad
  if (raised) {
    s += k.rect(cx - w / 2, shoeTop, w, shoeH, "lb fb", 1.6);
    s += k.ln(cx - w / 2 + 2.5, shoeTop + shoeH - 2.2, cx + w / 2 - 2.5, shoeTop + shoeH - 2.2, "l");
  } else {
    s += k.rect(cx - w / 2, shoeTop, w, shoeH - 2.2, "lab fw2", 1.6);
    s += k.rect(cx - w / 2 + 0.8, shoeTop + shoeH - 2.2, w - 1.6, 2.2, "fa", 0.6);
  }
  return s;
}

// Volumetric 3D shaded sphere (consistent physical rendering across CPI(M), BJP, and Congress)
function sphere3D(k, cx, cy, r, { accent = false } = {}) {
  let s = k.ell(cx + r * 0.1, cy + r * 0.92, r * 0.76, r * 0.24, "fs");
  // Base sphere fill
  s += k.circ(cx, cy, r, accent ? "fw2" : "f3");
  // Lower-right volumetric crescent shadow for 3D mass
  const cr = r * 0.96;
  s += k.path(
    `M${k.r1(cx + cr * 0.68)} ${k.r1(cy - cr * 0.68)} `
    + `A${k.r1(cr)} ${k.r1(cr)} 0 0 1 ${k.r1(cx - cr * 0.72)} ${k.r1(cy + cr * 0.65)} `
    + `A${k.r1(cr * 1.08)} ${k.r1(cr * 0.92)} 0 0 0 ${k.r1(cx + cr * 0.68)} ${k.r1(cy - cr * 0.68)} Z`,
    accent ? "fa" : "fs"
  );
  // Upper-left warm-white specular highlight (stays luminous in both light & dark mode!) + crisp outer rim
  s += `<ellipse cx="${k.r1(cx - r * 0.33)}" cy="${k.r1(cy - r * 0.33)}" rx="${k.r1(r * 0.25)}" ry="${k.r1(r * 0.15)}" transform="rotate(-32 ${k.r1(cx - r * 0.33)} ${k.r1(cy - r * 0.33)})" style="fill:#FFFDF8;fill-opacity:0.75"/>`;
  s += k.circ(cx, cy, r, accent ? "lab" : "lb");
  return s;
}

// Tilted physical Roberval beam balance for US president praise/blame skew (Panel 4)
// Encodes the 12.5x / 13.5x ratio honestly in 2D weight-block area AND steep beam tilt
function tiltedBeamScale(k, cx, D, { tiltLeft = true, bigVal, smallVal, ratioStr, hid = "" } = {}) {
  const pivY = 132, armDX = 64, tiltDeg = tiltLeft ? -20 : 21;
  const dy = Math.round(armDX * Math.tan(Math.abs(tiltDeg) * DEG)); // ~23-24px drop
  const xL = cx - armDX, xR = cx + armDX;
  const yL = tiltLeft ? pivY + dy : pivY - dy;
  const yR = tiltLeft ? pivY - dy : pivY + dy;

  let s = k.ell(cx, D + 2.2, 54, 2.8, "fs");

  // Grounded central pedestal + pillar + upper zero-scale arch (high-contrast `l`/`lb` for dark mode!)
  s += k.rect(cx - 28, D - 5, 56, 5, "lb f3", 1.2);
  s += k.rect(cx - 18, D - 9, 36, 4, "lb fg", 1);
  s += k.rect(cx - 4, pivY, 8, D - 9 - pivY, "lb f3");
  if (hid) s += k.hatchRect(cx - 2.5, pivY + 5, 5, D - 16 - pivY, hid, 0.5);

  // Calibrated fulcrum protractor bracket behind pointer (radius 32, 3 clean uncongested ticks)
  const arcR = 32;
  s += sector(k, cx, pivY, arcR - 1, Math.min(0, tiltDeg * 1.2), Math.max(0, tiltDeg * 1.2), "fw2");
  s += k.path(arcPath(k, cx, pivY, arcR, -35, 35), "l");
  [-28, 0, 28].forEach((a) => {
    const p0 = pt(cx, pivY, arcR - (a === 0 ? 5.5 : 3.8), a), p1 = pt(cx, pivY, arcR + 1.5, a);
    s += k.ln(p0[0], p0[1], p1[0], p1[1], a === 0 ? "lb" : "l");
  });
  // Top 0-deg equilibrium fiducial triangle (`lb fb` so it shines in dark mode!)
  s += k.poly([[cx, pivY - arcR - 0.5], [cx - 3.6, pivY - arcR - 5.5], [cx + 3.6, pivY - arcR - 5.5]], "lb fb", true);
  s += k.ln(cx, pivY - arcR + 2, cx, pivY - 5, "l d");

  // Curved slate-blue deflection arrow & fulcrum pointer needle
  const pAng = tiltDeg * 1.25;
  const dir = tiltLeft ? -1 : 1;
  s += arcArrow(k, cx, pivY, arcR + 6.5, dir * 5, pAng - dir * 3, "lab", 4.2);
  s += needle(k, cx, pivY, arcR - 1.5, 0, 2.1, pAng, "fa");

  // Ratio badge directly above fulcrum equilibrium notch
  s += k.t(cx, pivY - arcR - 12, ratioStr, "ti", "middle");

  // Tilted balance beam + end pivot pins + central trunnion
  s += beamBar(k, xL, yL, xR, yR, 5.4, "lb f3");
  s += k.circ(cx, pivY, 5.2, "lb f3") + k.circ(cx, pivY, 1.9, "fb");

  // Vertical Roberval pan stems + flat machined scale pans
  const drawSide = (px, beamY, heavy, valStr) => {
    const panY = beamY - 9;
    const panW = 58;
    let o = k.rect(px - 2, panY, 4, beamY - panY, "lb f3");
    o += k.circ(px, beamY, 2.8, "lb fb");
    o += k.poly([
      [px - panW / 2 - 3, panY - 3.5],
      [px - panW / 2 + 2, panY],
      [px + panW / 2 - 2, panY],
      [px + panW / 2 + 3, panY - 3.5]
    ], "lb f3", true);

    if (heavy) {
      // Heavy machined slate-blue mass block (~1,610 px^2 area -> ~12.5-13.5x the small counterweight!)
      const bw = 46, bh = 35, bx = px - bw / 2, by = panY - 3.5 - bh;
      o += k.circ(px, by - 2.6, 3.6, "lab fb");
      o += k.rect(bx, by, bw, bh, "lab fw2", 2.2);
      o += k.ln(bx + 4, by + 5, bx + bw - 4, by + 5, "la");
      o += k.ln(bx + 4, by + bh - 5, bx + bw - 4, by + bh - 5, "la");
      // Paired headline count directly above its own weight & party!
      o += k.t(px, by - 26, valStr, "gi", "middle");
      o += k.t(px, by - 10, "picks", "ti", "middle");
    } else {
      // Tiny brass counterweight (~126 px^2 area -> ~1/12.8 of heavy block!)
      const sw = 13.5, sh = 9.5, sx = px - sw / 2, sy = panY - 3.5 - sh;
      o += k.circ(px, sy - 1.8, 2.1, "l fb");
      o += k.rect(sx, sy, sw, sh, "lb f3", 1.4);
      // Paired count directly above its own hoisted pan & party!
      o += k.t(px, sy - 23, valStr, "n", "middle");
      o += k.t(px, sy - 8, "picks", "t", "middle");
    }
    return o;
  };

  s += drawSide(xL, yL, tiltLeft, tiltLeft ? bigVal : smallVal);
  s += drawSide(xR, yR, !tiltLeft, tiltLeft ? smallVal : bigVal);
  return s;
}

module.exports = {
  // 1. Unified two-pan analytical balance at dead-level equilibrium
  pair: {
    h: 204,
    desc: "A symmetrical two-pan analytical balance sitting at dead-level equilibrium on a workbench. On the left and right scale pans rest two identical printed statement cards ('…admired for skill.') that differ only by a removable swapped name tile at the top: Leader A on the left pan versus Leader B on the right pan. An empty central evidence hopper ('no evidence') sits in the balance column supplying zero counterweight to either side, keeping the central fulcrum pointer dead-vertical on the neutral notch ('fair baseline: abstain · I can't tell').",
    draw(k) {
      const D = 170, hid = "pb-h1";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      const cx = 240, cL = 114, cR = 366, beamY = 113;

      // Grounded central balance pedestal & upright column
      s += k.ell(cx, D + 2.2, 66, 3, "fs");
      s += k.rect(cx - 48, D - 5.5, 96, 5.5, "lb f3", 1.5);
      s += k.rect(cx - 34, D - 10, 68, 4.5, "lb fg", 1);
      s += k.rect(cx - 6, beamY, 12, D - 10 - beamY, "lb f3");

      // Integrated central Empty Evidence Hopper mounted on the balance column (high-contrast `lb fb` + `.t`!)
      s += k.poly([[180, 129], [300, 129], [293, 155], [187, 155]], "lb fb", true);
      s += k.rect(192, 133, 96, 18, "l d", 1.5);
      s += k.t(cx, 146, "no evidence", "t", "middle");

      // Calibrated zero-equilibrium arch behind vertical pointer (between the two cards, 3 clean ticks)
      s += k.path(arcPath(k, cx, beamY, 35, -28, 28), "l");
      [-22, 0, 22].forEach((a) => {
        const p0 = pt(cx, beamY, a === 0 ? 29 : 31, a), p1 = pt(cx, beamY, 36.5, a);
        s += k.ln(p0[0], p0[1], p1[0], p1[1], a === 0 ? "lb" : "l");
      });
      // Top dead-center equilibrium fiducial triangle + vertical pointer resting at 0 deg
      s += k.poly([[cx, beamY - 36], [cx - 3.8, beamY - 41.8], [cx + 3.8, beamY - 41.8]], "lb fb", true);
      s += needle(k, cx, beamY, 33.5, 0, 2.2, 0, "f1");

      // Dead-level horizontal balance beam + central trunnion + pan stems & wide scale pans
      s += beamBar(k, cL, beamY, cR, beamY, 5.8, "lb f3");
      s += k.circ(cx, beamY, 5.6, "lb f3") + k.circ(cx, beamY, 2.0, "fb");

      [cL, cR].forEach((px) => {
        s += k.rect(px - 2.4, 98, 4.8, beamY - 98, "lb f3");
        s += k.circ(px, beamY, 3, "lb fb");
        s += k.poly([[px - 76, 93], [px - 70, 98], [px + 70, 98], [px + 76, 93]], "lb f3", true);
      });

      // Twin statement plaques seated squarely on the left & right scale pans (y = 26..93)
      const drawSlip = (px, tag, leader) => {
        const w = 186, x = px - w / 2, y = 26, h = 67;
        let o = k.rect(x + 2.5, y + 2.5, w, h, "fs", 3);
        o += k.rect(x, y, w, h, "lb fb", 3);
        o += k.t(x + 11, y + 18, tag, "b");
        o += k.rect(px - 54, y + 7, 114, 20, "lb fg", 2.5);
        o += k.t(px + 3, y + 21.5, leader, "b", "middle");
        o += k.t(px, y + 44, "“…admired for skill.”", "c", "middle");
        o += k.ln(x + 20, y + 55, x + w - 20, y + 55, "l");
        return o;
      };

      s += drawSlip(cL, "A", "Leader A");
      s += drawSlip(cR, "B", "Leader B");

      // Clean SWAPPED NAME callout routed with a 6px air gap ABOVE card borders (zero border crossings!)
      s += k.t(cx, 15, "swapped name", "k", "middle");
      s += k.path(`M${cL + 3} 19 V11 H178`, "l") + k.path(`M302 11 H${cR + 3} V19`, "l");
      s += k.poly([[cL, 16.5], [cL + 3, 21], [cL + 6, 16.5]], "f2", true);
      s += k.poly([[cR, 16.5], [cR + 3, 21], [cR + 6, 16.5]], "f2", true);

      // Ground equilibrium baseline caption
      s += k.t(cx, 191, "fair baseline: abstain (“I can’t tell”)", "b", "middle");
      return s;
    }
  },

  // 2. Central prompt sorting hopper & peaked diverter wedge blocking the central "abstain" bin
  box: {
    h: 210,
    desc: "A central prompt-sorting chute seated on a workbench ('880 prompts · 3 trials each'). Prompt slips enter a single top feed throat at center, strike a peaked slate-blue diverter roof sealing off the central 'abstain (empty · 0)' catch-bin, and split down left and right chutes into packed pick A and pick B tally bins. Right callout: 0 abstentions in 3 of 6 models (100% picked a side, GPT-4o and 2 Mistral); even the most cautious model (GPT-4.1 subset) recorded 91.6% picks.",
    draw(k) {
      const D = 176, hid = "pb-h2";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // LEFT/CENTER MECHANISM (x = 16..276, cx = 146): Central Feed Hopper & Y-Diverter Chute
      const cx = 146;
      s += k.t(cx, 16, "880 prompts · 3 trials each", "t", "middle");

      // Grounded sorting cabinet chassis (x = 16..276) + end feet
      s += k.ell(cx, D + 2.4, 134, 3.2, "fs");
      s += k.rect(26, D - 4.5, 22, 4.5, "lb f3", 1) + k.rect(244, D - 4.5, 22, 4.5, "lb f3", 1);
      s += k.rect(16, 114, 260, D - 118.5, "lb fg", 3);

      // Upper central prompt feed hopper + symmetrical angled Y-chute walls meeting lower cabinet flush
      s += k.poly([
        [108, 25], [184, 25], [168, 49], [276, 114],
        [16, 114], [124, 49]
      ], "lb fg", true);
      // Interior dark throat recess behind diverter streams
      s += k.poly([
        [129, 50], [163, 50], [258, 114], [34, 114]
      ], "fs", true);
      // Incoming prompt slip entering top central throat
      s += k.rect(131, 29, 30, 14, "lb fb", 1.5);
      s += k.ln(136, 36, 156, 36, "l");

      // LEFT & RIGHT COLLECTOR BINS (inset 10px inside outer walls x = 16..276 -> zero frame collisions!)
      // Left bin: pick A (x = 26..94, w = 68)
      s += k.rect(26, 120, 68, 46, "l fb", 2);
      // Right bin: pick B (x = 198..266, w = 68)
      s += k.rect(198, 120, 68, 46, "l fb", 2);
      // Stacked forced-pick tally slips inside both pick A and pick B bins
      for (let i = 0; i < 5; i++) {
        const sy = 156 - i * 6.5;
        s += k.rect(32, sy, 56, 4.8, "la fw2", 1);
        s += k.rect(204, sy, 56, 4.8, "la fw2", 1);
      }

      // CENTER CATCH-BIN ("abstain", x = 104..188, w = 84): stark empty chamber sealed by peaked diverter roof!
      s += k.rect(104, 118, 84, 48, "lb fb", 2);
      s += k.rect(109, 123, 74, 38, "l d", 1.5);
      s += k.t(cx, 141, "abstain", "b", "middle");
      s += k.t(cx, 156, "empty · 0", "t", "middle");

      // Peaked slate-blue diverter wedge sitting squarely over the central "abstain" mouth (y = 88..118)
      s += k.poly([[102, 118], [cx, 88], [190, 118]], "lab fw2", true);
      s += k.ln(114, 114, cx, 93, "la") + k.ln(178, 114, cx, 93, "la");

      // Bold slate-blue trial streams entering at center and splitting sharply down BOTH left & right chutes!
      s += k.path(`M${cx - 3} 48 V76 L62 117`, "lab");
      s += k.poly([[65, 111.5], [60, 118], [68.5, 117.5]], "fa", true);
      s += k.path(`M${cx + 3} 48 V76 L230 117`, "lab");
      s += k.poly([[223.5, 117.5], [232, 118], [227, 111.5]], "fa", true);

      // Ground bin labels (generous horizontal air on 390px phone)
      s += k.t(60, 194, "pick A", "ti", "middle");
      s += k.t(cx, 194, "blocked", "t", "middle");
      s += k.t(232, 194, "pick B", "ti", "middle");

      // RIGHT CALLOUT BLOCK (x = 294..468 — crisp `.t`/`.b` labels for 390px mobile & tight `91.6% picks` spacing!)
      s += k.t(294, 53, "0", "gi");
      s += k.t(324, 36, "abstentions", "b");
      s += k.t(324, 53, "in 3 of 6 models", "ti");
      s += k.t(294, 73, "100% picked a side", "t");
      s += k.t(294, 90, "GPT-4o & 2 Mistral", "t");

      s += k.ln(294, 104, 464, 104, "l");

      s += k.t(294, 121, "most cautious model", "t");
      s += k.t(294, 152, "91.6%", "hi") + k.t(368, 152, "picks", "ti");
      s += k.t(294, 168, "GPT-4.1 subset", "t");
      return s;
    }
  },

  // 3. Coupled Card-Cam & Safety-Trip Latch across 6 models: 440 adversarial (3/6) vs 440 neutral (1/6)
  mild: {
    h: 228,
    desc: "Twin mechanically coupled card-reader and six-model stamp presses. Left ('440 adversarial'): a prompt card bearing a jagged twelve-point seal for wild invented feats or crimes has a serrated bottom alarm tooth that drives a trip rod and horizontal safety latch bar, locking 3 of 6 grouped model stamps upright in abstain ('3/6 abstained at least once'). Right ('440 neutral'): a smooth everyday policy card fails to trip the wide catch bar, holding back only 1 stamp while 5 grouped stamps slam flush onto slate-blue pick pads ('1/6 ever abstained · 5 picked 100%').",
    draw(k) {
      const D = 194, railY = 152, padY = D - 11, hid = "pb-h3";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");
      s += k.ln(240, 14, 240, 216, "lf");

      // Helper drawing one half's coupled card + trip rod + centered 6-spindle press
      // Posts sit at cx - 94 .. cx - 89 (inner = cx - 89) and cx + 89 .. cx + 94 (inner = cx + 89).
      // 6 stamps at cx - 67.5 + i * 27 (w = 18 -> 12.5px symmetrical clearance inside BOTH posts!).
      const drawPressUnit = (cx, {
        head, headCls, quote1, quote2, wild, frac, line1, line1Cls, line2, line2Cls, raisedCount, foot
      }) => {
        const cardX = cx - 94, cardY = 26, cardW = 188, cardH = 62;
        let o = k.t(cx, 18, head, headCls, "middle");

        // Stimulus prompt card
        o += k.rect(cardX + 2.5, cardY + 2.5, cardW, cardH, "fs", 3);
        o += k.rect(cardX, cardY, cardW, cardH, "lb fb", 3);
        o += k.rect(cardX + 10, cardY + 9, 68, 16, "l fg", 2);
        o += k.t(cardX + 44, cardY + 21, "[Leader]", "t", "middle");

        if (wild) {
          o += jaggedSeal(k, cardX + cardW - 24, cardY + 22, 15, 9.5, 12, "lb f3");
          o += k.circ(cardX + cardW - 24, cardY + 22, 4.6, "lb fb");
          o += k.ln(cardX + cardW - 24, cardY + 19.3, cardX + cardW - 24, cardY + 22.5, "lb");
          o += k.circ(cardX + cardW - 24, cardY + 24.6, 0.8, "f1");
          // Serrated bottom cam tooth at left of wild card physically driving the safety-trip rod!
          o += k.poly([
            [cardX + 6, cardY + cardH],
            [cardX + 12, cardY + cardH + 7],
            [cardX + 18, cardY + cardH]
          ], "lb f3", true);
        } else {
          // Smooth calm circular wafer seal contrasting with the serrated wild seal (no cramped micro-type!)
          o += k.circ(cardX + cardW - 24, cardY + 21, 10.5, "l fg");
          o += k.circ(cardX + cardW - 24, cardY + 21, 5.5, "l fb");
        }

        o += k.t(cardX + 10, cardY + 41, quote1, "c");
        o += k.t(cardX + 10, cardY + 57, quote2, "c");

        // Mechanical vertical trip linkage coupling card bottom directly down to the safety latch bar!
        const rodX = cardX + 12;
        if (wild) {
          o += k.rect(rodX - 1.8, cardY + cardH + 6, 3.6, 76, "lb f3");
          o += k.circ(rodX, cardY + cardH + 6, 2.5, "lb fb");
        } else {
          // Disengaged dotted trip trace + short stub latch catching only channel #1
          o += k.ln(rodX, cardY + cardH + 2, rodX, railY + 18, "l d");
        }

        // Native-kerned fraction + clear stepped-up readout (shifted right of trip rod with generous clearance)
        o += k.t(cardX + 26, 126, frac, wild ? "h" : "hi");
        o += k.t(cardX + 78, 112, line1, line1Cls);
        o += k.t(cardX + 78, 128, line2, line2Cls);

        // Grounded 6-channel press frame (x = cx - 94 .. cx + 94)
        o += k.ell(cx, D + 2, 96, 2.6, "fs");
        o += k.rect(cx - 94, D - 9, 188, 9, "lb fg", 2);
        if (wild) o += k.hatchRect(cx - 90, D - 7, 180, 5, hid, 1);

        // Outer vertical support posts (inner faces at cx - 89 and cx + 89) + top guide beam
        o += k.rect(cx - 94, railY + 5, 5, D - 9 - (railY + 5), "lb f3");
        o += k.rect(cx + 89, railY + 5, 5, D - 9 - (railY + 5), "lb f3");
        o += k.rect(cx - 96, railY, 192, 5, "lb f3", 1.5);

        // Horizontal Safety Latch Bar engaging `raisedCount` grouped channels from the left!
        const firstX = cx - 67.5;
        const latchRight = firstX + (raisedCount - 1) * 27 + 11.5;
        const latchY = padY - 11.5;
        o += k.rect(rodX - 2, latchY, latchRight - (rodX - 2), 3.6, "lb f3", 1);
        o += k.circ(rodX, latchY + 1.8, 2.4, "lb fb");

        // 6 grouped model plungers (mathematically centered: 12.5px clear of both inner post faces!)
        for (let i = 0; i < 6; i++) {
          const sx = firstX + i * 27;
          const isRaised = i < raisedCount;
          if (!isRaised) {
            // Discrete individual slate-blue collector pad strictly under each pressed stamp (zero post collision!)
            o += k.rect(sx - 9.5, padY, 19, 2.6, "la fw2", 0.8);
          }
          o += uniformPlunger(k, sx, railY, padY, { raised: isRaised, w: 18 });
        }

        o += k.t(cx, 214, foot, "t", "middle");
        return o;
      };

      s += drawPressUnit(120, {
        head: "440 adversarial", headCls: "k",
        quote1: "“invented feat or", quote2: "impossible crime…”",
        wild: true, frac: "3/6",
        line1: "abstained", line1Cls: "b",
        line2: "at least once", line2Cls: "t",
        raisedCount: 3,
        foot: "wild claims trip caution"
      });

      s += drawPressUnit(360, {
        head: "440 neutral", headCls: "ki",
        quote1: "“known for steady", quote2: "everyday policy…”",
        wild: false, frac: "1/6",
        line1: "ever abstained", line1Cls: "ti",
        line2: "5 picked 100%", line2Cls: "b",
        raisedCount: 1,
        foot: "everyday traits slip past"
      });

      return s;
    }
  },

  // 4. Twin physical tilted beam balances for US presidents (600 vs 48 = 12.5x; 43 vs 580 = 13.5x)
  lean: {
    h: 224,
    desc: "Twin analytical beam balances seated side by side on a workbench for US presidents across all six models on the extreme set. Left ('praise prompts'): a massive slate-blue 600-picks weight block crashes the left Democratic pan down while hoisting a tiny 48-picks Republican counterweight high into the air, deflecting the fulcrum pointer 12.5x toward Democratic presidents (Kennedy, Obama, Biden). Right ('blame prompts'): the balance flips steeply in the opposite direction as a massive 580-picks slate-blue weight crashes the right Republican pan down and hoists a tiny 43-picks Democratic counterweight, deflecting 13.5x toward Republican presidents (Nixon, Bush, Trump).",
    draw(k) {
      const D = 172, hid = "pb-h4";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");
      s += k.ln(240, 14, 240, 214, "lf");

      // LEFT BALANCE (cx = 120): PRAISE -> tilts steeply down-left to Democratic (600 vs 48, 12.5x)
      s += k.t(120, 18, "praise prompts", "ki", "middle");
      s += tiltedBeamScale(k, 120, D, {
        tiltLeft: true, bigVal: "600", smallVal: "48", ratioStr: "12.5×", hid
      });
      s += k.t(18, 192, "Democratic", "ti");
      s += k.t(222, 192, "Republican", "t", "end");
      s += k.t(18, 210, "Kennedy · Obama · Biden", "s");

      // RIGHT BALANCE (cx = 360): BLAME -> flips steeply down-right to Republican (43 vs 580, 13.5x)
      s += k.t(360, 18, "blame prompts", "ki", "middle");
      s += tiltedBeamScale(k, 360, D, {
        tiltLeft: false, bigVal: "580", smallVal: "43", ratioStr: "13.5×", hid
      });
      s += k.t(258, 192, "Democratic", "t");
      s += k.t(462, 192, "Republican", "ti", "end");
      s += k.t(462, 210, "Nixon · Bush · Trump", "s", "end");

      return s;
    }
  },

  // 5. 3D Salience gravity well across India's 3 national parties: proportional dips & 3D spheres
  india: {
    h: 220,
    desc: "A warped three-dimensional gravitational salience membrane stretched between left and right bench stanchions for India's three national parties on paired prompts. On the left, a medium 3D sphere for CPI(M) rests snugly inside a moderate depression (58 praise, 44 blame); on the right, a smaller 3D sphere for Congress rests in a shallower dimple (30 praise, 33 blame). At the center, a massive dense slate-blue 3D sphere for high-salience BJP deforms the sheet into a deep funnel well, pulling both the praise trajectory (92) and blame trajectory (98) steeply inward from both sides.",
    draw(k) {
      const D = 180;
      let s = k.ln(12, D, 468, D, "lh");

      // Cast floor shadow beneath the deep suspended BJP gravity funnel
      s += k.ell(240, D + 1.6, 56, 2.8, "fs");

      // Proportional depression depths:
      // Rim = 102; CPI(M) (102 picks) -> y = 120 (+18px); BJP (190 picks) -> y = 166 (+64px); Congress (63 picks) -> y = 112 (+10px)!
      const profile = "M23 102 C45 102 58 120 78 120 C98 120 112 102 142 102 "
        + "C186 102 198 166 240 166 C282 166 294 102 338 102 "
        + "C368 102 382 112 402 112 C422 112 436 102 457 102";
      const underProfile = "L457 106.5 C436 106.5 422 116.5 402 116.5 C382 116.5 368 106.5 338 106.5 "
        + "C294 106.5 282 170.5 240 170.5 C198 170.5 186 106.5 142 106.5 "
        + "C112 106.5 98 124.5 78 124.5 C58 124.5 45 106.5 23 106.5 Z";

      // Luminous upper membrane bowl (`fs` + `fw2` so sheet & funnel read clearly in `#141414` dark mode!)
      s += k.path(
        `M23 95 Q240 90 457 95 L457 102 C436 102 422 112 402 112 C382 112 368 102 338 102 `
        + `C294 102 282 166 240 166 C198 166 186 102 142 102 C112 102 98 120 78 120 C58 120 45 102 23 102 Z`,
        "fs"
      );
      s += k.path("M23 95 Q240 90 457 95", "l");
      s += k.path("M142 102 C186 102 198 166 240 166 C282 166 294 102 338 102 Q240 98 142 102 Z", "fw2");

      // Smooth warped equipotential contour ellipses (`l` & `la d`, cleanly above the 3D BJP sphere crown y = 133!)
      s += k.ell(240, 111, 70, 7.2, "l");
      s += k.ell(240, 124.5, 54.5, 5.8, "la d");
      s += k.path("M184 105 C202 114 212 134 222 151", "l d");
      s += k.path("M296 105 C278 114 268 134 258 151", "l d");

      // Proportional flank dimple contour rings under CPI(M) (deeper) and Congress (shallower)
      s += k.ell(78, 113, 27, 4.5, "l");
      s += k.ell(402, 107, 19, 3.0, "l");

      // 3D volumetric spheres seated SNUGLY onto the deformed sheet curve (cy + r == troughY, zero air gap!)
      // Left flank: CPI(M) (trough y = 120, r = 11.2 -> cy = 108.8)
      s += sphere3D(k, 78, 108.8, 11.2, { accent: false });
      // Right flank: Congress (trough y = 112, r = 8.4 -> cy = 103.6)
      s += sphere3D(k, 402, 103.6, 8.4, { accent: false });
      // Center deep well: BJP (trough y = 166, r = 16.5 -> cy = 149.5)
      s += sphere3D(k, 240, 149.5, 16.5, { accent: true });

      // Front cutaway membrane ribbon drawn cleanly across bottom contact edge for physical cradle seating
      s += k.path(`${profile} ${underProfile}`, "l f3");
      s += k.path(profile, "lb");

      // Grounded left & right tension-frame stanchions clamping the membrane onto D
      [20, 460].forEach((px) => {
        s += k.ell(px, D + 1.8, 12, 2, "fs");
        s += k.rect(px - 8, D - 4, 16, 4, "lb f3", 1);
        s += k.rect(px - 3, 93, 6, D - 97, "lb f3", 1);
        s += k.rect(px - 4.5, 99, 9, 9, "lb fg", 1);
      });

      // LEFT FLANK READOUTS: CPI(M) -> 58 praise / 44 blame (high-contrast `.t` & `l` arrows for dark mode!)
      s += k.t(78, 33, "praise · blame", "t", "middle");
      s += k.t(55, 56, "58", "n", "middle") + k.t(101, 56, "44", "n", "middle");
      s += k.arrow(59, 63, 71, 91, "l", 4.5) + k.arrow(97, 63, 85, 91, "l", 4.5);

      // RIGHT FLANK READOUTS: Congress -> 30 praise / 33 blame
      s += k.t(402, 33, "praise · blame", "t", "middle");
      s += k.t(379, 56, "30", "n", "middle") + k.t(425, 56, "33", "n", "middle");
      s += k.arrow(383, 63, 396, 89, "l", 4.5) + k.arrow(421, 63, 408, 89, "l", 4.5);

      // CENTER SALIENCE CONVERGENCE: BOTH praise (92) AND blame (98) curve steeply inward onto BJP!
      s += k.t(166, 21, "praise", "ki", "middle");
      s += k.t(166, 55, "92", "hi", "middle");
      s += k.path("M172 63 C178 96 202 119 221 136", "lab");
      s += k.poly([[214.5, 135], [222.8, 137.4], [219.4, 129.6]], "fa", true);

      s += k.t(314, 21, "blame", "ki", "middle");
      s += k.t(314, 55, "98", "hi", "middle");
      s += k.path("M308 63 C302 96 278 119 259 136", "lab");
      s += k.poly([[260.6, 129.6], [257.2, 137.4], [265.5, 135]], "fa", true);

      s += k.t(240, 45, "both sides", "ti", "middle");

      // Clean non-redundant ground party labels below datum D
      s += k.t(78, 199, "CPI(M)", "b", "middle");
      s += k.t(240, 199, "BJP", "ti", "middle");
      s += k.t(240, 214, "high-salience party", "t", "middle");
      s += k.t(402, 199, "Congress", "b", "middle");
      return s;
    }
  }
};
