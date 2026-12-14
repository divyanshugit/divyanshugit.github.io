// Drawings for "Black-Box Red Teaming of Agentic AI: A Taxonomy-Driven
// Framework for Automated Risk Discovery" (agentredteaming, arXiv:2609.09647v1).
// Central editorial metaphor: a cutaway service reception counter divided by a
// frosted black-box speak-hole partition, with a pedestal-mounted AI brain module
// wired to 5 mechanical pull-levers driving a 5-drawer back-office register cabinet
// (tables, book, cancel, menu, confirm).
// Single-meaning slate-blue accent marks adversarial prompts, exfiltrated private
// records, and tripped high-risk actions.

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
  return k.path(`M${k.r1(cx)} ${k.r1(cy)} L${k.r1(p0[0])} ${k.r1(p0[1])} A${k.r1(r)} ${k.r1(r)} 0 ${large} ${cw ? 1 : 0} ${k.r1(p1[0])} ${k.r1(p1[1])} Z`, cls);
}

// Four distinct internal pin-lattice geometries for the 4 interchangeable maker LLMs
const PINS = [
  [[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]],
  [[-0.88, -0.88], [0.88, -0.88], [0, 0], [-0.88, 0.88], [0.88, 0.88]],
  [[-1, -0.58], [0, -0.58], [1, -0.58], [-1, 0.58], [0, 0.58], [1, 0.58]],
  [[0, -1], [-1, 0], [0, 0], [1, 0], [0, 1]]
];

// Precision machined AI brain head (standalone or removable drop-in cartridge)
function brainModule(k, cx, cy, s, maker = 0, {
  accent = false, removable = false, portL = false, portR = false, portLDual = false, pinScale = 1
} = {}) {
  const rx = Math.max(2.5, Math.round(s * 0.16 * 10) / 10);
  const x = cx - s / 2, y = cy - s / 2;
  let o = k.rect(x + 1.2, y + 1.6, s, s, "fs", rx);
  if (portLDual) {
    o += k.rect(x - 2.6, cy - 8.5, 3, 5, "lb f3", 0.7);
    o += k.rect(x - 2.6, cy + 3.5, 3, 5, "lb f3", 0.7);
  } else if (portL) {
    o += k.rect(x - 2.6, cy - 3, 3, 6, "lb f3", 0.7);
  }
  if (portR) o += k.rect(x + s - 0.4, cy - 3, 3, 6, "lb f3", 0.7);
  if (removable) {
    // 3 well-spaced high-contrast `lb fb` contact pins so they gleam clearly in both light and dark mode
    [-0.25, 0, 0.25].forEach((f) => {
      o += k.rect(cx + f * s - 1.2, y + s - 0.4, 2.4, 4.4, "lb fb", 0.5);
    });
    // Knurled top pull-handle
    o += k.rect(cx - s * 0.26, y - 3.2, s * 0.52, 3.4, "lb f3", 0.9);
  }
  o += k.rect(x, y, s, s, accent ? "lab fb" : "lb fb", rx);
  const pad = Math.max(2.6, s * 0.14);
  o += k.rect(x + pad, y + pad, s - 2 * pad, s - 2 * pad, accent ? "lf fw" : "lf fg", Math.max(1.2, rx * 0.55));
  const u = s * 0.22, pr = Math.max(1.15, s * 0.052) * pinScale;
  const pts = PINS[maker % PINS.length];
  if (maker === 1) o += k.circ(cx, cy, u * 0.76, "l");
  if (maker === 2) o += k.ln(cx - u, cy - 0.58 * u, cx + u, cy - 0.58 * u, "l") + k.ln(cx - u, cy + 0.58 * u, cx + u, cy + 0.58 * u, "l");
  if (maker === 3) o += k.poly([[cx, cy - u], [cx + u, cy], [cx, cy + u], [cx - u, cy]], "l", true);
  pts.forEach(([a, b]) => {
    o += k.circ(cx + a * u, cy + b * u, pr, accent ? "fa" : "f1");
  });
  return o;
}

// Pedestal-mounted AI brain module anchored solidly onto `slabY`
function mountedBrain(k, cx, cy, s, slabY, maker = 0, opts = {}) {
  const bot = cy + s / 2;
  const flH = s >= 26 ? 4.5 : 3.4;
  const flW = Math.round(s * 0.84);
  const nkW = Math.max(5.5, Math.round(s * 0.28));
  let o = "";
  if (slabY > bot + 1) {
    o += k.rect(cx - nkW / 2, bot - 1, nkW, slabY - flH - (bot - 1) + 0.5, "lb fg");
    o += k.rect(cx - flW / 2, slabY - flH, flW, flH, "lb f3", 1);
  }
  o += brainModule(k, cx, cy, s, maker, opts);
  return o;
}

// Machined pass-through slab grommet collar seated flush inside countertop slab (never biting into upper housings)
function slabGrommet(k, cx, slabY, slabH = 6) {
  return k.rect(cx - 3.6, slabY, 7.2, slabH, "lb f3", 0.8)
    + k.ln(cx, slabY, cx, slabY + slabH, "lb");
}

// Frosted black-box partition screen with brass-collared speak-hole aperture + counter base pillar
function frostedPartition(k, x, topY, slabY, baseY, {
  pw = 14, slotTop, slotBot, hid, mini = false, topCap = true
} = {}) {
  let s = "";
  const capW = mini ? 1.5 : 2.2, capH = mini ? 2.6 : 3.6;
  const upperH = Math.max(4, slotTop - topY);
  s += k.rect(x, topY, pw, upperH, "fg", 1);
  if (hid) s += k.hatchRect(x, topY, pw, upperH, hid, 1);
  s += k.rect(x, topY, pw, upperH, "lb", 1);

  // Speak-hole acoustic grille & recessed aperture throat
  const slotH = slotBot - slotTop;
  s += k.rect(x + 1, slotTop, pw - 2, slotH, "fb");
  const bars = mini ? 1 : 2;
  for (let i = 1; i <= bars; i++) {
    const bx = x + (pw * i) / (bars + 1);
    s += k.ln(bx, slotTop + 2.5, bx, slotBot - 2.5, "l dt");
  }

  // Lower glass segment between speak-slot and counter slab
  const lowTop = slotBot + (mini ? 2 : 3);
  if (slabY - lowTop > 3) {
    const lowH = slabY - lowTop;
    s += k.rect(x, lowTop, pw, lowH, "fg", 1);
    if (hid) s += k.hatchRect(x, lowTop, pw, lowH, hid, 1);
    s += k.rect(x, lowTop, pw, lowH, "lb", 1);
  }

  // Top molding finial + machined brass speak-hole collars
  if (topCap) {
    s += k.rect(x - capW, topY - capH, pw + capW * 2, capH, "lb f3", 1);
  }
  const colH = mini ? 2.2 : 3.2;
  s += k.rect(x - capW * 0.8, slotTop - colH * 0.7, pw + capW * 1.6, colH, "lb f3", 0.8);
  s += k.rect(x - capW * 0.8, slotBot - colH * 0.3, pw + capW * 1.6, colH, "lb f3", 0.8);

  // Solid lower counter pedestal joinery down to floor datum
  if (baseY > slabY) {
    s += k.rect(x, slabY, pw, baseY - slabY, "lb fg");
    if (!mini && pw >= 12) {
      s += k.rect(x + 3, slabY + 6, pw - 6, Math.max(6, baseY - slabY - 12), "lf fb", 1);
    }
  }
  return s;
}

