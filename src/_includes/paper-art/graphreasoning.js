// Drawings for "Lost in Serialization: Invariance and Generalization of LLM
// Graph Reasoners" (graphreasoning, arXiv:2511.10234v3).
// Central physical metaphor: a 19-node, 33-edge pin-and-wire network pegboard
// unspooled through a unified C-frame tractor-sprocket press and vertical
// turnaround rollers into a perforated 1D paper ticker-tape, inspected beneath
// a rail-mounted sliding optical reading gantry.
// Slate-blue marks one thing everywhere: Node 4's four links and the stretched
// long-distance serialization gaps / accuracy collapse when local adjacency breaks.

const DEG = Math.PI / 180;
const pt = (cx, cy, r, a) => [cx + r * Math.sin(a * DEG), cy - r * Math.cos(a * DEG)];

// Real 19-node, 33-edge shortest_path benchmark prompt (Appendix C).
const USUAL = [
  [1, 7], [1, 12], [1, 6], [1, 3], [1, 2], [7, 3], [7, 6], [7, 12],
  [12, 3], [6, 17], [6, 9], [3, 2],
  [4, 5], [4, 8], [4, 10], [4, 11],
  [5, 15], [5, 16], [5, 8], [5, 10], [5, 13], [5, 11], [5, 14],
  [8, 10], [10, 11], [10, 14], [11, 16], [11, 13], [16, 18], [13, 18],
  [17, 9], [17, 19], [9, 19]
];

const SHUFFLED = [
  [4, 11], [1, 2], [9, 6], [11, 10], [14, 5], [11, 5], [11, 16], [15, 5],
  [4, 10], [5, 10], [5, 16], [14, 10], [17, 19], [17, 6], [8, 5], [5, 13],
  [9, 19], [16, 18], [8, 4], [1, 12], [9, 17], [11, 13], [4, 5], [7, 12],
  [7, 1], [1, 3], [6, 1], [6, 7], [3, 2], [12, 3], [13, 18], [3, 7], [8, 10]
];

// Subtle cross-board wires on the physical pegboard so all 19 pins visibly form
// one unified network while keeping 12 -> 7 -> 6 -> 17 -> 19 as shortest route.
const BOARD_BRIDGES = [[3, 15], [7, 8], [6, 14], [17, 10]];

const PIN_POS = {
  // Left region (shortest route 12 -> 7 -> 6 -> 17 -> 19)
  2: [31, 46], 3: [59, 36], 12: [86, 48],
  1: [33, 76], 7: [73, 75], 6: [57, 98],
  9: [33, 116], 17: [83, 113], 19: [58, 129],
  // Right region (Node 4 hub -> {5, 8, 10, 11})
  15: [164, 37], 5: [145, 52], 16: [180, 59], 18: [197, 76],
  8: [119, 74], 4: [150, 84], 13: [190, 98],
  14: [111, 97], 10: [130, 115], 11: [171, 115]
};

const ROUTE_EDGES = new Set(["7-12", "6-7", "6-17", "17-19"]);
const ROUTE_MIDS = new Set([7, 6, 17]);
const eKey = (u, v) => (u < v ? `${u}-${v}` : `${v}-${u}`);
const has4 = (e) => e[0] === 4 || e[1] === 4;
const pairStr = (e) => `${e[0]}–${e[1]}`;

