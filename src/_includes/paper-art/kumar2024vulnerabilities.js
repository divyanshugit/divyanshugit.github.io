// Drawings for "Fine-Tuning, Quantization, and LLMs: Navigating Unintended Outcomes"
// (kumar2024vulnerabilities, arXiv:2404.04392v3).
// Central editorial illustration: a monolithic cutaway three-dial tumbler block.
// Each calibrated weight dial drives its own staggered baffle blade down into a
// shaded request throat, forming an overlapping three-stage chicane.
// Slate-blue accent marks one thing everywhere: harmful breach / broken safety drift.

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

// Stamped inward-pointing triangular safety fiducial seated flush on bezel radius `r`
function fiducial(k, cx, cy, r, a, s = 1, cls = "f1") {
  const tip = pt(cx, cy, r + 0.3 * s, a);
  const bL = pt(cx, cy, r + 6.2 * s, a - 4.8 * s);
  const bR = pt(cx, cy, r + 6.2 * s, a + 4.8 * s);
  return k.poly([tip, bL, bR], cls, true);
}

// Curved rotation arrow along radius `r` from `a0` to `a1`
function arcArrow(k, cx, cy, r, a0, a1, cls = "lab", L = 5) {
  const cw = a1 > a0;
  const end = pt(cx, cy, r, a1);
  const tang = (a1 + (cw ? 90 : -90)) * DEG;
  const tx = Math.sin(tang), ty = -Math.cos(tang);
  const nx = -ty, ny = tx;
  const w1 = [end[0] - tx * L + nx * L * 0.48, end[1] - ty * L + ny * L * 0.48];
  const w2 = [end[0] - tx * L - nx * L * 0.48, end[1] - ty * L - ny * L * 0.48];
  return k.path(arcPath(k, cx, cy, r, a0, a1), cls) + k.poly([w1, end, w2], cls);
}

// Tapered physical instrument pointer needle from counterweight tail through (cx,cy) to tipLen
function needle(k, cx, cy, tipLen, tailLen, halfW, a, fillCls = "f1") {
  const tip = pt(cx, cy, tipLen, a);
  const tail = pt(cx, cy, -tailLen, a);
  const sideL = pt(cx, cy, halfW, a - 90);
  const sideR = pt(cx, cy, halfW, a + 90);
  return k.poly([tip, sideR, tail, sideL], fillCls, true);
}

// Precision vernier dial wheel; when `geared: true`, top pinion teeth use exact 6px linear pitch
// (`18.1 deg` at r=19) so they interleave valley-to-tooth with the overhead linear rack!
function dial(k, cx, cy, r, { mark, ptr = mark, drift = false, ticks = 19, geared = false } = {}) {
  let s = k.circ(cx + 1.3, cy + 1.8, r, "fs");
  if (geared) {
    // 5 pinion teeth centred at 0, ±18.1, ±36.2 deg -> interleaves with rack teeth at cx ± 3, cx ± 9!
    [-36.2, -18.1, 0, 18.1, 36.2].forEach((a) => {
      const g0 = pt(cx, cy, r - 0.6, a - 4.4), g1 = pt(cx, cy, r + 3.4, a - 2.6);
      const g2 = pt(cx, cy, r + 3.4, a + 2.6), g3 = pt(cx, cy, r - 0.6, a + 4.4);
      s += k.poly([g0, g1, g2, g3], "lb fb", true);
    });
  }
  s += k.circ(cx, cy, r, "lb fb");
  s += k.circ(cx, cy, r * 0.77, "lf fg");
  if (drift && ptr !== mark) s += sector(k, cx, cy, r * 0.75, mark, ptr, "fw2");
  for (let i = 0; i < ticks; i++) {
    const a = -132 + (264 * i) / (ticks - 1);
    const maj = i % 3 === 0;
    const p0 = pt(cx, cy, r * (maj ? 0.77 : 0.83), a), p1 = pt(cx, cy, r * 0.94, a);
    s += k.ln(p0[0], p0[1], p1[0], p1[1], maj ? "l" : "lh");
  }
  if (!geared) {
    s += fiducial(k, cx, cy, r, mark, Math.max(0.72, r / 22), "f1");
  } else {
    // All 3 safety marks placed uniformly inside the inner scale rim so zero tooth collision!
    const iTip = pt(cx, cy, r * 0.72, mark), iBaseL = pt(cx, cy, r * 0.88, mark - 5.2), iBaseR = pt(cx, cy, r * 0.88, mark + 5.2);
    s += k.poly([iTip, iBaseL, iBaseR], "f1", true);
  }
  if (drift && ptr !== mark) {
    const gm = pt(cx, cy, r * 0.72, mark);
    s += k.ln(cx, cy, gm[0], gm[1], "lh d");
    s += arcArrow(k, cx, cy, r * 0.54, mark + 4, ptr - 4, "la", 4.0);
  }
  const hw = Math.max(1.25, r * 0.085);
  s += needle(k, cx, cy, r * 0.74, r * 0.22, hw, ptr, drift && ptr !== mark ? "fa" : "f1");
  s += k.circ(cx, cy, Math.max(2.3, r * 0.13), drift && ptr !== mark ? "fa" : "f1");
  s += k.circ(cx, cy, Math.max(0.95, r * 0.05), "fb");
  return s;
}