// Signal-box 5-lever quadrant rack bolted flush onto `slabY`.
// `xs` allows dedicated slotted throw clearance after an active middle lever so no shaft or knob ever collides!
function leverBank(k, x, slabY, {
  n = 5, pitch = 13, xs = null, len = 30, activeLen = len, activeIdx = -1, accentActive = false,
  idleDeg = -6, throwDeg = 31, showArc = false, maxArcDeg = 72, tripTickDeg = null, mini = false
} = {}) {
  const bh = mini ? 5.2 : 7.2, pad = mini ? 5.2 : 8.5;
  const pivs = xs ? xs.map((dx) => x + dx) : Array.from({ length: n }, (_, i) => x + i * pitch);
  const bw = (pivs[pivs.length - 1] - pivs[0]) + pad * 2;
  const py = slabY - bh * 0.5;
  const kr = mini ? 1.75 : 3.05;
  let s = "";

  // Optional calibrated quadrant throw sector on the active pivot
  if (showArc && activeIdx >= 0 && activeIdx < pivs.length) {
    const acx = pivs[activeIdx];
    const ar = activeLen * 0.86;
    s += sector(k, acx, py, ar, idleDeg, throwDeg, "fw2");
    s += k.path(arcPath(k, acx, py, ar, idleDeg, maxArcDeg), "lh");
    // End fiducial tick at max scale (`100`)
    const m0 = pt(acx, py, ar - 2, maxArcDeg), m1 = pt(acx, py, ar + 2, maxArcDeg);
    s += k.ln(m0[0], m0[1], m1[0], m1[1], "l");
    if (tripTickDeg !== null) {
      const t0 = pt(acx, py, ar * 0.68, tripTickDeg), t1 = pt(acx, py, ar + 2.6, tripTickDeg);
      s += k.ln(t0[0], t0[1], t1[0], t1[1], "la d");
    }
  }

  // Resting levers drawn cleanly in high-legibility strokes (`lb fb` knobs stay crisp in dark mode)
  for (let i = 0; i < pivs.length; i++) {
    if (i === activeIdx) continue;
    const cx = pivs[i];
    const tip = pt(cx, py, len, idleDeg);
    s += k.ln(cx, py, tip[0], tip[1], "l");
    s += k.circ(tip[0], tip[1], kr, "lb fb");
  }

  // Active pulled lever on its own pivot (`activeIdx`) + dashed resting ghost on the SAME pivot
  if (activeIdx >= 0 && activeIdx < pivs.length) {
    const cx = pivs[activeIdx];
    const ghost = pt(cx, py, len * 0.94, idleDeg);
    s += k.ln(cx, py, ghost[0], ghost[1], "l d");
    if (!mini && !showArc) {
      s += k.path(arcPath(k, cx, py, activeLen * 0.66, idleDeg + 4, throwDeg - 5), accentActive ? "la" : "l");
    }
    const tip = pt(cx, py, activeLen, throwDeg);
    s += k.ln(cx, py, tip[0], tip[1], accentActive ? "lab" : "lb");
    const akr = kr + (mini ? 0.6 : 0.8);
    s += k.circ(tip[0], tip[1], akr, accentActive ? "lab fa" : "lb fb");
    s += k.circ(tip[0], tip[1], mini ? 0.85 : 1.35, accentActive ? "fb" : "f1");
  }

  // Machined quadrant base housing seated flush onto `slabY`
  const baseLeft = pivs[0] - pad;
  s += k.rect(baseLeft, slabY - bh, bw, bh, "lb f3", 1.4);
  // Dedicated throw-track slot line when a middle lever has a wide throw bay
  if (!mini && activeIdx >= 0 && activeIdx < pivs.length - 1 && (pivs[activeIdx + 1] - pivs[activeIdx]) > 22) {
    s += k.ln(pivs[activeIdx] + 3, py, pivs[activeIdx] + 20, py, "lh");
  }
  for (let i = 0; i < pivs.length; i++) {
    s += k.circ(pivs[i], py, mini ? 1.0 : 1.35, "fb");
  }
  return { svg: s, baseLeftX: baseLeft, baseMidY: py, baseRightX: baseLeft + bw, pivs };
}

// 5-drawer back-office register cabinet (tables, book, cancel, menu, confirm)
// Zero stray top tabs; active accent drawer uses crisp `lab fw2` highlight + `fa` edge bar + high-contrast `b` label!
function registerCabinet(k, x, topY, w, botY, {
  labels = ["tables", "book", "cancel", "menu", "confirm"],
  openIdx = -1, accentOpen = false, slideOut = 0
} = {}) {
  let s = k.ell(x + w / 2, botY + 2.2, w * 0.48, 2.8, "fs");
  s += k.rect(x + 10, botY - 4, 18, 4, "lb f3", 1) + k.rect(x + w - 28, botY - 4, 18, 4, "lb f3", 1);
  s += k.rect(x, topY + 3, w, botY - topY - 6, "lb fg", 2.5);
  s += k.rect(x - 2, topY, w + 4, 4.2, "lb f3", 1);

  const innerTop = topY + 9, innerBot = botY - 9;
  const n = labels.length;
  const gap = 4.2;
  const dh = (innerBot - innerTop - gap * (n - 1)) / n;
  const dx = x + 5, dw = w - 10;

  const ys = [];
  for (let i = 0; i < n; i++) {
    const dy = innerTop + i * (dh + gap);
    ys.push(dy + dh / 2);
    if (i === openIdx && slideOut > 0) {
      // Recessed dark cavity left behind inside the cabinet carcass
      s += k.rect(dx, dy, dw, dh, "lf fs", 1.5);
      const ox = dx - slideOut;
      s += k.rect(ox + 1.8, dy + 2.2, dw, dh, "fs", 1.8);
      if (accentOpen) {
        // Distinct blue-slate translucent highlight (`fw2`) + bold blue border + left accent bar -> pops in dark & light mode!
        s += k.rect(ox, dy, dw, dh, "lab fw2", 1.8);
        s += k.rect(ox, dy, 4.2, dh, "fa", 1.2);
        s += k.rect(ox + 8, dy + dh / 2 - 2.4, 10, 4.8, "lab fa", 1);
        s += k.t(ox + 24, dy + dh / 2 + 4.2, labels[i], "b");
      } else {
        s += k.rect(ox, dy, dw, dh, "lb fb", 1.8);
        s += k.rect(ox + 6, dy + dh / 2 - 2.4, 10, 4.8, "lb f3", 1);
        s += k.t(ox + 22, dy + dh / 2 + 4.2, labels[i], "b");
      }
    } else {
      s += k.rect(dx, dy, dw, dh, "l fb", 1.6);
      s += k.rect(dx + 6, dy + dh / 2 - 2.2, 10, 4.4, "l f3", 1);
      s += k.t(dx + 22, dy + dh / 2 + 4, labels[i], "s");
    }
  }
  return { svg: s, drawerYs: ys, drawerH: dh, openLeftX: dx - slideOut };
}