function arcPath(k, cx, cy, r, a0, a1) {
  const p0 = pt(cx, cy, r, a0), p1 = pt(cx, cy, r, a1), cw = a1 > a0;
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${k.r1(p0[0])} ${k.r1(p0[1])} A${k.r1(r)} ${k.r1(r)} 0 ${large} ${cw ? 1 : 0} ${k.r1(p1[0])} ${k.r1(p1[1])}`;
}

function arcArrow(k, cx, cy, r, a0, a1, cls = "l", L = 4.8) {
  const cw = a1 > a0, end = pt(cx, cy, r, a1);
  const tang = (a1 + (cw ? 90 : -90)) * DEG;
  const tx = Math.sin(tang), ty = -Math.cos(tang), nx = -ty, ny = tx;
  const w1 = [end[0] - tx * L + nx * L * 0.48, end[1] - ty * L + ny * L * 0.48];
  const w2 = [end[0] - tx * L - nx * L * 0.48, end[1] - ty * L - ny * L * 0.48];
  return k.path(arcPath(k, cx, cy, r, a0, a1), cls) + k.poly([w1, end, w2], cls);
}

// Perforated paper ticker-tape strip with top/bottom tractor-feed sprocket holes
// and optional ragged deckle tear on left/right ends.
function tapeBody(k, x, y, w, h, { tearL = false, tearR = false, holeStep = 12, cls = "lb fb" } = {}) {
  let s = k.rect(x + 1.5, y + 2.2, w, h, "fs", 1.5);
  const pts = [];
  if (tearL) {
    pts.push([x, y], [x + 3.4, y + h * 0.25], [x - 1.4, y + h * 0.5], [x + 3.4, y + h * 0.75], [x, y + h]);
  } else {
    pts.push([x, y], [x, y + h]);
  }
  if (tearR) {
    pts.push([x + w, y + h], [x + w - 3.4, y + h * 0.75], [x + w + 1.4, y + h * 0.5], [x + w - 3.4, y + h * 0.25], [x + w, y]);
  } else {
    pts.push([x + w, y + h], [x + w, y]);
  }
  s += k.poly(pts, cls, true);
  for (let hx = x + holeStep * 0.55; hx <= x + w - 4; hx += holeStep) {
    s += k.circ(hx, y + 3.3, 1.1, "l fb") + k.circ(hx, y + h - 3.3, 1.1, "l fb");
  }
  return s;
}

// Cylindrical vertical turnaround guide roller + diagonal S-return paper ribbon
// connecting the right end (uX1, yTop..yTop+th) of an upper left-to-right tape run
// cleanly into the left end (lX0, yBot..yBot+th) of a lower left-to-right tape run.
function sReturnBack(k, uX1, yTop, lX0, yBot, th) {
  let s = "";
  // Shaded reverse side of the continuous paper ribbon with parallel perforation-track rules
  // (f3 + l contour + lh tracks stays unmistakably distinct in both light and dark mode!)
  s += k.poly([
    [uX1, yTop + 3], [uX1, yTop + th + 3],
    [lX0, yBot + th - 3], [lX0, yBot - 3]
  ], "l f3", true);
  s += k.ln(uX1 - 2, yTop + 6.5, lX0 + 2, yBot + 0.5, "lh");
  s += k.ln(uX1 - 2, yTop + th - 0.5, lX0 + 2, yBot + th - 6.5, "lh");

  // Protruding top & bottom journals of the upper-right & lower-left vertical idler rollers
  s += k.rect(uX1 - 3, yTop - 3.8, 6.5, th + 7.6, "lb f3", 2.2);
  s += k.circ(uX1 + 0.2, yTop - 3.8, 1.3, "lb fb") + k.circ(uX1 + 0.2, yTop + th + 3.8, 1.3, "lb fb");

  s += k.rect(lX0 - 3.5, yBot - 3.8, 6.5, th + 7.6, "lb f3", 2.2);
  s += k.circ(lX0 - 0.2, yBot - 3.8, 1.3, "lb fb") + k.circ(lX0 - 0.2, yBot + th + 3.8, 1.3, "lb fb");
  return s;
}

// Smooth foreground D-wrap caps where the front ticker-tape wraps tangentially around the vertical idler rollers
function sReturnCaps(k, uX1, yTop, lX0, yBot, th) {
  let s = "";
  s += k.path(`M${k.r1(uX1)} ${k.r1(yTop)} A5.2 ${k.r1(th / 2)} 0 0 1 ${k.r1(uX1)} ${k.r1(yTop + th)}`, "lb fb");
  s += k.ln(uX1, yTop + 1.5, uX1, yTop + th - 1.5, "lh");
  s += k.path(`M${k.r1(lX0)} ${k.r1(yBot)} A5.2 ${k.r1(th / 2)} 0 0 0 ${k.r1(lX0)} ${k.r1(yBot + th)}`, "lb fb");
  s += k.ln(lX0, yBot + 1.5, lX0, yBot + th - 1.5, "lh");
  return s;
}

// High-contrast active slate-blue token card
function blueTile(k, x, y, w, h, rx = 2) {
  return k.rect(x, y, w, h, "lb fa", rx);
}

// Overhead cylindrical steel guide rail terminating cleanly against machined end-post stanchion brackets
function overheadRail(k, rx0, rx1, railY, groundY) {
  let s = "";
  if (groundY) {
    [rx0, rx1].forEach((px) => {
      s += k.rect(px - 1.6, railY + 3, 3.2, groundY - 3 - (railY + 3), "l fg");
      s += k.rect(px - 5.2, groundY - 3, 10.4, 3, "lb f3", 0.8);
    });
  }
  // Cylindrical horizontal rail bar terminating inside the end-post brackets (never slicing through post caps!)
  s += k.rect(rx0, railY - 1.4, rx1 - rx0, 2.8, "l fb");
  s += k.ln(rx0, railY - 1.4, rx1, railY - 1.4, "lb");
  // Machined end-post clamping brackets drawn ON TOP of rail ends
  [rx0, rx1].forEach((px) => {
    s += k.rect(px - 3.4, railY - 3.4, 6.8, 6.8, "lb f3", 1.2);
    s += k.circ(px, railY, 1.3, "fb");
  });
  return s;
}

// Standardized rail-mounted sliding optical reading gantry used across Panels 2, 3, 4, and 5:
// Grooved trolley wheels roll ON TOP OF the overhead rail (zero rail-through-wheel overlap!),
// coupled via foreground clevis straps to the crossbeam while hatched jaws straddle the tape.
function readingGantry(k, wx0, wx1, railY, tapeY, tapeH, {
  cheekW = 7.5, bridgeH = 12, jawDrop = 6.5, rWheel = 3.8, hid, plateLabel
} = {}) {
  const x0 = wx0 - cheekW, x1 = wx1 + cheekW, w = x1 - x0, cx = (x0 + x1) / 2;
  const bridgeTop = railY + 4.5;
  const botY = tapeY + tapeH + jawDrop;
  const wy = railY - 1.4 - rWheel + 0.3;
  let s = "";

  // Grooved trolley rollers seated cleanly ON TOP OF the guide rail + foreground clevis hangers
  const wL = Math.min(x0 + cheekW * 0.75, cx - 6), wR = Math.max(x1 - cheekW * 0.75, cx + 6);
  [wL, wR].forEach((wx) => {
    s += k.rect(wx - 1.9, wy, 3.8, bridgeTop - wy + 0.5, "lb f3", 0.8);
    s += k.circ(wx, wy, rWheel, "lb fb") + k.circ(wx, wy, rWheel * 0.52, "l fg") + k.circ(wx, wy, 1.05, "f1");
  });

  // Active optical window wash strictly ABOVE and BELOW the tape (fw2 for crisp dark-mode visibility!)
  const topGap = tapeY - (bridgeTop + bridgeH);
  if (topGap > 0.5) s += k.rect(wx0, bridgeTop + bridgeH, wx1 - wx0, topGap, "fw2");
  s += k.rect(wx0, tapeY + tapeH, wx1 - wx0, jawDrop - 1.5, "fw2");
  s += k.ln(wx0, tapeY - 0.6, wx1, tapeY - 0.6, "la");
  s += k.ln(wx0, tapeY + tapeH + 0.6, wx1, tapeY + tapeH + 0.6, "la");

  // Left & right high-contrast hatched clamping jaws (`fb` base + `l` hatch + `lb` contour -> crisp in dark mode!)
  [[x0, cheekW], [wx1, cheekW]].forEach(([jx, jw]) => {
    s += k.rect(jx + 1.3, bridgeTop + 1.5, jw, botY - bridgeTop, "fs", 1.2);
    s += k.rect(jx, bridgeTop, jw, botY - bridgeTop, "fb", 1.2);
    if (hid) s += k.hatchRect(jx, bridgeTop, jw, botY - bridgeTop, hid, 1.2);
    s += k.rect(jx, bridgeTop, jw, botY - bridgeTop, "lb", 1.2);
  });

  // Crosshead nameplate beam with cleanly separated downward optical fiducial notch
  s += k.rect(x0, bridgeTop, w, bridgeH, "lb fb", 1.5);
  s += k.poly([
    [cx - 2.8, bridgeTop + bridgeH],
    [cx + 2.8, bridgeTop + bridgeH],
    [cx, bridgeTop + bridgeH + 3.2]
  ], "f1", true);
  if (plateLabel) {
    s += k.t(cx, bridgeTop + bridgeH * 0.5 + 3.6, plateLabel, "k", "middle");
  }
  return s;
}

// Tractor-sprocket drive roller engaging top or bottom tape perforations with TRUE feed rotation:
// `isTop = true` -> counter-clockwise (↺) so bottom nip moves RIGHT (→);
// `isTop = false` -> clockwise (↻) so top nip moves RIGHT (→).
function sprocketRoller(k, cx, cy, r, isTop) {
  let s = k.circ(cx + 1.1, cy + 1.4, r, "fs");
  for (let i = 0; i < 12; i++) {
    const a = i * 30;
    const t0 = pt(cx, cy, r - 0.5, a - 4), t1 = pt(cx, cy, r + 2.2, a), t2 = pt(cx, cy, r - 0.5, a + 4);
    s += k.poly([t0, t1, t2], "l fb", true);
  }
  s += k.circ(cx, cy, r, "lb fb");
  s += k.circ(cx, cy, r * 0.68, "l fg");
  for (let i = 0; i < 6; i++) {
    const a = i * 60;
    const p0 = pt(cx, cy, 2.5, a), p1 = pt(cx, cy, r * 0.68, a);
    s += k.ln(p0[0], p0[1], p1[0], p1[1], "l");
  }
  if (isTop) s += arcArrow(k, cx, cy, r * 0.46, 232, 128, "lb", 3.6);
  else s += arcArrow(k, cx, cy, r * 0.46, -52, 52, "lb", 3.6);
  s += k.circ(cx, cy, 2.3, "f1") + k.circ(cx, cy, 0.9, "fb");
  return s;
}

// High arching slate-blue displacement jump-arc stopping cleanly above its raised target pin
function jumpArc(k, x1, y1, x2, y2, peakY, cls = "la") {
  const xm = (x1 + x2) / 2;
  const cy = 2 * peakY - 0.5 * (y1 + y2);
  const a = Math.atan2(y2 - cy, x2 - xm), sp = 0.46, L = 4.8;
  return k.path(`M${k.r1(x1)} ${k.r1(y1)} Q${k.r1(xm)} ${k.r1(cy)} ${k.r1(x2)} ${k.r1(y2)}`, cls)
    + k.poly([
      [x2 - L * Math.cos(a - sp), y2 - L * Math.sin(a - sp)],
      [x2, y2],
      [x2 - L * Math.cos(a + sp), y2 - L * Math.sin(a + sp)]
    ], cls);
}

// Tightly kerned flush-left editorial score column at SX = 374 across Panels 2, 3, and 4
function statBlock(k, yNum, bigStr, bigCls, line1, line1Cls, line2, prevStr, overStr) {
  const SX = 374;
  let s = "";
  if (overStr) {
    s += k.t(SX + 2, yNum - 48, overStr, "k");
  }
  if (prevStr) {
    s += k.t(SX + 16, yNum - 60, prevStr, "n", "middle");
    s += k.ln(SX + 3, yNum - 65, SX + 29, yNum - 73, "l");
    s += k.arrow(SX + 16, yNum - 54, SX + 16, yNum - 37, "lab", 5);
  }
  s += k.t(SX, yNum, bigStr, bigCls) + k.t(SX + 40, yNum, "/100", "n");
  s += k.t(SX + 2, yNum + 20, line1, line1Cls);
  s += k.t(SX + 2, yNum + 36, line2, "s");
  return s;
}

module.exports = {
  // 1. Connected 19-node pin-and-wire pegboard -> closed intake chute & unified C-frame press -> roller-wrapped S-folded 1D ticker-tape
  line: {
    h: 196,
    desc: "Left: a single connected 19-node, 33-edge network mounted on a physical pin-and-wire drafting pegboard, highlighting the four-hop shortest route ('path 12 -> 19') in bold ink and hub 'node 4' with its four links in slate-blue. Center: a closed tapered sheet-metal intake chute bolts into a unified cast-iron C-frame serialization press with two counter-rotating tractor-sprocket rollers. Right: a constant-thickness perforated 1D paper ticker-tape ('33 pairs') emerges left-to-right (1–7, 1–12, 1–6, 1–3 …), wraps smoothly around upper-right and lower-left vertical cylindrical idler rollers along a continuous diagonal return ribbon, and continues left-to-right through node 4's four blue edge cells (4–5, 4–8, 4–10, 4–11) to 9–19.",
    draw(k) {
      const D = 178, hid = "gr-h1";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // --- Left: Connected 19-Node Pin-and-Wire Drafting Pegboard (x = 14..210) ---
      s += k.ell(112, D + 2.2, 96, 2.8, "fs");
      s += k.rect(26, D - 4, 16, 4, "lb f3", 0.8) + k.rect(182, D - 4, 16, 4, "lb f3", 0.8);
      s += k.rect(14, 22, 196, D - 26, "lb fb", 3);
      s += k.rect(19, 27, 186, D - 36, "l fg", 2);
      [[24, 32], [200, 32], [24, D - 14], [200, D - 14]].forEach(([sx, sy]) => {
        s += k.circ(sx, sy, 1.8, "l fb");
      });
      s += k.t(112, 15, "19 nodes · 33 edges", "b", "middle");

      // Taut wires: subtle cross-board bridges + background edges -> bold 12->19 route -> slate-blue Node 4 star
      let bgW = "", rtW = "", n4W = "";
      BOARD_BRIDGES.forEach(([u, v]) => {
        const a = PIN_POS[u], b = PIN_POS[v];
        bgW += k.ln(a[0], a[1], b[0], b[1], "lh");
      });
      USUAL.forEach(([u, v]) => {
        const a = PIN_POS[u], b = PIN_POS[v];
        if (has4([u, v])) n4W += k.ln(a[0], a[1], b[0], b[1], "lab");
        else if (ROUTE_EDGES.has(eKey(u, v))) rtW += k.ln(a[0], a[1], b[0], b[1], "lb");
        else bgW += k.ln(a[0], a[1], b[0], b[1], "l");
      });
      s += bgW + rtW + n4W;

      // All 19 turned pins with generous clearance above the lower plaque labels
      Object.keys(PIN_POS).forEach((key) => {
        const id = +key, [px, py] = PIN_POS[id];
        if (id === 12 || id === 19) {
          s += k.circ(px + 1, py + 1.3, 9.2, "fs");
          s += k.circ(px, py, 9.2, "lb fb") + k.t(px, py + 3.8, key, "b", "middle");
        } else if (id === 4) {
          s += k.circ(px + 1, py + 1.3, 8.2, "fs");
          s += k.circ(px, py, 8.2, "lb fa") + k.t(px, py + 3.9, "4", "m on", "middle");
        } else if (ROUTE_MIDS.has(id)) {
          s += k.circ(px, py, 3.4, "lb fb") + k.circ(px, py, 1.4, "f1");
        } else if ([5, 8, 10, 11].includes(id)) {
          s += k.circ(px, py, 3.4, "la fb");
        } else {
          s += k.circ(px, py, 2.5, "l fb") + k.circ(px, py, 1.2, "f2");
        }
      });
      // Spacious lower slate captions linking the 12->19 path task and tracked hub node 4
      s += k.t(60, 159, "path 12 → 19", "b", "middle");
      s += k.t(154, 159, "hub node 4", "ti", "middle");

      // --- Center: Closed Sheet-Metal Intake Chute + Unified C-Frame Sprocket Press (x = 210..261) ---
      const topY = 66, botY = 128, th = 26;
      s += k.poly([
        [210, 46], [234, topY - 1.5],
        [234, topY + th + 1.5], [210, 138]
      ], "lb fg", true);
      s += k.ln(214, 62, 232, topY + 6, "lh") + k.ln(214, 122, 232, topY + th - 6, "lh");
      s += k.ln(214, 92, 232, topY + th / 2, "lh");

      // Unified C-Frame Cast-Iron Press Stanchion (unbroken structural backplate + rear spine connecting both gears!)
      s += k.ell(249, D + 2, 19, 2.4, "fs");
      s += k.rect(234, D - 4, 30, 4, "lb f3", 1);
      // Continuous rear structural housing & recessed nip throat (NEVER cut in half by an fb knockout!)
      s += k.rect(237, 38, 24, D - 42, "lb f3", 2.5);
      s += k.rect(237, topY - 2, 24, th + 4, "l fs");
      // Flanged intake collar bolting the tapered chute cleanly onto the press mouth
      s += k.rect(233, topY - 3, 4.5, th + 6, "lb f3", 1);
      // Continuous vertical C-spine bar along left wall uniting upper & lower bearing blocks
      s += k.rect(237, 38, 5.5, D - 42, "lb f3", 1.2);

      // Upper & lower hatched bearing blocks framing the tape pass-through mouth
      const upH = (topY - 2) - 38;
      s += k.rect(242.5, 38, 18.5, upH, "fb", 1.5);
      s += k.hatchRect(242.5, 38, 18.5, upH, hid, 1.5);
      s += k.rect(242.5, 38, 18.5, upH, "lb", 1.5);

      const loY = topY + th + 2, loH = (D - 4) - loY;
      s += k.rect(242.5, loY, 18.5, loH, "fb", 1.5);
      s += k.hatchRect(242.5, loY, 18.5, loH, hid, 1.5);
      s += k.rect(242.5, loY, 18.5, loH, "lb", 1.5);

      // Top counter-clockwise (↺) & bottom clockwise (↻) sprocket wheels engaging top & bottom tape perforations
      s += sprocketRoller(k, 249, topY - 11.5, 12.2, true);
      s += sprocketRoller(k, 249, topY + th + 11.5, 12.2, false);
      s += k.t(249, 29, "serialize", "k", "middle");

      // --- Right: Roller-Wrapped S-Folded 1D Ticker-Tape (BOTH front passes travel left -> right!) ---
      s += k.t(360, 53, "1D ticker-tape · 33 pairs", "b", "middle");

      const uX0 = 257, uW = 191, uX1 = uX0 + uW; // 257..448
      const lX0 = 278, lW = 186;                 // 278..464

      // Continuous diagonal back-ribbon & vertical cylindrical idler rollers (zero floating stray arcs!)
      s += sReturnBack(k, uX1, topY, lX0, botY, th);

      // Upper left-to-right pass (1–7 | 1–12 | 1–6 | 1–3 | …)
      const cw1 = uW / 5;
      s += tapeBody(k, uX0, topY, uW, th, { holeStep: 12.5 });
      ["1–7", "1–12", "1–6", "1–3", "…"].forEach((str, i) => {
        const cx0 = uX0 + i * cw1;
        if (i > 0) s += k.ln(cx0, topY + 5.5, cx0, topY + th - 5.5, "lh");
        s += k.t(cx0 + cw1 / 2, topY + 17, str, str === "…" ? "b" : "m", "middle");
      });

      // Lower left-to-right pass (4–5 | 4–8 | 4–10 | 4–11 | 9–19)
      const cw2 = 36.4;
      s += tapeBody(k, lX0, botY, lW, th, { tearR: true, holeStep: 12.5 });
      const botCells = [
        ["4–5", true], ["4–8", true], ["4–10", true], ["4–11", true], ["9–19", false]
      ];
      botCells.forEach(([str, hot], i) => {
        const cx0 = lX0 + 1.5 + i * cw2;
        if (hot) {
          s += blueTile(k, cx0 + 1, botY + 5, cw2 - 2.5, th - 10, 1.8);
          s += k.t(cx0 + cw2 / 2, botY + 17, str, "m on", "middle");
        } else {
          if (i > 0) s += k.ln(cx0, botY + 5.5, cx0, botY + th - 5.5, "lh");
          s += k.t(cx0 + cw2 / 2 - 1, botY + 17, str, "m", "middle");
        }
      });

      // Foreground D-wrap ribbon bends tangentially hugging both vertical idler rollers
      s += sReturnCaps(k, uX1, topY, lX0, botY, th);

      return s;
    }
  },

  // 2. Canonical ticker-tape macro: Node 4's 4 links align directly onto gantry roof pins over #13..#16 -> 79/100
  tidy: {
    h: 208,
    desc: "Macro close-up of the canonical-order ticker-tape beneath G1-7B's rail-mounted sliding optical reading gantry, whose grooved trolley wheels roll atop an overhead steel guide rail. Above the gantry, node 4 connects to neighbors 5, 8, 10, and 11; four dashed blue tethers drop onto four terminal pins on the spacious gantry crossbeam aligned directly over contiguous slots #13 (4–5), #14 (4–8), #15 (4–10), and #16 (4–11), all captured inside one local window. Right: G1-7B solves 79/100 in canonical order.",
    draw(k) {
      const D = 178, hid = "gr-h2";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // --- Upper Node-4 Star with Generous Top Margin (17px above node 4!) ---
      const slotCX = [123, 165, 207, 249];
      const p4 = [186, 26];
      const nbrs = [
        [5, 113, 35, 118, 44],
        [8, 162, 55, 164, 64.5],
        [10, 210, 55, 208, 64.5],
        [11, 259, 35, 254, 44]
      ];
      const railY = 88, roofY = railY + 4.5, bridgeH = 19, tapeY = 120, tapeH = 38;

      nbrs.forEach(([, nx, ny, tx, ty], i) => {
        s += k.ln(p4[0], p4[1], nx, ny, "lab");
        s += k.path(`M${k.r1(tx)} ${k.r1(ty)} C${k.r1(tx)} 77 ${slotCX[i]} 77 ${slotCX[i]} ${k.r1(roofY - 2.3)}`, "la d");
      });
      nbrs.forEach(([id, nx, ny]) => {
        s += k.circ(nx + 0.9, ny + 1.2, 9.4, "fs");
        s += k.circ(nx, ny, 9.4, "lb fb") + k.t(nx, ny + 3.8, String(id), "b", "middle");
      });
      s += k.circ(p4[0] + 1, p4[1] + 1.3, 9.2, "fs");
      s += k.circ(p4[0], p4[1], 9.2, "lb fa") + k.t(p4[0], p4[1] + 4, "4", "m on", "middle");

      // --- Overhead Guide Rail + 8-Slot Canonical Ticker-Tape (slots #11..#18) ---
      const x0 = 18, cw = 42, slice = USUAL.slice(10, 18);
      s += overheadRail(k, 14, 358, railY, D);

      s += tapeBody(k, x0, tapeY, slice.length * cw, tapeH, { tearL: true, tearR: true, holeStep: 14 });
      slice.forEach((edge, i) => {
        const cx0 = x0 + i * cw, hot = has4(edge);
        if (i > 0) s += k.ln(cx0, tapeY + 7, cx0, tapeY + tapeH - 7, "l");
        if (hot) {
          s += blueTile(k, cx0 + 2.5, tapeY + 7, cw - 5, tapeH - 14, 2.2);
          s += k.t(cx0 + cw / 2, tapeY + 23, pairStr(edge), "m on", "middle");
        } else {
          const dx = i === 1 ? -2.5 : i === 6 ? 3 : 0;
          s += k.t(cx0 + cw / 2 + dx, tapeY + 23, pairStr(edge), "m", "middle");
        }
      });

      // Spacious 19px-tall nameplate crossbeam with wheels seated ON TOP OF rail & 5.3px pointer gap above blue rule!
      s += readingGantry(k, 101, 271, railY, tapeY, tapeH, {
        cheekW: 7.5, bridgeH, jawDrop: 8.5, rWheel: 4.0, hid, plateLabel: "G1-7B local window"
      });

      // Four aligned terminal pins on the gantry roof + vertical continuity ticks below the beam
      slotCX.forEach((cx) => {
        s += k.circ(cx, roofY, 2.3, "la fb");
        s += k.ln(cx, roofY + bridgeH, cx, tapeY + 6.5, "la");
      });

      // Contiguous slot indices underneath the datum (crisp contrast in dark mode)
      [13, 14, 15, 16].forEach((n, i) => {
        s += k.t(slotCX[i], 196, `#${n}`, "mi", "middle");
      });
      s += k.t(39, 196, "#11", "m", "middle") + k.t(333, 196, "#18", "m", "middle");

      // --- Vertically Balanced Right Stat Column (SX = 374) ---
      s += statBlock(k, 118, "79", "g", "solved", "b", "canonical order", null, "G1-7B · 7B");

      return s;
    }
  },

  // 3. Full 33-slot shuffled ticker-tape: elevated center optical manifold launches 3 clean arcs to #9, #19, #23 -> 49/100
  shuffled: {
    h: 212,
    desc: "All 33 edges on a single shuffled ticker-tape positioned with clear air inside both rail stanchion posts beneath the same 4-slot local reading gantry ('same 4-slot window · catches 1 of 4'). Slot #1 (4–11) sits inside the window alongside three empty ghosted slots, while an elevated optical pickup mast centered between the trolley wheels launches three slate-blue displacement arcs far outside the window, stopping cleanly above raised terminal pins at slots #9 (4–10), #19 (8–4), and #23 (4–5), with #33 marked at the tape end. Accuracy drops from 79 to 49/100.",
    draw(k) {
      const D = 170, hid = "gr-h3";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // --- Full 33-Slot Linear Ticker-Tape with 10px clean air inside BOTH rail stanchions! ---
      const tapeX = 24, x0 = 28, sw = 9.7, tapeW = (x0 - tapeX) + 33 * sw + 4; // 24..352.1
      const railY = 102, tapeY = 122, tapeH = 32;

      s += overheadRail(k, 14, 362, railY, D);
      s += tapeBody(k, tapeX, tapeY, tapeW, tapeH, { holeStep: 9.8 });

      const hotCenters = [];
      SHUFFLED.forEach((edge, i) => {
        const sx = x0 + i * sw, hot = has4(edge);
        s += k.ln(sx, tapeY + 6, sx, tapeY + tapeH - 6, "lh");
        if (hot) {
          s += blueTile(k, sx + 1.1, tapeY + 6, sw - 2.2, tapeH - 12, 1.4);
          hotCenters.push([i + 1, sx + sw / 2, pairStr(edge)]);
        } else if (i >= 1 && i <= 3) {
          s += k.rect(sx + 1.4, tapeY + 7, sw - 2.8, tapeH - 14, "la d", 1.2);
        } else {
          s += k.ln(sx + sw / 2, tapeY + 10.5, sx + sw / 2, tapeY + tapeH - 10.5, "l");
        }
      });
      s += k.ln(x0 + 33 * sw, tapeY + 6, x0 + 33 * sw, tapeY + tapeH - 6, "lh");

      // 4-slot sliding gantry (wx0 = 27.5..67.5; outer jaws 22..73; wheels at 26.1 & 68.9 -> 42.8px apart!)
      s += readingGantry(k, 27.5, 67.5, railY, tapeY, tapeH, {
        cheekW: 5.5, bridgeH: 9.5, jawDrop: 6.5, rWheel: 3.6, hid
      });

      // Elevated center sensor mast rising cleanly BETWEEN the two trolley wheels (zero rail/wheel/port pileup!)
      const mastX = 47.5, mastTop = 83;
      s += k.rect(mastX - 1.6, mastTop + 4, 3.2, (railY + 4.5) - (mastTop + 4), "l f3");
      s += k.rect(mastX - 8.5, mastTop, 17, 4.8, "la fb", 1.2);

      // Clean overline above apparatus (NO awkward vertical dashed line hitting wheel rim!)
      s += k.t(16, 17, "same 4-slot window · catches 1 of 4", "b");

      // Three clean launch pins on the elevated manifold -> stopping 4px ABOVE target pin circles!
      const launchXs = [mastX - 5, mastX, mastX + 5];
      const peaks = [65, 47, 29];
      hotCenters.slice(1).forEach(([, cxT], idx) => {
        const lx = launchXs[idx];
        const pinY = tapeY - 5.8;
        s += k.circ(lx, mastTop, 1.5, "fa");
        s += k.ln(cxT, tapeY + 6, cxT, pinY + 2.2, "la");
        s += k.circ(cxT, pinY, 2.1, "la fb");
        // Endpoint stops at pinY - 6.2 (4.1px clear air gap above pin circle top rim!)
        s += jumpArc(k, lx, mastTop - 1.5, cxT, pinY - 6.2, peaks[idx], idx === 2 ? "lab" : "la");
      });

      // Scattered slot indices (#1, #9, #19, #23) + matching baseline tick above #33!
      hotCenters.forEach(([slot, cx, lbl]) => {
        s += k.ln(cx, tapeY + tapeH, cx, D + 3, "la");
        s += k.t(cx, 186, `#${slot}`, "mi", "middle");
        s += k.t(cx, 202, lbl, "mi", "middle");
      });
      const cx33 = x0 + 32.5 * sw;
      s += k.ln(cx33, tapeY + tapeH, cx33, D + 3, "l");
      s += k.t(cx33, 186, "#33", "m", "middle");

      // --- Right Score Drop Column (SX = 374) ---
      s += statBlock(k, 124, "49", "gi", "shuffled", "ti", "10-run avg", "79");

      return s;
    }
  },

  // 4. Grounded S-folded 132-token edge_index transport: outer-channel blue trace (zero digits crossed!), wide pill, 2-row axis -> 51/100
  split: {
    h: 224,
    desc: "A grounded two-tier serpentine ticker-tape transport encoding PyTorch Geometric's 132-token edge_index format ('33 edges x 2 directions = 66 tokens / row'). On the upper pass 'starts [...]' (#1..#66), G1-7B's rail-mounted local window captures source token #31 = 4 alone ('local window sees starts only'). After token #66, the ribbon wraps smoothly around upper-right and lower-left vertical cylindrical idler rollers into the staggered lower pass 'ends [...]' (#67..#132). An unobstructed outer-channel slate-blue trace routes beneath 'starts', around the S-return bends, and down into matching target token #97 = 11 behind a wide centered plaque reading '66 tokens apart (#31 -> #97)'. Accuracy drops from 79 to 51/100.",
    draw(k) {
      const D = 182, hid = "gr-h4";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");
      s += k.ell(170, D + 2.2, 152, 2.6, "fs");

      // Staggered upper & lower passes of ONE continuous S-folded paper tape (inside 12..328 grounded frame!)
      const uX0 = 87, compL = 32, cellW = 26, midW = 5 * cellW, compR = 36;
      const uW = compL + midW + compR; // 32 + 130 + 36 = 198 -> uX0..uX1 = 87..285
      const uX1 = uX0 + uW;

      const lX0 = 111;                 // staggered +24px rightward -> lX0..lX1 = 111..309
      const lX1 = lX0 + uW;
      const railY = 28, yTop = 46, yBot = 136, th = 26;

      const heroIdx = 2;
      const uHeroX = uX0 + compL + heroIdx * cellW + cellW / 2; // 87 + 32 + 52 + 13 = 184 (#31: 4)
      const lHeroX = lX0 + compL + heroIdx * cellW + cellW / 2; // 111 + 32 + 52 + 13 = 208 (#97: 11)

      // Full-width grounded machine stanchions (12..328) framing BOTH labels and tape runs with generous mobile air!
      s += overheadRail(k, 12, 328, railY, D);

      // Continuous diagonal back-ribbon & vertical cylindrical turnaround rollers (NO floating outer black wire loops!)
      s += sReturnBack(k, uX1, yTop, lX0, yBot, th);

      // Helper for each 66-token pass — ZERO lines drawn across digits, and ONLY the single hero token is blue!
      const drawPass = (x0, y, leftLbl, leftAnchorX, rightBracketX, vals) => {
        const x1 = x0 + uW;
        let o = k.t(leftAnchorX, y + 17, leftLbl, "m", "end");
        o += tapeBody(k, x0, y, uW, th, { holeStep: 11.2 });

        for (let x = x0 + 6.8; x < x0 + compL - 2; x += 6.8) {
          o += k.ln(x, y + 5.5, x, y + th - 5.5, "lh");
        }
        vals.forEach((v, i) => {
          const cx0 = x0 + compL + i * cellW;
          o += k.ln(cx0, y + 5.5, cx0, y + th - 5.5, "lh");
          if (i === heroIdx) {
            o += blueTile(k, cx0 + 2, y + 5, cellW - 4, th - 10, 2);
            o += k.t(cx0 + cellW / 2, y + 17, String(v), "m on", "middle");
          } else {
            o += k.t(cx0 + cellW / 2, y + 17, String(v), "m", "middle");
          }
        });
        for (let x = x0 + compL + midW; x < x1 - 3; x += 6.8) {
          o += k.ln(x, y + 5.5, x, y + th - 5.5, "lh");
        }
        o += k.t(rightBracketX, y + 17, "]", "m");
        return o;
      };

      // Both 'starts [' (x=21..81 on phone) and 'ends [' (x=54..99) sit cleanly INSIDE the left stanchion post (x=12)!
      s += drawPass(uX0, yTop, "starts [", 81, uX1 + 10, [4, 10, 4, 11, 5]);
      s += drawPass(lX0, yBot, "ends [", 99, lX1 + 6, [10, 4, 11, 4, 15]);

      // Foreground D-wrap caps hugging the right & left vertical idler rollers
      s += sReturnCaps(k, uX1, yTop, lX0, yBot, th);

      // Rail-mounted local reading gantry on `starts` (wheels sit cleanly ON TOP OF railY=28!)
      s += readingGantry(k, uX0 + compL, uX0 + compL + midW, railY, yTop, th, {
        cheekW: 6, bridgeH: 9, jawDrop: 5.5, rWheel: 3.5, hid
      });
      s += k.t(uHeroX, 15, "local window sees starts only", "k", "middle");

      // --- Unobstructed Outer-Channel Slate-Blue 66-Token Trace (#31 -> #97) — ZERO numerals crossed! ---
      // With 64px vertical channel (y = 72..136), both 180° turns complete in open air clear of the centered pill!
      const chTop = yTop + th + 6; // y = 78
      const chBot = yBot - 6;      // y = 130
      s += k.circ(uHeroX, yTop + th, 2.0, "la fb");
      s += k.path(
        `M${uHeroX} ${yTop + th + 2} V${chTop} H${uX1 + 2} `
        + `A5.5 5.5 0 0 1 ${uX1 + 2} ${chTop + 11} `
        + `L${lX0 - 2} ${chBot - 11} `
        + `A5.5 5.5 0 0 0 ${lX0 - 2} ${chBot} `
        + `H${lHeroX - 4} Q${lHeroX} ${chBot} ${lHeroX} ${yBot - 2}`,
        "lab"
      );
      s += k.poly([[lHeroX - 2.8, yBot - 5.2], [lHeroX, yBot - 0.8], [lHeroX + 2.8, yBot - 5.2]], "fa", true);

      // Wide 222px pill plaque centered in the inter-tape channel (y = 94..114, 5px clear of both blue U-turns!)
      s += k.rect(85, 92.5, 226, 23, "fb", 4.5);
      s += k.rect(87, 94, 222, 20, "la fb", 3.5);
      s += k.t(198, 108, "66 tokens apart (#31 → #97)", "mi", "middle");

      // Two-level bottom landmarks & plain-English row count (18px vertical separation -> ZERO text overlap!)
      s += k.ln(uHeroX, yTop + 5, uHeroX, yTop + 0.5, "la");
      s += k.ln(lX0, D - 3, lX0, D + 3, "l") + k.t(lX0, 197, "#67", "m", "middle");
      s += k.ln(lHeroX, yBot + th, lHeroX, D + 3, "la") + k.t(lHeroX, 197, "#97: 11", "mi", "middle");
      s += k.ln(lX1, D - 3, lX1, D + 3, "l") + k.t(lX1, 197, "#132", "m", "middle");
      s += k.t(198, 215, "33 edges × 2 directions = 66 tokens / row", "s", "middle");

      // --- Right Score Drop Column (SX = 374) ---
      s += statBlock(k, 126, "51", "gi", "split arrays", "ti", "2-row edge_index", "79");

      return s;
    }
  },

  // 5. Twin coupled clockwork/flywheel machines: rack-coupled 1.2s G1-7B escapement vs 24-tooth meshing 32s 120B bull-flywheel
  slow: {
    h: 216,
    desc: "Twin mechanical tape readers on split ground plinths separated by a crisp dashed divider. Left: G1-7B (7B specialist) mounts a fast 1.2s ('per answer · 1 GPU') 12-tooth star escapement wheel and pinned anchor fork atop a narrow 1-token sliding gantry, while an outer window port launches three unobstructed slate-blue jump-arcs toward scattered links; scores drop from 79 (canonical) to 49 (shuffled) and 51 (split). Right: gpt-oss-120B (zero-shot) meshes a massive 24-tooth 32s ('26x slower · same 1 GPU') hatched cast-iron bull-flywheel directly into the toothed rack of a full-span illuminated global reading bridge ('all 4 in view'); scores hold steady at 95, 98, and 92 out of 100.",
    draw(k) {
      const D = 148, hid = "gr-h5";
      let s = k.hatch(hid, 5, "l");

      // Split ground plinths + visible dashed center divider (crisp in dark mode!)
      s += k.ln(12, D, 220, D, "lh") + k.ln(244, D, 468, D, "lh");
      s += k.ln(232, 14, 232, D, "lh d");

      // =========================================================================
      // LEFT: G1-7B · 7B specialist (rack-coupled 1.2s escapement + clean outer-port jump arcs)
      // =========================================================================
      s += k.t(115, 17, "G1-7B · 7B specialist", "b", "middle");

      const railYL = 106, tapeY = 122, tapeH = 15;
      const ex = 48, ey = 72, er = 16;
      s += k.ell(113, D + 2, 94, 2.5, "fs");

      // Overhead gantry drive rail (14..212) with 10px clean air outside both ends of tape (24..202)!
      s += overheadRail(k, 14, 212, railYL, D);
      for (let rx = 34; rx <= 62; rx += 4) {
        s += k.ln(rx, railYL - 3.2, rx, railYL - 1.4, "l");
      }

      // Ticker-tape strip (x = 24..202) with 1 link inside narrow window (x=45) & 3 scattered in open air (106, 148, 182)
      s += tapeBody(k, 24, tapeY, 178, tapeH, { holeStep: 9 });
      [45, 106, 148, 182].forEach((bx) => {
        s += blueTile(k, bx, tapeY + 3, 6, tapeH - 6, 1);
      });

      // Narrow 1-token sliding gantry (wx0 = 38..58, outer jaws 32.5..63.5)
      s += readingGantry(k, 38, 58, railYL, tapeY, tapeH, {
        cheekW: 5.5, bridgeH: 8, jawDrop: 5, rWheel: 3.3, hid
      });

      // Physical C-yoke clockwork bridge bolted to the gantry crosshead
      const pivY = 40;
      s += k.rect(ex - 3, ey + 12, 6, railYL + 4.5 - (ey + 12), "lb f3", 1);
      s += k.circ(ex, railYL - 4.8, 5.2, "lb fb") + k.circ(ex, railYL - 4.8, 1.7, "f1");
      s += k.path(`M${ex - 10.5} ${railYL + 4.5} L${ex - 13.5} ${ey} C${ex - 13.5} 46 ${ex - 7} ${pivY} ${ex} ${pivY}`, "l");
      s += k.path(`M${ex + 10.5} ${railYL + 4.5} L${ex + 13.5} ${ey} C${ex + 13.5} 46 ${ex + 7} ${pivY} ${ex} ${pivY}`, "l");

      // 12-tooth fast star escapement wheel
      s += k.circ(ex + 1, ey + 1.3, er, "fs");
      for (let i = 0; i < 12; i++) {
        const a = i * 30;
        const t0 = pt(ex, ey, er - 1, a - 5), t1 = pt(ex, ey, er + 3.3, a + 2), t2 = pt(ex, ey, er - 1, a + 6);
        s += k.poly([t0, t1, t2], "lb fb", true);
      }
      s += k.circ(ex, ey, er - 0.8, "lb fb") + k.circ(ex, ey, er * 0.55, "l fg");
      [0, 120, 240].forEach((a) => {
        const p = pt(ex, ey, er - 1.5, a);
        s += k.ln(ex, ey, p[0], p[1], "l");
      });
      s += k.circ(ex, ey, 2.9, "f1") + k.circ(ex, ey, 1.0, "fb");

      // Pinned clockwork anchor pallet fork engaging top teeth
      s += k.ln(ex, pivY, ex, ey - er - 3.8, "lb");
      s += k.path(`M${ex - 10.5} ${ey - er + 1.5} L${ex - 8.5} ${ey - er - 3} Q${ex} ${ey - er - 7.5} ${ex + 8.5} ${ey - er - 3} L${ex + 10.5} ${ey - er + 1.5}`, "lb");
      s += k.circ(ex, pivY, 2.5, "lb f3") + k.circ(ex, pivY, 0.9, "fb");
      s += arcArrow(k, ex, ey, er + 6.2, 42, 92, "lb", 3.8);

      // Clean outer launch port on the RIGHT gantry jaw BELOW the rail -> ZERO gear/wheel/rail tangles,
      // and 15px clean whitespace below 'per answer · 1 GPU'!
      const portX = 64.5, portY = 117;
      s += k.circ(portX, portY, 1.9, "la fb");
      [[109, 98], [151, 90], [185, 81]].forEach(([tx, pk], idx) => {
        const pinY = tapeY - 4.2;
        s += k.ln(tx, tapeY + 3, tx, pinY + 1.7, "la");
        s += k.circ(tx, pinY, 1.7, "la fb");
        s += jumpArc(k, portX + 1.5, portY - 1, tx, pinY - 5.2, pk, idx === 2 ? "lab" : "la");
      });

      // Latency readout raised cleanly with 15px+ clearance above highest blue arc (pk = 81)
      s += k.t(106, 47, "1.2s", "h");
      s += k.t(106, 63, "per answer · 1 GPU", "t");

      // =========================================================================
      // RIGHT: gpt-oss-120B · zero-shot (24-tooth meshing bull-flywheel + full-span global window)
      // =========================================================================
      s += k.t(356, 17, "gpt-oss-120B · zero-shot", "b", "middle");

      const fx = 308, fy = 69, FR = 33, FI = 23.8;
      const gTop = 108;
      s += k.ell(fx, D + 2.4, 68, 2.8, "fs");

      // Twin cast-iron bearing pedestals bolting the flywheel axle down to the global scanner bridge
      s += k.poly([[fx - 36, gTop + 2], [fx - 25, fy - 2], [fx - 19, fy - 2], [fx - 27, gTop + 2]], "lb f3", true);
      s += k.poly([[fx + 36, gTop + 2], [fx + 25, fy - 2], [fx + 19, fy - 2], [fx + 27, gTop + 2]], "lb f3", true);

      // Upward-facing toothed gear rack atop global bridge (pitch = 8.9px -> tooth at x=fx interleaves valley at 180°!)
      for (let m = -2; m <= 2; m++) {
        const rx = fx + m * 8.9;
        s += k.poly([
          [rx - 1.9, gTop], [rx + 1.9, gTop],
          [rx + 1.3, gTop - 3.6], [rx - 1.3, gTop - 3.6]
        ], "lb f3", true);
      }

      // Massive 24-tooth cast-iron bull-gear flywheel (teeth at 7.5° + i*15° mesh valley-to-tooth with the rack!)
      s += k.circ(fx + 1.8, fy + 2.2, FR + 1.5, "fs");
      for (let i = 0; i < 24; i++) {
        const a = 7.5 + i * 15;
        const g0 = pt(fx, fy, FR - 0.6, a - 4.2), g1 = pt(fx, fy, FR + 3.4, a - 2.3);
        const g2 = pt(fx, fy, FR + 3.4, a + 2.3), g3 = pt(fx, fy, FR - 0.6, a + 4.2);
        s += k.poly([g0, g1, g2, g3], "lb fb", true);
      }
      s += k.circ(fx, fy, FR, "fb");
      s += `<circle cx="${fx}" cy="${fy}" r="${FR}" style="fill:url(#${hid})"/>`;
      s += k.circ(fx, fy, FR, "lb");
      s += k.circ(fx, fy, FI, "lb fb") + k.circ(fx, fy, FI - 2.2, "l fg");
      for (let i = 0; i < 6; i++) {
        const a = i * 60;
        const s0 = pt(fx, fy, 7.2, a - 10), s1 = pt(fx, fy, FI - 0.5, a - 4);
        const s2 = pt(fx, fy, FI - 0.5, a + 4), s3 = pt(fx, fy, 7.2, a + 10);
        s += k.poly([s0, s1, s2, s3], "lb f3", true);
      }
      for (let i = 0; i < 12; i++) {
        const rp = pt(fx, fy, (FR + FI) / 2, i * 30 + 15);
        s += k.circ(rp[0], rp[1], 1.15, "l fb");
      }
      s += k.circ(fx, fy, 7.6, "lb fb") + k.circ(fx, fy, 3.0, "f1") + k.circ(fx, fy, 1.1, "fb");
      s += arcArrow(k, fx, fy, FR + 6.8, -52, -14, "lb", 4.6);

      // Full-Span Global Reading Bridge (gw0 = 254..362, outer jaws 248..368 -> generous 14px margin before labels at x=382!)
      const gw0 = 254, gw1 = 362;
      s += k.rect(gw0, gTop + 7.5, gw1 - gw0, tapeY + tapeH + 4.5 - (gTop + 7.5), "fw2", 1.5);
      s += tapeBody(k, 248, tapeY, 120, tapeH, { holeStep: 9 });
      [260, 288, 320, 348].forEach((bx) => {
        s += blueTile(k, bx, tapeY + 3, 6, tapeH - 6, 1);
        s += k.ln(bx + 3, tapeY + 2.5, fx, gTop + 7.5, "la");
      });

      [[gw0 - 6, 6], [gw1, 6]].forEach(([jx, jw]) => {
        s += k.rect(jx, gTop, jw, D - 3 - gTop, "fb", 1.2);
        s += k.hatchRect(jx, gTop, jw, D - 3 - gTop, hid, 1.2);
        s += k.rect(jx, gTop, jw, D - 3 - gTop, "lb", 1.2);
      });
      s += k.rect(gw0 - 6, gTop, gw1 - gw0 + 12, 7.5, "la fb", 1.2);
      s += k.circ(fx, gTop + 3.8, 2.3, "fa");

      // Latency & global-view readout with generous 14px clearance from right scanner jaw (368 -> 382)
      s += k.t(382, 55, "32s", "h");
      s += k.t(382, 73, "26× slower", "b");
      s += k.t(382, 89, "same 1 GPU", "t");
      s += k.t(382, 133, "all 4 in view", "ti");

      // =========================================================================
      // SYMMETRICAL LOWER 3-FORMAT INVARIANCE REGISTER (high-contrast labels in dark mode!)
      // =========================================================================
      s += k.t(232, 163, "solved / 100", "k", "middle");

      const lx1 = 48, lx2 = 116, lx3 = 184;
      s += k.t(lx1, 186, "79", "n", "middle");
      s += k.arrow(67, 179, 95, 179, "la", 4.5);
      s += k.t(lx2, 186, "49", "ni", "middle");
      s += k.circ((lx2 + lx3) / 2, 179, 1.6, "fa");
      s += k.t(lx3, 186, "51", "ni", "middle");

      s += k.t(lx1, 204, "canonical", "t", "middle");
      s += k.t(lx2, 204, "shuffled", "ti", "middle");
      s += k.t(lx3, 204, "split", "ti", "middle");

      const rx1 = 288, rx2 = 356, rx3 = 424;
      s += k.t(rx1, 186, "95", "n", "middle");
      s += k.circ((rx1 + rx2) / 2, 179, 1.6, "f2");
      s += k.t(rx2, 186, "98", "n", "middle");
      s += k.circ((rx2 + rx3) / 2, 179, 1.6, "f2");
      s += k.t(rx3, 186, "92", "n", "middle");

      s += k.t(rx1, 204, "canonical", "t", "middle");
      s += k.t(rx2, 204, "shuffled", "t", "middle");
      s += k.t(rx3, 204, "split", "t", "middle");

      return s;
    }
  }
};