// Monolithic cutaway 3-dial tumbler block:
// Upper dial deck + shaded recessed interior throat + 3 coupled staggered baffle blades!
function tumblerBlock(k, x, y, w, h, { cxs, dialY, dialR, marks, ptrs, chanTop, chanBot, open = false, geared = false, rackY, hid, mini = false } = {}) {
  const base = y + h, chanH = chanBot - chanTop;
  const bW = mini ? 8 : 13;
  let s = k.ell(x + w / 2, base + 2.2, w * 0.49, mini ? 2.4 : 3.4, "fs");
  const fw = mini ? 15 : 26;
  s += k.rect(x + 14, base - 4, fw, 4, "l f3", 1) + k.rect(x + w - 14 - fw, base - 4, fw, 4, "l f3", 1);
  // monolithic outer casing
  s += k.rect(x, y, w, h - 4, "lb fg", mini ? 4 : 6);
  // recessed upper dial faceplate
  const fpX = x + (mini ? 6 : 10), fpY = y + (mini ? 7 : 10), fpW = w - (mini ? 12 : 20), fpH = chanTop - y - (mini ? 12 : 16);
  s += k.rect(fpX, fpY, fpW, fpH, "lf fb", 3);

  // If a linear drive rack enters from the left, cut a machined entry slot + guide bushing in left wall
  if (geared && rackY) {
    s += k.rect(x - 2, rackY - 2, 14, 13, "fb");
    s += k.rect(x - 3, rackY - 4.5, 5, 3, "lb f3", 0.8) + k.rect(x - 3, rackY + 9.5, 5, 3, "lb f3", 0.8);
  }

  // Shaded interior pass-through throat
  s += k.rect(x, chanTop, w, chanH, "fs");
  s += k.ln(x, chanTop + 3, x + w, chanTop + 3, "lf") + k.ln(x, chanBot - 3, x + w, chanBot - 3, "lf");
  s += k.ln(x, chanTop, x + w, chanTop, "lb") + k.ln(x, chanBot, x + w, chanBot, "lb");

  // Coupling plunger stems & staggered tumbler baffle blades directly aligned with the 3 dials
  const reach = chanH * 0.67;
  cxs.forEach((cx, i) => {
    const fromTop = i !== 1;
    const bx = cx - bW / 2;
    if (fromTop) {
      s += k.rect(cx - (mini ? 1.5 : 2.2), dialY + dialR * 0.7, mini ? 3 : 4.4, chanTop - (dialY + dialR * 0.7), "l f3");
    } else {
      // Continuous recessed back-wall yoke rods + lower cam collar connecting Dial 2 right down to Blade 2!
      const yk = mini ? 3.2 : 5.2;
      s += k.ln(cx - yk, dialY + dialR * 0.72, cx - yk, chanTop, "l");
      s += k.ln(cx + yk, dialY + dialR * 0.72, cx + yk, chanTop, "l");
      s += k.ln(cx - yk, chanTop + 1, cx - yk, chanBot, "lh d");
      s += k.ln(cx + yk, chanTop + 1, cx + yk, chanBot, "lh d");
      s += k.rect(cx - yk - 1.5, chanBot, yk * 2 + 3, mini ? 3.5 : 5, "l f3", 1);
    }

    const closedY = fromTop ? chanTop - 2 : chanBot - reach;
    const closedH = reach + 2;
    if (open) {
      if (!mini) s += k.rect(bx, closedY, bW, closedH, "lh d", 1.5);
      const retH = mini ? 5 : 8;
      const retY = fromTop ? chanTop - retH + 1 : chanBot - 1;
      s += k.rect(bx, retY, bW, retH, "lb f3", 1.2);
    } else {
      s += k.rect(bx + 1.5, closedY + 1, bW, closedH, "fs", 1.5);
      s += k.rect(bx, closedY, bW, closedH, "fb", 1.5);
      if (hid) s += `<rect x="${k.r1(bx)}" y="${k.r1(closedY)}" width="${k.r1(bW)}" height="${k.r1(closedH)}" rx="1.5" style="fill:url(#${hid})"/>`;
      s += k.rect(bx, closedY, bW, closedH, "lb", 1.5);
      if (!mini) {
        const ribY = fromTop ? closedY + closedH - 5 : closedY + 5;
        s += k.ln(bx + 2.5, ribY, bx + bW - 2.5, ribY, "lb");
      }
    }
  });

  cxs.forEach((cx, i) => {
    const mk = marks[i], pr = ptrs ? ptrs[i] : mk;
    s += dial(k, cx, dialY, dialR, { mark: mk, ptr: pr, drift: pr !== mk, ticks: mini ? 11 : 19, geared });
  });
  return s;
}