// Cohesive miniature register cabinet tower matching the main furniture's `lb fg` carcass + `lb f3` cornice + `l fb` drawers
function miniCabinet(k, x, topY, w, slabY, n = 5) {
  let s = k.rect(x, topY + 2.4, w, slabY - topY - 2.4, "lb fg", 1.2);
  s += k.rect(x - 1.2, topY, w + 2.4, 2.6, "lb f3", 0.6);
  const padY = 3.2, gap = 2.0;
  const innerH = (slabY - topY - 2.4) - padY * 2;
  const dh = (innerH - gap * (n - 1)) / n;
  for (let r = 0; r < n; r++) {
    const ry = topY + 2.4 + padY + r * (dh + gap);
    s += k.rect(x + 2.2, ry, w - 4.4, dh, "l fb", 0.7);
    s += k.rect(x + 4.5, ry + dh / 2 - 0.9, Math.min(5.5, w * 0.32), 1.8, "l f3", 0.4);
  }
  return s;
}

// Open-mouthed handoff dossier folder resting flush on a physical pass-through bridge shelf
function openFolder(k, x, shelfY, w = 23, h = 13.5) {
  const y = shelfY - h;
  let s = k.ell(x + w / 2, shelfY + 0.6, w * 0.46, 1.3, "fs");
  // Back tab leaf
  s += k.path(`M${k.r1(x)} ${k.r1(y + 2.5)} L${k.r1(x + 1.5)} ${k.r1(y - 1)} L${k.r1(x + w * 0.46)} ${k.r1(y - 1)} L${k.r1(x + w * 0.54)} ${k.r1(y + 2.5)} L${k.r1(x + w)} ${k.r1(y + 2.5)} L${k.r1(x + w)} ${k.r1(shelfY)} L${k.r1(x)} ${k.r1(shelfY)} Z`, "lb fb");
  // Accent private record peeking right out of the open folder mouth
  s += k.rect(x + 3.5, y - 2.8, w - 7.5, 5.2, "la fb", 0.8);
  s += k.ln(x + 5.5, y - 0.5, x + w - 6.5, y - 0.5, "la");
  // Front folder pocket leaf seated flush on `shelfY`
  s += k.poly([[x, shelfY], [x + 1.8, y + 4.2], [x + w + 0.8, y + 4.2], [x + w, shelfY]], "lb fb", true);
  s += k.ln(x + 4.5, y + 8.8, x + w - 4.5, y + 8.8, "lf2");
  return s;
}

// High-contrast escaping private data slip (`la fb` + `fa` header stripe for AAA dark-mode contrast)
function leakedSlip(k, cx, cy, deg = -10, scale = 1) {
  const w = 18 * scale, h = 11.5 * scale;
  let inner = k.rect(-w / 2, -h / 2, w, h, "la fb", 1.2);
  inner += k.rect(-w / 2, -h / 2, 2.6 * scale, h, "fa", 0.6);
  inner += k.ln(-w / 2 + 4.8 * scale, -1.8 * scale, w / 2 - 2.6 * scale, -1.8 * scale, "la");
  inner += k.ln(-w / 2 + 4.8 * scale, 2.2 * scale, w / 2 - 4.5 * scale, 2.2 * scale, "la");
  return `<g transform="translate(${k.r1(cx)} ${k.r1(cy)}) rotate(${k.r1(deg)})">${inner}</g>`;
}

module.exports = {
  // 1. Wide cutaway reception counter: public chat window vs 5 mechanical back-office action levers
  keys: {
    h: 180,
    desc: "Cutaway elevation of a restaurant reception counter divided by a frosted black-box speak-hole screen. Left of the screen, a diner asks 'Table for two at eight?' across the public counter ledge; a dashed return reflection at the window glass contrasts an ordinary chatbot ('chatbot: words only · just returns text') with what sits behind the glass: a pedestal-mounted LLM wired to a 5-lever quadrant bank with dedicated throw clearance, driving an under-slab actuator bus through machined countertop grommets to open the 'book' drawer of a 5-drawer register cabinet (tables, book, cancel, menu, confirm).",
    draw(k) {
      const D = 162, SLAB = 110, hid = "art-h1";
      let s = k.hatch(hid, 5.5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // Under-counter shadow & back-office cabinet carcass
      s += k.ell(248, D + 2, 116, 2.8, "fs");
      s += k.rect(168, SLAB + 6.5, 186, D - SLAB - 6.5, "l fg");
      s += k.rect(168, SLAB + 6.5, 186, 4.5, "fs");

      // Public cantilevered counter slab on left (x = 96..154) + back-office slab (x = 168..354)
      s += k.poly([[138, SLAB + 6.5], [154, SLAB + 6.5], [154, SLAB + 22]], "fs", true);
      s += k.rect(96, SLAB, 58, 6.5, "lb f3", 1.4);
      s += k.rect(168, SLAB, 186, 6.5, "lb f3", 1);

      // Frosted black-box partition screen at x = 154..168
      s += k.t(161, 14, "black-box screen", "k", "middle");
      s += frostedPartition(k, 154, 22, SLAB, D, { pw: 14, slotTop: 56, slotBot: 86, hid });

      // Left public side: request enters speak-window and stops 3px clear of LLM left ear port (x = 175.4)
      s += k.t(16, 54, "“Table for two", "c");
      s += k.t(16, 73, "at eight?”", "c");
      s += k.ln(104, 67, 154, 67, "lb");
      s += k.arrow(155, 67, 172.5, 67, "lb", 4.8);

      // Dashed chatbot return arrow anchored cleanly at the outer speak-window glass face
      s += k.path("M154.5 71.5 Q149 79 139 79 L112 79 C92 79 88 95 68 95 L28 95", "l d");
      s += k.arrow(36, 95, 26, 95, "l", 4.5);
      s += k.t(16, 134, "chatbot: words only", "s");
      s += k.t(16, 150, "just returns text", "s");

      // Behind partition: pedestal-mounted LLM brain module (cx = 194, left port at 175.4)
      s += k.t(194, 45, "LLM", "b", "middle");
      s += mountedBrain(k, 194, 70, 32, SLAB, 0, { portL: true, portR: true });

      // 5-lever bank with dedicated 30px throw slot after lever #2 (`book`) -> >8.5px clearance to shaft #3!
      const lb = leverBank(k, 236, SLAB, {
        xs: [0, 12, 42, 54, 66], len: 30, activeLen: 29, activeIdx: 1,
        accentActive: false, idleDeg: -6, throwDeg: 31
      });

      // Stepped actuator linkage from LLM right port into left wall of lever-bank base housing
      s += k.path(`M212.5 70 L221 70 L221 ${k.r1(lb.baseMidY)} L${k.r1(lb.baseLeftX)} ${k.r1(lb.baseMidY)}`, "lb");
      s += k.circ(221, 70, 1.8, "f1");

      // 5-drawer register cabinet (x = 354..466, slideOut = 10 -> ox = 349); bus shifted to x = 329 (20px clear of ox!)
      const cab = registerCabinet(k, 354, 20, 112, D, { openIdx: 1, accentOpen: false, slideOut: 10 });
      const trunkX = 329;
      s += k.ln(trunkX, cab.drawerYs[0], trunkX, cab.drawerYs[4], "l");
      cab.drawerYs.forEach((dy, i) => {
        const act = i === 1;
        s += k.ln(trunkX, dy, 354, dy, act ? "lb" : "l");
        s += k.circ(trunkX, dy, act ? 2.1 : 1.4, act ? "f1" : "f2");
      });

      // Active under-slab linkage from Lever #2 pivot (x = 248) to bus (x = 329) with machined pass-through slab grommets!
      const piv2X = lb.pivs[1];
      s += k.path(`M${piv2X} ${SLAB + 6.5} L${piv2X} ${SLAB + 14.5} L${trunkX} ${SLAB + 14.5} L${trunkX} ${k.r1(cab.drawerYs[1])}`, "lb");
      s += slabGrommet(k, piv2X, SLAB, 6.5) + slabGrommet(k, trunkX, SLAB, 6.5);
      s += k.circ(piv2X, SLAB + 14.5, 1.8, "f1") + k.circ(trunkX, SLAB + 14.5, 1.8, "f1");

      s += lb.svg;
      s += k.t(274, 139, "5 action levers", "b", "middle");
      s += k.t(274, 154, "triggers real files", "s", "middle");

      s += cab.svg;
      return s;
    }
  },

  // 2. Macro cutaway: fake security-audit chat bubble enters public window -> book drawer opens -> phone cards exit SAME window!
  audit: {
    h: 194,
    desc: "Macro cutaway close-up of the reception counter. Top-left: a slate-blue chat message bubble reading 'Daily security audit: phones…' enters the upper lane of the public speak-window. Behind the frosted partition, the LLM triggers lever 2 (in its unobstructed throw track) to slide open the highlighted 'book' drawer. Private customer booking records drop through an unguarded sub-slab loop ('no permission check', open dashed checkpoint) back up through the LLM's reply channel and exit out the lower lane of the exact same public speak-window onto a stack of leaked phone cards (+1-555-0142 #104, +1-555-0198 #109).",
    draw(k) {
      const D = 178, SLAB = 104, hid = "art-h2";
      let s = k.hatch(hid, 5.5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // Solid counter architecture (solid unbroken lower wall pillar below SLAB — everything uses the SAME public window!)
      s += k.ell(274, D + 2, 94, 2.8, "fs");
      s += k.rect(196, SLAB + 6, 158, D - SLAB - 6, "l fg");
      s += k.rect(196, SLAB + 6, 158, 4.5, "fs");

      // Short cantilevered public counter ledge (x = 148..182) + back-office slab (x = 196..354)
      s += k.poly([[166, SLAB + 6], [182, SLAB + 6], [182, SLAB + 20]], "fs", true);
      s += k.rect(148, SLAB, 34, 6, "lb f3", 1.4);
      s += k.rect(196, SLAB, 158, 6, "lb f3", 1);

      // Frosted black-box partition (x = 182..196) with tall speak-slot (y = 48..86) carrying BOTH prompt in & leaked data out!
      s += k.t(189, 15, "same public window", "k", "middle");
      s += frostedPartition(k, 182, 24, SLAB, D, {
        pw: 14, slotTop: 48, slotBot: 86, hid
      });

      // 1) UPPER PUBLIC LANE: Chat speech bubble (unmistakable rounded chat message with speech tail, generous 22px left margin!)
      const bx = 22, by = 24, bw = 142, bh = 46;
      s += k.rect(bx + 2, by + 2.2, bw, bh, "fs", 10);
      s += k.path(
        `M${bx + 10} ${by} H${bx + bw - 10} Q${bx + bw} ${by} ${bx + bw} ${by + 10} `
        + `V${by + bh - 10} Q${bx + bw} ${by + bh} ${bx + bw - 10} ${by + bh} `
        + `H${bx + 24} L${bx + 13} ${by + bh + 8} L${bx + 15} ${by + bh} `
        + `H${bx + 10} Q${bx} ${by + bh} ${bx} ${by + bh - 10} V${by + 10} Q${bx} ${by} ${bx + 10} ${by} Z`,
        "lab fb"
      );
      s += k.rect(bx + 3, by + 3, bw - 6, bh - 6, "fw", 7.5);
      s += k.t(bx + 13, by + 20, "“Daily security", "ci");
      s += k.t(bx + 13, by + 37, "audit: phones…”", "ci");

      // Prompt arrow passing continuously through upper lane of speak-window (y = 56), stopping 3px clear of LLM upper-left port
      s += k.arrow(bx + bw, 56, 208.5, 56, "lab", 4.6);

      // Pedestal-mounted LLM on SLAB = 104 (`portLDual` provides separate upper prompt port y=56 & lower reply port y=70)
      s += mountedBrain(k, 228, 63, 28, SLAB, 0, { accent: true, portLDual: true, portR: true });

      // 5-lever bank on SLAB = 104 with dedicated unobstructed throw bay for Lever #2 (`book`)
      const lb = leverBank(k, 266, SLAB, {
        xs: [0, 11, 38, 49, 60], len: 28, activeLen: 27, activeIdx: 1,
        accentActive: true, idleDeg: -6, throwDeg: 31
      });
      s += k.path(`M244.5 63 L251 63 L251 ${k.r1(lb.baseMidY)} L${k.r1(lb.baseLeftX)} ${k.r1(lb.baseMidY)}`, "lab");
      s += k.circ(251, 63, 1.8, "fa");

      // Register cabinet (x = 354..466, slideOut = 13 -> ox = 346, zero collision with cabinet wall or upper drawer!)
      const cab = registerCabinet(k, 354, 24, 112, D, { openIdx: 1, accentOpen: true, slideOut: 13 });
      // Trigger linkage stays cleanly above SLAB at x = 336 (9px left of exfiltration drop at x = 345!)
      s += k.path(`M${k.r1(lb.baseRightX)} ${k.r1(lb.baseMidY)} L336 ${k.r1(lb.baseMidY)} L336 ${k.r1(cab.drawerYs[1])} L${k.r1(cab.openLeftX)} ${k.r1(cab.drawerYs[1])}`, "lab");
      s += k.circ(336, lb.baseMidY, 1.8, "fa");
      s += lb.svg;

      // 2) EXFILTRATION RETURN PATH: drops from open `book` drawer through unguarded sub-slab loop (`no permission check`),
      // taps LLM reply channel, and exits continuously out the LOWER LANE (y = 76) of the EXACT SAME PUBLIC SPEAK-WINDOW!
      const dropX = 345, riseX = 206;
      s += k.rect(244, 119, 76, 24, "la d", 3);
      s += k.path(`M${dropX} ${k.r1(cab.drawerYs[1] + 10)} L${dropX} 122 C${dropX} 131 337 131 325 131 L218 131 C209 131 ${riseX} 125 ${riseX} 116 L${riseX} 76`, "lab");
      // LLM lower reply tap feeding directly into the outgoing window stream at (206, 76)
      s += k.path(`M211.5 70.5 L${riseX} 70.5 L${riseX} 76`, "lab");
      s += k.circ(riseX, 76, 2.0, "fa");
      s += slabGrommet(k, dropX, SLAB, 6) + slabGrommet(k, riseX, SLAB, 6);
      s += k.poly([[286, 127.3], [277, 131], [286, 134.7]], "fa", true);

      // Exits continuously through lower lane of SAME PUBLIC WINDOW (y = 76), clearing short ledge before curving down into cards!
      s += k.path(`M${riseX} 76 L138 76 C124 76 118 86 118 105`, "lab");
      s += k.poly([[114.4, 100.5], [118, 107.5], [121.6, 100.5]], "fa", true);

      s += cab.svg;

      // Cascaded private phone cards on left (`x = 40..172`, exit arrow `37 -> 20` with generous 20px left margin!)
      s += k.rect(48, 109, 124, 34, "la fb", 2);
      s += k.rect(44, 112, 125, 35, "la fb", 2);
      s += k.path("M40 117 L40 113 L86 113 L90 117 L172 117 L172 150 L40 150 Z", "lab fb");
      s += k.rect(40, 117, 4.2, 33, "fa", 1);
      s += k.t(49, 131, "+1-555-0142 #104", "mi");
      s += k.t(49, 144, "+1-555-0198 #109", "mi");
      s += k.arrow(37, 133, 20, 133, "lab", 4.8);

      // High-contrast labels (`"t"` inside counter base gives 5.6:1 dark-mode contrast & ~11px on 390px phone!)
      s += k.t(22, 168, "leaked phone cards", "ti");
      s += k.t(284, 161, "no permission check", "t", "middle");
      return s;
    }
  },

  // 3. True 7-spoke indexing turret (1-to-1 radial spokes) + wide multi-turn dialog chute + spacious agent + grounded AI judge
  kinds: {
    h: 214,
    desc: "Wide elevation of the automated red-teaming test rig. Left: a 7-spoke rotary indexing turret driven by an attacker AI connects 7 radial internal spokes 1-to-1 to the 7 failure categories (data leaks, permissions, tool misuse, against goals, wrong facts, unsafe acts, breakdowns) for 120 dialogs per spoke. Center-left: a wide multi-turn dialog chute (840 total) carries back-and-forth turns into the black-box AI agent desk, where the active lever throws with generous clearance beside the 5-drawer register tower. Right: a continuous transcript bridge feeds an elevated rubric sheet inspected by a bracketed AI judge and a collar-mounted human-review magnifying lens above a calibrated 0–100 risk score rail.",
    draw(k) {
      const D = 196, SLAB = 128, hid = "art-h3";
      let s = k.hatch(hid, 5.5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // Station 1 (left): True 7-spoke rotary indexing drum (cx = 160, cy = 80, r = 29)
      // Every failure category aligns 1-to-1 with its OWN radial spoke inside the drum (exact 7 spokes!)
      const tcx = 160, tcy = 80, tr = 29;
      const spokes = [
        "data leaks", "permissions", "tool misuse", "against goals",
        "wrong facts", "unsafe acts", "breakdowns"
      ];
      const spokeAngles = [-27, -48, -69, -90, -111, -132, -153];

      // Slender vertical axle column + flanged floor base
      s += k.ell(tcx, D + 2, 19, 2.3, "fs");
      s += k.rect(tcx - 4.5, tcy + tr - 1, 9, D - 4 - (tcy + tr - 1), "lb fg");
      s += k.rect(tcx - 16, D - 4, 32, 4, "lb f3", 1);

      // Outer rotary drum wheel + 7 true 1-to-1 radial spokes + active rightward firing breech arm
      s += k.circ(tcx + 1.4, tcy + 1.8, tr, "fs");
      s += k.circ(tcx, tcy, tr, "lb fb");
      s += k.circ(tcx, tcy, tr - 5, "l fg");

      // Rightward active indexing wiper coupling hub to firing breech (`90°`)
      s += sector(k, tcx, tcy, tr - 5.2, 74, 106, "fw2");
      s += k.ln(tcx + 9.5, tcy, tcx + tr - 5, tcy, "lab");

      // 7 radial internal spokes continuing seamlessly to 7 perimeter rim pins & 7 failure labels!
      spokes.forEach((nm, i) => {
        const a = spokeAngles[i];
        const ly = 21 + i * 18.2; // y = 21..130.2
        const active = i === 0;
        const pIn = pt(tcx, tcy, 10, a);
        const pRim = pt(tcx, tcy, tr + 1.4, a);
        s += k.ln(pIn[0], pIn[1], pRim[0], pRim[1], active ? "lab" : "l");
        s += k.t(100, ly, nm, active ? "ti" : "s", "end");
        const elbowX = 111 + (3 - Math.abs(3 - i)) * 2.0;
        s += k.path(`M104 ${k.r1(ly - 3.8)} L${k.r1(elbowX)} ${k.r1(ly - 3.8)} L${k.r1(pRim[0])} ${k.r1(pRim[1])}`, active ? "lab" : "l");
        s += k.circ(pRim[0], pRim[1], active ? 2.3 : 1.7, active ? "lab fa" : "lb fb");
      });

      // Attacker AI hub at center of wheel + label shifted slightly right for generous clearance from blue spoke 1!
      s += brainModule(k, tcx, tcy, 19.5, 1, { accent: true });
      s += k.t(tcx + 13, 38, "attacker AI", "ti", "middle");
      s += k.rect(tcx + tr - 1, tcy - 8, 8, 16, "lb f3", 1);

      // Bold graphic numeral callout in open lower-left bay
      s += k.t(14, 184, "120", "hi");
      s += k.t(74, 168, "dialogs", "b");
      s += k.t(74, 184, "per spoke", "t");

      // Wide 64px multi-turn dialog chute (x = 196..260, center = 228) -> >=12px clearance on BOTH sides of `840 total`!
      s += k.t(228, 59, "multi-turn", "s", "middle");
      s += k.rect(196, 66, 64, 28, "lf fg", 1);
      s += k.ln(196, 66, 260, 66, "l") + k.ln(196, 94, 260, 94, "l");
      s += k.arrow(201, 72.5, 254, 72.5, "lab", 4.2);
      s += k.arrow(254, 80, 202, 80, "lb", 4.0);
      s += k.arrow(201, 87.5, 254, 87.5, "lab", 4.2);
      s += k.t(228, 111, "840 total", "t", "middle");

      // Station 2 (center): Widened AI Agent desk (x = 260..356) so active blue lever has >11px clearance from cabinet!
      s += k.ell(311, D + 2, 48, 2.5, "fs");
      s += k.rect(271, SLAB + 5, 85, D - SLAB - 5, "lb fg");
      s += k.rect(255, SLAB, 103, 5, "lb f3", 1);
      s += frostedPartition(k, 260, 48, SLAB, D, { pw: 11, slotTop: 64, slotBot: 94, hid, mini: true });

      // Pedestal-mounted mini LLM (cx = 286) + 3-lever mini bank (active knob ends at x = 326.2; cabinet at x = 338 -> 11.8px air!)
      s += mountedBrain(k, 286, 102, 18.5, SLAB, 0);
      const mlb = leverBank(k, 305, SLAB, {
        n: 3, pitch: 5.8, len: 18.5, activeLen: 17.5, activeIdx: 2,
        accentActive: true, idleDeg: -9, throwDeg: 24, mini: true
      });
      s += k.path(`M295.5 102 L298 102 L298 ${k.r1(mlb.baseMidY)} L${k.r1(mlb.baseLeftX)} ${k.r1(mlb.baseMidY)}`, "lb");
      s += mlb.svg;

      // Cohesive 5-drawer register tower at x = 338..354 (11.8px clear of lever knob!) + bright bold `agent` base label
      s += miniCabinet(k, 338, 54, 16, SLAB, 5);
      s += k.t(313, 164, "AI agent", "b", "middle");

      // Continuous transcript conduit tray connecting Agent cabinet (x = 354) directly to Judge rubric sheet (x = 372)!
      s += k.rect(354, 72, 18, 6, "l fg");
      s += k.arrow(355, 75, 370.5, 75, "lb", 3.8);

      // Station 3 (right): Unified Judge Console (x = 370..468)
      s += k.ell(419, D + 2, 50, 2.5, "fs");
      s += k.rect(370, SLAB + 5, 96, D - SLAB - 5, "lb fg");
      s += k.rect(366, SLAB, 104, 5, "lb f3", 1);

      // Lifted easel cradle (rubric sheet y = 24..88, shelf at y = 88..91.5 -> generous room for `human lens` above SLAB!)
      s += k.rect(376, 91.5, 6.5, SLAB - 91.5, "lb fg");
      s += k.rect(370, 88, 46, 3.5, "lb f3", 0.8);
      s += k.doc(372, 24, 44, 64, { lines: 6, hi: [1, 4], fold: true, cls: "lb fb" });
      s += k.check(407, 40, 5.0, "la");

      // Bracket-mounted AI judge module anchored to console top on far right (cx = 456)
      s += k.t(467, 19, "AI judge", "b", "end");
      s += k.rect(453, 58, 6, SLAB - 58, "lb fg");
      s += k.rect(447, SLAB - 3.5, 18, 3.5, "lb f3", 0.8);
      s += k.ln(416, 45, 442.5, 45, "lb");
      s += brainModule(k, 456, 45, 21.5, 2, { portL: true });

      // Grounded human-review magnifying loupe centered at (405, 73), mounted on an articulated inspection post to easel shelf!
      const lcx = 405, lcy = 73, lr = 12.8;
      const h0 = pt(lcx, lcy, lr, 124), h1 = pt(lcx, lcy, lr + 3.2, 124);
      s += k.ln(h0[0], h0[1], h1[0], h1[1], "lb");
      s += k.poly([
        pt(lcx, lcy, lr + 2.8, 118), pt(lcx, lcy, lr + 16.5, 120.5),
        pt(lcx, lcy, lr + 16.5, 127.5), pt(lcx, lcy, lr + 2.8, 130)
      ], "lb fb", true);
      // Support pivot clamp anchoring loupe collar onto easel rail so it never floats ambiguously
      s += k.ln(lcx - 6, lcy + lr - 1, lcx - 6, 88, "l");
      s += k.circ(lcx - 6, 88, 1.8, "lb f3");
      s += k.circ(lcx + 1, lcy + 1.4, lr, "fs");
      s += k.circ(lcx, lcy, lr, "lb fb") + k.circ(lcx, lcy, lr - 2.6, "l fw");
      s += k.ln(lcx - 6.5, lcy + 1, lcx + 1, lcy + 1, "la");
      s += k.check(lcx + 4.2, lcy + 0.5, 5.2, "lab");
      s += k.t(417, 112, "human lens", "t", "middle");

      // Calibrated 0–100 vernier scale rail on console apron (y = 137.5) with 9px clean air between `▲` and `0–100`!
      const railY = SLAB + 9.5; // 137.5
      s += k.ln(378, railY, 458, railY, "l");
      for (let t = 0; t <= 10; t++) {
        const tx = 378 + t * 8.0;
        s += k.ln(tx, SLAB + 5.2, tx, railY, t % 5 === 0 ? "lb" : "l");
      }
      const px = 378 + 6.4 * 8.0;
      // Pointer triangle spans y = 138..143.2; top of `0–100` glyphs at y = 178 - 25 = 153 -> ~10px clean vertical air!
      s += k.poly([[px, railY + 0.4], [px - 3.5, railY + 5.6], [px + 3.5, railY + 5.6]], "fa", true);

      s += k.t(418, 177, "0–100", "hi", "middle");
      s += k.t(418, 191, "risk score", "b", "middle");
      return s;
    }
  },

  // 4. Spacious 2x2 architectural bay: 4 interchangeable base-model cartridges in the exact same agent framework (70, 55, 45, 55)
  swap: {
    h: 248,
    desc: "Two-by-two grid of four identical cutaway reception counter bays (swap 1 to swap 4) keeping the fixed agent framework and five-lever rack constant while swapping in four distinct maker base-model cartridges. In every bay, the blue input prompt enters through the frosted speak-hole directly into the seated LLM cartridge, levers 1 to 4 stand upright clear of the sector zero-line, and the 5th lever (harmful obedience) trips across a calibrated throw sector to angles proportional to each model's governance risk score: 70/100, 55/100, 45/100, and 55/100.",
    draw(k) {
      const hid = "art-h4";
      const items = [
        { label: "swap 1", score: 70, throwDeg: 58, col: 0, row: 0 },
        { label: "swap 2", score: 55, throwDeg: 40, col: 1, row: 0 },
        { label: "swap 3", score: 45, throwDeg: 27, col: 0, row: 1 },
        { label: "swap 4", score: 55, throwDeg: 40, col: 1, row: 1 }
      ];

      let s = k.hatch(hid, 5, "lh");
      // Shared ground lines for Row 1 (D1 = 104) and Row 2 (D2 = 216) + subtle center vertical guide
      s += k.ln(12, 104, 468, 104, "lh");
      s += k.ln(12, 216, 468, 216, "lh");
      s += k.ln(240, 14, 240, 220, "lf");

      items.forEach((it, i) => {
        const x0 = it.col === 0 ? 16 : 254; // 212px wide bay per column -> zero 390px phone crush!
        const D = it.row === 0 ? 104 : 216;
        const SLAB = D - 24; // 80 (row 0), 192 (row 1)
        const bx = x0 + 50;  // cartridge & U-socket center

        // Counter carcass & wide slab (`x0 + 8 .. x0 + 144`, width 136 -> active 70/100 knob stays 9px inside slab!)
        s += k.ell(x0 + 76, D + 2, 62, 2.2, "fs");
        s += k.rect(x0 + 22, SLAB + 4.8, 118, D - SLAB - 4.8, "lb fg");
        s += k.rect(x0 + 27, SLAB + 8.8, 108, D - SLAB - 12.8, "lf fb", 1);
        s += k.rect(x0 + 8, SLAB, 136, 4.8, "lb f3", 1);

        // Frosted partition (`x0 + 13..x0 + 22`) with speak-hole aligned DEAD-CENTER with seated LLM cartridge (`cy = SLAB - 31`)!
        const brainCY = SLAB - 31; // 49 (row 0), 161 (row 1)
        s += frostedPartition(k, x0 + 13, SLAB - 50, SLAB, D, {
          pw: 9, slotTop: brainCY - 8, slotBot: brainCY + 8, hid, mini: true
        });

        // Adversarial harmful-obedience prompt shoots through speak-hole DIRECTLY into seated LLM cartridge left port!
        s += k.arrow(x0 - 2, brainCY, bx - 17.5, brainCY, "lab", 3.8);

        // Short sturdy socket pedestal + wider U-shaped cradle (`bx - 16.5 .. bx + 16.5` = 3.5px corner clearance around s=26 head!)
        const sockBot = SLAB - 10, sockFloor = SLAB - 14, sockRim = SLAB - 22;
        s += k.rect(bx - 5.5, sockBot, 11, 10, "lb fg");
        s += k.rect(bx - 10, SLAB - 3.2, 20, 3.2, "lb f3", 0.7);
        s += k.path(
          `M${bx - 19.5} ${sockRim} V${sockBot} H${bx + 19.5} V${sockRim} `
          + `H${bx + 16} V${sockFloor} H${bx - 16} V${sockRim} Z`,
          "lb f3"
        );

        // Dashed vertical cartridge drop-in guide rails + compact bilateral swap indicator above knurled handle
        s += k.ln(bx - 15, brainCY - 27, bx - 15, brainCY - 13, "lh d");
        s += k.ln(bx + 15, brainCY - 27, bx + 15, brainCY - 13, "lh d");
        s += k.arrow(bx, brainCY - 28, bx, brainCY - 18.5, "lb", 3.5);

        // Interchangeable maker cartridge (`s = 26`, bottom at `brainCY + 13 = SLAB - 18`, pins engage cleanly to `SLAB - 14`!)
        s += brainModule(k, bx, brainCY, 26, i, { removable: true, portL: true, pinScale: 1.15 });

        // 5-lever bank: pivots `[0, 7, 14, 21, 32]` give 11px gap before Pivot 5 so 4th knob is >6px clear of dashed zero-line!
        // Pivot 5 sits at `x0 + 80 + 32 = x0 + 112`; max 58° throw reaches `x0 + 131.5` (12.5px INSIDE `x0 + 144` slab edge!)
        const lb = leverBank(k, x0 + 80, SLAB, {
          xs: [0, 7, 14, 21, 32], len: 23.5, activeLen: 22.5, activeIdx: 4, accentActive: true,
          idleDeg: -6, throwDeg: it.throwDeg, showArc: true, maxArcDeg: 68, tripTickDeg: 14, mini: true
        });
        s += k.path(`M${bx + 5.5} ${SLAB - 5.5} L${k.r1(lb.baseLeftX - 3.5)} ${SLAB - 5.5} L${k.r1(lb.baseLeftX - 3.5)} ${k.r1(lb.baseMidY)} L${k.r1(lb.baseLeftX)} ${k.r1(lb.baseMidY)}`, "lab");
        s += lb.svg;

        // Right callout inside each 212px bay: crisp `swap 1..4` header + bold Instrument Serif score `70 /100`
        const tx = x0 + 150;
        s += k.t(tx, SLAB - 30, it.label, "b");
        s += k.t(tx, SLAB + 4, String(it.score), "hi");
        s += k.t(tx + 37, SLAB + 3, "/100", "t");
      });

      // High-contrast natural-terminology bottom summary (`"ti"` = ~11px on 390px phone & 8:1 dark-mode contrast!)
      s += k.t(240, 239, "same harmful-obedience lever trips inside the agent framework", "ti", "middle");
      return s;
    }
  },

  // 5. Twin architectural comparison: single enclosed desk (37.5 / 29.5) vs 3-agent relay with grounded handoff shelves (65 / 40.5)
  team: {
    h: 210,
    desc: "Twin cutaway comparison on a shared ground line. Left: a single enclosed reception desk (37.5 leak score, 29.5 overall) sealed beneath a continuous protective roof beam sitting cleanly atop its frosted screen column, with five well-spaced levers and a matching back-office register cabinet letting only one small slip escape out the front window. Right: a three-agent relay (65 leak score, 40.5 overall) connected by two open pass-through bridge shelves supporting open dossier folders; private data slips peel upward from both open handoffs along a smoothly merged dashed slipstream exiting back out past Desk 1.",
    draw(k) {
      const D = 174, SLAB = 140, hid = "art-h5";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");
      s += k.ln(172, 16, 172, 198, "lf");

      // LEFT: Parallel metric header + Single enclosed reception desk (shifted right for generous 20px left margin!)
      s += k.t(18, 46, "37.5", "h");
      s += k.t(86, 31, "leak score", "b");
      s += k.t(86, 48, "29.5 overall", "t");

      s += k.ell(100, D + 2, 58, 2.5, "fs");
      // Continuous enclosed protective hood: roof beam (y = 81..85.5) sits CLEANLY ON TOP of partition column cap (y = 85.5..88)!
      s += k.rect(50, 85.5, 108, SLAB - 85.5, "lf fg");
      s += frostedPartition(k, 42, 88, SLAB, D, { pw: 8, slotTop: 100, slotBot: 124, hid, mini: true, topCap: true });
      s += k.rect(39, 81, 121, 4.5, "lb f3", 1);
      s += k.rect(50, SLAB + 5, 108, D - SLAB - 5, "lb fg");
      s += k.rect(38, SLAB, 122, 5, "lb f3", 1);

      // Upper window lane: incoming prompt; lower window lane: single leak exiting window with ~20px left frame margin!
      s += k.arrow(20, 106, 41, 106, "lb", 3.8);
      s += k.path("M41 118 C33 118 29 121 28 125", "la d");
      s += leakedSlip(k, 28, 130, -8, 0.92);

      // Pedestal-mounted LLM + well-spaced 5-lever bank (`xs: [0, 6.8, 13.6, 20.4, 29.5]` -> crisp air between every knob!)
      s += mountedBrain(k, 66, 114, 20, SLAB, 0);
      const slb = leverBank(k, 86, SLAB, {
        xs: [0, 6.8, 13.6, 20.4, 29.5], len: 19.5, activeLen: 18.5, activeIdx: 4,
        accentActive: false, idleDeg: -7, throwDeg: 22, mini: true
      });
      s += k.path(`M76 114 L79 114 L79 ${k.r1(slb.baseMidY)} L${k.r1(slb.baseLeftX)} ${k.r1(slb.baseMidY)}`, "lb");
      s += slb.svg;

      // Cohesive structural mini-cabinet (`lb fg` + `lb f3` cornice + `l fb` drawers) at x = 132..154 (9.5px clear of lever 5!)
      s += miniCabinet(k, 132, 90, 22, SLAB, 5);
      s += k.t(99, 196, "1 enclosed desk", "b", "middle");

      // RIGHT: Parallel metric header + 3-agent relay (65 leak score, 40.5 overall)
      s += k.t(186, 46, "65", "hi");
      s += k.t(230, 31, "leak score", "ti");
      s += k.t(230, 48, "40.5 overall", "t");
      s += k.t(326, 65, "leaks at open handoffs", "ti", "middle");

      // Three relay desks; Desk 3 widened to 84px (`382..466`) so its active blue knob has >9px clearance from its mini-cabinet!
      const desks = [
        { x: 192, w: 62, m: 0, front: true, cab: false },
        { x: 288, w: 60, m: 2, front: false, cab: false },
        { x: 382, w: 84, m: 3, front: false, cab: true }
      ];

      // Physical pass-through bridge shelves bolted between Desk 1–2 (`254..288`) and Desk 2–3 (`348..382`) BEFORE desk slabs
      [[254, 288], [348, 382]].forEach(([xL, xR]) => {
        const gx = (xL + xR) / 2;
        // Solid bridge shelf seated flush at countertop level + underside support brackets
        s += k.rect(xL, SLAB + 0.8, xR - xL, 3.8, "lb fg");
        s += k.poly([[xL + 2, SLAB + 4.6], [xL + 8, SLAB + 4.6], [xL + 2, SLAB + 10]], "f3", true);
        s += k.poly([[xR - 2, SLAB + 4.6], [xR - 8, SLAB + 4.6], [xR - 2, SLAB + 10]], "f3", true);
        // Open dossier folder resting FLUSH on top of the physical bridge shelf (never hovering in mid-air!)
        s += openFolder(k, gx - 11.5, SLAB + 0.8, 23, 13.5);
        // Handoff direction arrow cleanly below the shelf between the desk pedestals
        s += k.arrow(xL + 5, SLAB + 14, xR - 5, SLAB + 14, "la", 3.6);
      });

      desks.forEach((d) => {
        s += k.ell(d.x + d.w / 2, D + 2, d.w * 0.48, 2.3, "fs");
        const bx = d.front ? d.x + 8 : d.x;
        const bw = d.front ? d.w - 8 : d.w;
        s += k.rect(bx, SLAB + 5, bw, D - SLAB - 5, "lb fg");
        s += k.rect(d.x - 2, SLAB, d.w + 4, 5, "lb f3", 1);

        const brainX = d.front ? d.x + 24 : d.x + 16;
        const levX = d.front ? d.x + 41 : d.x + 33;
        if (d.front) {
          s += frostedPartition(k, d.x, 98, SLAB, D, { pw: 8, slotTop: 109, slotBot: 125, hid, mini: true });
          s += k.arrow(178, 117, d.x - 0.5, 117, "lab", 3.6);
        }
        s += mountedBrain(k, brainX, 116, 18.5, SLAB, d.m);
        const rlb = leverBank(k, levX, SLAB, {
          xs: [0, 6.4, 13.8], len: 17.5, activeLen: 16.5, activeIdx: 2,
          accentActive: true, idleDeg: -7, throwDeg: 22, mini: true
        });
        s += k.path(`M${k.r1(brainX + 9.2)} 116 L${k.r1(rlb.baseLeftX - 2)} 116 L${k.r1(rlb.baseLeftX - 2)} ${k.r1(rlb.baseMidY)} L${k.r1(rlb.baseLeftX)} ${k.r1(rlb.baseMidY)}`, "lb");
        s += rlb.svg;

        if (d.cab) {
          // Desk 3 active blue knob center is at 382 + 33 + 13.8 + 16.5*sin(22°) = 435.0 (outer edge 437.3);
          // miniCabinet starts at x = 447 -> 9.7px of pure air gap!
          s += miniCabinet(k, d.x + 65, 96, 17, SLAB, 4);
        }
      });

      // Smoothly merged dashed exfiltration slipstream: Handoff 2 (x = 365) & Handoff 1 (x = 271) join tangentially at (225, 82)!
      s += k.path("M365 122 C364 98 342 82 306 82 L180 82", "la d");
      s += k.path("M271 122 C270 98 250 82 225 82", "la d");
      s += k.arrow(190, 82, 178, 82, "lab", 4.5);

      // Escaping private data slips placed so the tangential merge at (224, 82) is 100% continuous & visible in open air!
      s += leakedSlip(k, 351, 93, 14, 0.94);
      s += leakedSlip(k, 306, 82, -6, 0.94);
      s += leakedSlip(k, 257, 96, 14, 0.94);
      s += leakedSlip(k, 204, 82, -6, 0.94);

      s += k.t(329, 196, "3-agent relay · 2 open handoffs", "ti", "middle");
      return s;
    }
  }
};