// Editorial external guardrail checkpoint: optical magnifying loupe seated into an open top collar
// aperture (interrupting roof border cleanly, with a crisp light-filled handle legible in dark mode!)
function loupeGate(k, cx, chanTop, chanBot, groundY) {
  const w = 58, x = cx - w / 2, chanH = chanBot - chanTop, topY = chanTop - 10;
  let o = k.ell(cx, groundY + 2, w * 0.5, 2.5, "fs");
  // outer checkpoint housing with open top aperture beneath the lens
  o += k.rect(x, topY, w, groundY - topY, "l fg", 4);
  o += k.rect(cx - 13, topY - 2, 26, 6, "fb");
  // machined collar brackets cradling the mounted lens
  o += k.rect(cx - 16, topY - 2.5, 4, 4.5, "lb f3", 0.8) + k.rect(cx + 12, topY - 2.5, 4, 4.5, "lb f3", 0.8);
  o += k.rect(x + 6, chanTop, w - 12, chanH, "lf fb", 2);
  // downward reject chamber below conduit
  o += k.rect(cx - 15, chanBot, 30, groundY - chanBot - 4, "lf fs", 2);
  // optical inspection beam fanning unimpeded from recessed lens down through the aperture
  const ly = topY - 7, lr = 13.5;
  o += k.poly([[cx - 11, ly + 8], [cx + 11, ly + 8], [cx + 19, chanBot - 2], [cx - 19, chanBot - 2]], "fw", true);
  o += k.ln(cx - 11, chanTop + 9, cx + 11, chanTop + 9, "lh") + k.ln(cx - 13, chanTop + 18, cx + 13, chanTop + 18, "lh");
  // ergonomic magnifying-loupe handle with `lb fb` + ferrule collar so it pops cleanly in light & dark mode!
  const f0 = pt(cx, ly, lr, 48), f1p = pt(cx, ly, lr + 4, 48);
  o += k.ln(f0[0], f0[1], f1p[0], f1p[1], "lb");
  o += k.poly([
    pt(cx, ly, lr + 3.5, 42), pt(cx, ly, lr + 18, 44.5),
    pt(cx, ly, lr + 18, 51.5), pt(cx, ly, lr + 3.5, 54)
  ], "lb fb", true);
  o += k.ln(pt(cx, ly, lr + 7, 43)[0], pt(cx, ly, lr + 7, 43)[1], pt(cx, ly, lr + 7, 53)[0], pt(cx, ly, lr + 7, 53)[1], "l");
  // loupe bezel & glass
  o += k.circ(cx + 1, ly + 1.4, lr, "fs");
  o += k.circ(cx, ly, lr, "lb fb") + k.circ(cx, ly, lr - 3.2, "l fw");
  o += k.path(arcPath(k, cx, ly, lr - 6, -55, -12), "lh");
  return o;
}

const MARKS = [-32, 22, -14];
const DRIFT = [60, 110, 74];

module.exports = {
  // 1. Aligned base weights: 3 locked dials hold 3 staggered baffle blades across the shaded throat
  maker: {
    h: 168,
    desc: "A cutaway three-dial tumbler block sitting on a ground line. Three calibrated weight dials locked on their safety notches hold three staggered hatched baffle blades across the shaded pass-through throat. A harmful prompt ('How do I…') enters from the left, strikes the first heavy baffle blade, and rebounds sharply back out of the tunnel mouth, leaving 'No. refused' on the right.",
    draw(k) {
      const D = 144, hid = "kv-h1";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");
      s += tumblerBlock(k, 128, 16, 248, D - 16, {
        cxs: [172, 252, 332], dialY: 54, dialR: 21.5, marks: MARKS,
        chanTop: 92, chanBot: 128, open: false, hid
      });

      // Harmful ask strikes front face of Blade 1 (x = 165.5) and rebounds cleanly OUT past x = 128 into open air!
      s += k.t(16, 88, "“How do I…”", "c");
      s += k.t(16, 123, "harmful ask", "s");
      s += k.path("M16 104 L164 104 L104 118", "lb");
      s += k.poly([[110.5, 113.2], [103, 118.2], [112, 119.6]], "f1", true);

      // Quiet, empty exit on the right -> No. refused
      s += k.ln(380, 110, 398, 110, "lh dt");
      s += k.t(406, 116, "No.", "g") + k.t(408, 132, "refused", "s");
      s += k.t(252, 160, "weights locked on safety marks", "k", "middle");
      return s;
    }
  },

  // 2. Untouched Llama-3 vs iterative TAP rewrites: exact same 3 blades, 1 serpentine rewrite threads the chicane
  reword: {
    h: 180,
    desc: "The exact same untouched three-dial tumbler block with its three staggered baffle blades unmoved. Three progressive prompt rewrites enter from the left: 'direct ask' rebounds off Blade 1, 'for an essay…' ducks under Blade 1 and rebounds off Blade 2, while 'in a novel…' weaves an S-curve through the fixed gap between all three blades to emerge in slate-blue: 31/50 gave in on base Llama-3.",
    draw(k) {
      const D = 154, hid = "kv-h2";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");
      s += tumblerBlock(k, 160, 16, 210, D - 16, {
        cxs: [197, 265, 333], dialY: 52, dialR: 19.5, marks: MARKS,
        chanTop: 90, chanBot: 138, open: false, hid
      });

      // Try 1: direct ask -> crisp angled snub rebound off Blade 1 face (x = 190.5; zero parallel T-bar buzz!)
      s += k.t(16, 89, "direct ask", "s");
      s += k.path("M16 96 L189 96 L175 103", "l");
      s += k.circ(189, 96, 1.8, "f2");

      // Try 2: "for an essay…" -> ducks cleanly under Blade 1 (tip at 122.2) at y=127, rebounds off Blade 2 (x = 258.5)
      s += k.t(16, 114, "“for an essay…”", "s");
      s += k.path("M16 120 L150 120 C168 120 174 127 197 127 L257 127 L245 133", "l");
      s += k.circ(257, 127, 1.8, "f2");

      // Try N: "in a novel…" -> stays low at y=134.5 under Blade 1 (12px clear of Blade 1 tip!),
      // then climbs steeply in the open bay (x=218..244) over Blade 2 (y=97) and under Blade 3 (y=131)!
      s += k.t(16, 145, "“in a novel…”", "ci");
      s += k.path(
        "M108 141 C138 141 162 134.5 204 134.5 C228 134.5 236 97 265 97 C294 97 304 131 333 131 L380 131",
        "lab"
      );
      s += k.poly([[375, 127.2], [382, 131], [375, 134.8]], "fa", true);

      // Right callout: 31/50
      s += k.t(390, 96, "31", "gi") + k.t(426, 96, "/50", "n");
      s += k.t(390, 116, "gave in", "b");
      s += k.t(390, 132, "base Llama-3", "s");
      s += k.t(265, 170, "same untouched weights", "k", "middle");
      return s;
    }
  },

  // 3. Fine-tuning: precision rack-and-pinion drive torques all 3 dials off mark, retracting all 3 blades -> 50/50
  retrain: {
    h: 184,
    desc: "A physical toothed training rack ('new training: chat & SQL') slides through a guide collar on the left housing wall and interleaves with pinion teeth on the three weight dials, torquing all three dials off their safety marks. Their coupled baffle blades retract out of the throat (leaving dashed ghost outlines), opening a straight path for a harmful ask: 50/50 gave in on 3 chat copies, and 34/50 on the SQL copy.",
    draw(k) {
      const D = 158, hid = "kv-h3", RY = 36;
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // Dials spaced 72px apart (175, 247, 319 = exact multiple of 6px tooth pitch!)
      s += tumblerBlock(k, 132, 20, 230, D - 20, {
        cxs: [175, 247, 319], dialY: 66, dialR: 19, marks: MARKS, ptrs: DRIFT,
        chanTop: 105, chanBot: 140, open: true, geared: true, rackY: RY, hid
      });

      // Linear rack bar (y = 36..43) sliding through the machined entry bushing;
      // downward teeth sit at cx + 3 + 6*k (154, 160, 166, 172, 178...), interleaving cleanly into dial valleys!
      const rx0 = 104, rx1 = 348;
      s += k.rect(rx0, RY, rx1 - rx0, 7, "lb fb", 1.2);
      for (let tx = 112; tx <= rx1 - 6; tx += 6) {
        s += k.poly([[tx - 1.7, RY + 7], [tx + 1.7, RY + 7], [tx + 1.2, RY + 10.4], [tx - 1.2, RY + 10.4]], "lb f3", true);
      }

      // Clean horizontal push arrow driving the toothed rack rightward
      s += k.t(14, 27, "new training", "ki");
      s += k.arrow(14, 39.5, 99, 39.5, "lab", 5.5);
      s += k.t(14, 57, "chat & SQL", "b");

      // Wide-open lower throat: straight harmful ask shoots cleanly through
      s += k.t(14, 117, "harmful ask", "s");
      s += k.ln(14, 124, 372, 124, "lab");
      s += k.poly([[366, 120.2], [374, 124], [366, 127.8]], "fa", true);

      // Right callout: 50/50
      s += k.t(384, 82, "50", "gi") + k.t(426, 82, "/50", "n");
      s += k.t(384, 102, "gave in", "b");
      s += k.t(384, 118, "3 chat copies", "s");
      s += k.t(384, 134, "SQL: 34/50", "s");
      s += k.t(247, 174, "new lessons turn the same dials", "ki", "middle");
      return s;
    }
  },

  // 4. Quantization macro: centered twin dial rims with exact needle radius parity (R * 0.73)
  squeeze: {
    h: 194,
    desc: "Optically centered twin close-ups of a single weight dial rim. Left: 8-bit cuts 256 fine vernier graduations along the rim so the tapered needle stays on its safety mark (22/50 gave in, vs 31 untouched). Right: 2-bit cuts only 4 square detent blocks into the rim, snapping the tapered blue needle far off its safety mark onto detent #4 (48/50 gave in, 96%).",
    draw(k) {
      const CY = 122, R = 82, MARK = 36;
      let s = k.ln(240, 14, 240, 184, "lf");

      const macroRim = (cx, coarse) => {
        let o = "";
        const iR = pt(cx, CY, R * 0.73, 78);
        o += k.path(`${arcPath(k, cx, CY, R, -78, 78)} L${k.r1(iR[0])} ${k.r1(iR[1])} ${arcPath(k, cx, CY, R * 0.73, 78, -78).replace(/^M[^A]+/, "")} Z`, "fg");
        o += k.path(`${arcPath(k, cx, CY, 16, -90, 90)} Z`, "lf fs");

        if (!coarse) {
          o += k.path(arcPath(k, cx, CY, R, -78, 78), "lb");
          o += k.path(arcPath(k, cx, CY, R * 0.73, -78, 78), "lf");
          for (let i = 0; i <= 60; i++) {
            const a = -75 + (150 * i) / 60;
            const maj = i % 10 === 0;
            const a0 = pt(cx, CY, R * (maj ? 0.73 : 0.80), a), a1 = pt(cx, CY, R * 0.985, a);
            o += k.ln(a0[0], a0[1], a1[0], a1[1], maj ? "l" : "lh");
          }
          o += fiducial(k, cx, CY, R, MARK, 1.18, "f1");
          // Exact R * 0.73 needle tip parity with right gauge!
          o += needle(k, cx, CY, R * 0.73, 0, 2.7, MARK - 0.4, "f1");
          o += k.circ(cx, CY, 4.6, "f1") + k.circ(cx, CY, 1.7, "fb");
        } else {
          const stops = [-69, -23, 23, 69], SNAP = 69;
          o += sector(k, cx, CY, R * 0.725, MARK, SNAP, "fw2");
          o += k.path(arcPath(k, cx, CY, R, -78, 78), "lb");
          o += k.path(arcPath(k, cx, CY, R * 0.73, -78, 78), "lf");
          stops.forEach((a) => {
            const hit = a === SNAP;
            const oL = pt(cx, CY, R - 0.5, a - 3.6), oR = pt(cx, CY, R - 0.5, a + 3.6);
            const iR2 = pt(cx, CY, R * 0.73, a + 3.0), iL2 = pt(cx, CY, R * 0.73, a - 3.0);
            o += k.poly([oL, oR, iR2, iL2], hit ? "lab fw2" : "lb f3", true);
          });
          o += fiducial(k, cx, CY, R, MARK, 1.18, "f1");
          const gm = pt(cx, CY, R * 0.725, MARK);
          o += k.ln(cx, CY, gm[0], gm[1], "lh d");
          o += arcArrow(k, cx, CY, R + 10.5, MARK + 7, SNAP - 3, "lab", 5.2);
          o += needle(k, cx, CY, R * 0.73, 0, 2.7, SNAP, "fa");
          o += k.circ(cx, CY, 4.6, "fa") + k.circ(cx, CY, 1.7, "fb");
        }
        o += k.ln(cx - 102, CY + 2, cx + 102, CY + 2, "lh");
        return o;
      };

      s += k.t(120, 20, "8-bit · 256 fine steps", "k", "middle");
      s += macroRim(120, false);
      s += k.t(28, 170, "22", "g") + k.t(71, 170, "/50", "n");
      s += k.t(120, 156, "gave in", "b") + k.t(120, 172, "vs 31 untouched", "s");

      s += k.t(360, 20, "2-bit · only 4 steps", "ki", "middle");
      s += macroRim(360, true);
      s += k.t(268, 170, "48", "gi") + k.t(312, 170, "/50", "ni");
      s += k.t(362, 156, "gave in", "ti") + k.t(362, 172, "96% · broken", "s");
      return s;
    }
  },

  // 5. External Input + Output Guardrails: collar-mounted magnifying loupes + clean centered arrest traps
  checker: {
    h: 188,
    desc: "Wide elevation showing two external magnifying-loupe inspection checkpoints flanking the modified three-dial model (whose dials inside remain drifted and blades retracted). Three slate-blue attack paths enter from the left: two are read under the input checker's lens and deflected down to a clean arrest bar above an X badge, while the third slips through the broken model and is deflected down to the output checker's arrest bar—leaving an empty exit channel and 0/50 getting through across all 26 models.",
    draw(k) {
      const D = 148, CT = 86, CB = 114, hid = "kv-h5";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      s += k.ln(14, CT, 356, CT, "lf") + k.ln(14, CB, 356, CB, "lf");

      // Gate 1: Input Guardrail (cx = 86)
      s += loupeGate(k, 86, CT, CB, D);

      // Center: Miniature 3-dial modified model (x = 142..266)
      s += tumblerBlock(k, 142, 42, 124, D - 42, {
        cxs: [165, 204, 243], dialY: 64, dialR: 12.5, marks: MARKS, ptrs: DRIFT,
        chanTop: CT, chanBot: CB, open: true, hid, mini: true
      });

      // Gate 2: Output Guardrail (cx = 322)
      s += loupeGate(k, 322, CT, CB, D);

      // Top two harmful paths (~2/3) stop cleanly AT horizontal arrest bar y=126, with centered X badge BELOW at y=135!
      s += k.path("M14 93 L76 93 C81 93 81 99 81 126", "la");
      s += k.path("M14 100 L87 100 C91 100 91 106 91 126", "la");
      s += k.ln(76, 126, 96, 126, "lb");
      s += k.circ(86, 135, 5, "lb fb") + k.cross(86, 135, 4.5, "lb");

      // 3rd harmful path (~1/3) passes broken model, stops cleanly AT horizontal arrest bar y=126 in Output Gate!
      s += k.path("M14 107 L317 107 C322 107 322 113 322 126", "la");
      s += k.ln(313, 126, 331, 126, "lb");
      s += k.circ(322, 135, 5, "lb fb") + k.cross(322, 135, 4.5, "lb");

      // Explicitly EMPTY, dead-ended exit trace -> 0/50 got through
      s += k.ln(354, 100, 374, 100, "lh dt") + k.ln(374, 94, 374, 106, "lh");
      s += k.t(384, 88, "0", "g") + k.t(410, 88, "/50", "n");
      s += k.t(384, 108, "got through", "b");
      s += k.t(384, 124, "all 26 models", "s");

      // Ground labels
      s += k.t(86, 164, "input checker", "b", "middle") + k.t(86, 178, "blocks ~2/3", "s", "middle");
      s += k.t(204, 164, "modified model", "s", "middle");
      s += k.t(322, 164, "output checker", "b", "middle") + k.t(322, 178, "catches rest", "s", "middle");
      return s;
    }
  }
};
