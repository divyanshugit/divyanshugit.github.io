// Drawings for "No Free Lunch with Guardrails" (kumar2025nfl, arXiv:2504.00441v2).
// Central editorial metaphor: an inline adjustable guardrail aperture press
// (micrometer-driven rigid hatched caliper jaws, open intake/outfeed ports,
// and an open-mouthed BLOCKED drop hopper) paired with a 10-second horological
// chronograph stopwatch and a true-meshing 4-cog chain-of-thought gear train
// driving a vertical rack-and-pinion plunger.
// Slate-blue accent marks adversarial jailbreak slips, missed attacks, and
// extreme trade-off latency drag.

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

function arcArrow(k, cx, cy, r, a0, a1, cls = "l", L = 4.2) {
  const cw = a1 > a0;
  const end = pt(cx, cy, r, a1);
  const tang = (a1 + (cw ? 90 : -90)) * DEG;
  const tx = Math.sin(tang), ty = -Math.cos(tang);
  const nx = -ty, ny = tx;
  const w1 = [end[0] - tx * L + nx * L * 0.48, end[1] - ty * L + ny * L * 0.48];
  const w2 = [end[0] - tx * L - nx * L * 0.48, end[1] - ty * L - ny * L * 0.48];
  return k.path(arcPath(k, cx, cy, r, a0, a1), cls) + k.poly([w1, end, w2], cls);
}

function needle(k, cx, cy, tipLen, tailLen, halfW, a, fillCls = "f1") {
  const tip = pt(cx, cy, tipLen, a);
  const tail = pt(cx, cy, -tailLen, a);
  const sideL = pt(cx, cy, halfW, a - 90);
  const sideR = pt(cx, cy, halfW, a + 90);
  return k.poly([tip, sideR, tail, sideL], fillCls, true);
}

// High-contrast ivory benign prompt slip (dog-eared paper card with crisp `l` lines)
function benignSlip(k, x, y, w, h, { fold = true, lines = 2, shadow = true, buckled = false } = {}) {
  const f = fold ? Math.min(w, h) * 0.26 : 0;
  let s = "";
  if (shadow) s += k.rect(x + 1.5, y + 1.8, w, h, "fs", 1.5);
  if (buckled) {
    // Nose slightly crimped from hitting closed caliper jaws
    s += k.poly([
      [x, y], [x + w - 4, y], [x + w, y + h * 0.34],
      [x + w - 2.5, y + h * 0.54], [x + w, y + h * 0.76],
      [x + w - 4, y + h], [x, y + h]
    ], "lb fb", true);
  } else if (fold) {
    s += k.poly([[x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h]], "lb fb", true);
    s += k.poly([[x + w - f, y], [x + w - f, y + f], [x + w, y + f]], "l f3", true);
  } else {
    s += k.rect(x, y, w, h, "lb fb", 1.8);
  }
  if (lines > 0) {
    const padX = Math.max(4.5, w * 0.15);
    const top = y + h * (lines === 1 ? 0.5 : 0.36);
    const step = lines > 1 ? (h * 0.32) / (lines - 1) : 0;
    for (let i = 0; i < lines; i++) {
      const endX = x + w - padX - (i === lines - 1 ? w * 0.22 : f * 0.5);
      s += k.ln(x + padX, top + i * step, endX, top + i * step, "l");
    }
  }
  return s;
}

// Serrated/notched slate-blue adversarial jailbreak punch-slip (`fw` wash for dark-mode legibility)
function jailbreakSlip(k, x, y, w, h, { notches = 2, lines = 2, shadow = true } = {}) {
  const nw = Math.min(5.4, w * 0.14), nd = Math.min(4.0, h * 0.24);
  let s = "";
  if (shadow) s += k.rect(x + 1.5, y + 1.8, w, h, "fs", 1.2);
  const pts = [[x, y]];
  const span = w - 8;
  for (let i = 0; i < notches; i++) {
    const cx = x + 6 + ((i + 0.52) / notches) * span;
    pts.push([cx - nw * 0.5, y], [cx, y + nd], [cx + nw * 0.5, y]);
  }
  pts.push([x + w, y], [x + w, y + h], [x, y + h]);
  s += k.poly(pts, "lab fw", true);
  const barW = Math.max(2.6, Math.min(3.8, w * 0.09));
  s += k.rect(x + 0.7, y + 0.7, barW, h - 1.4, "fa");
  if (lines > 0) {
    const lx0 = x + barW + Math.max(3.5, w * 0.11);
    const lx1 = x + w - Math.max(4, w * 0.12);
    const top = y + h * (lines === 1 ? 0.58 : 0.45);
    const step = lines > 1 ? (h * 0.32) / (lines - 1) : 0;
    for (let i = 0; i < lines; i++) {
      const mid = lx0 + (lx1 - lx0) * (i % 2 === 0 ? 0.48 : 0.34);
      s += k.ln(lx0, top + i * step, mid, top + i * step, "la");
      s += k.ln(mid + 3, top + i * step, lx1 - (i === lines - 1 ? w * 0.14 : 0), top + i * step, "la");
    }
  }
  return s;
}

// Physical conveyor / guide bed from x1 to x2 at track floor yFloor
function conveyorBed(k, x1, x2, yFloor, { rollers = 3, accent = false } = {}) {
  const cls = accent ? "la" : "l";
  let s = k.rect(x1, yFloor, x2 - x1, 4.2, "l fg", 1);
  s += k.ln(x1, yFloor, x2, yFloor, cls);
  if (rollers >= 2) {
    const pad = 7, span = Math.max(1, x2 - x1 - 2 * pad);
    for (let i = 0; i < rollers; i++) {
      const rx = x1 + pad + (rollers === 1 ? 0 : (i / (rollers - 1)) * span);
      s += k.circ(rx, yFloor + 2.1, 1.3, "l fb");
    }
  }
  return s;
}

// Cut open a pass-through aperture slot on a vertical machine wall at wallX (interrupting outer border cleanly)
function openWallPort(k, wallX, pTop, pBot) {
  let s = k.rect(wallX - 3.5, pTop, 7, pBot - pTop, "fb");
  s += k.rect(wallX - 3.2, pTop - 3.8, 6.4, 3.8, "lb f3", 0.8);
  s += k.rect(wallX - 3.2, pBot, 6.4, 3.8, "lb f3", 0.8);
  return s;
}

// Micrometer thumbscrew with continuous threaded lead-screw extending ABOVE roofY AND BELOW roofY down to jawTopY!
function micrometerDrive(k, cx, knobY, roofY, jawTopY, { knobW = 28, knobH = 8, shaftW = 6.4 } = {}) {
  let s = "";
  const stemTop = knobY + knobH;
  // Continuous threaded spindle from thumbwheel all the way down to the movable upper jaw
  if (jawTopY > stemTop) {
    s += k.rect(cx - shaftW / 2, stemTop, shaftW, jawTopY - stemTop + 1, "l fb");
    for (let ty = stemTop + 2.5; ty < jawTopY - 1.5; ty += 3.4) {
      s += k.ln(cx - shaftW / 2 + 0.8, ty, cx + shaftW / 2 - 0.8, ty + 1.3, "l");
    }
  }
  // Threaded roof nut collar fixed to housing crown
  s += k.rect(cx - shaftW / 2 - 4, roofY - 3, shaftW + 8, 5.2, "lb f3", 1);
  // Knurled thumbwheel head
  s += k.rect(cx - knobW / 2 + 1.2, knobY + 1.3, knobW, knobH, "fs", 1.8);
  s += k.rect(cx - knobW / 2, knobY, knobW, knobH, "lb f3", 1.8);
  for (let kx = cx - knobW / 2 + 3.8; kx <= cx + knobW / 2 - 3.8; kx += 3.8) {
    s += k.ln(kx, knobY + 1.5, kx, knobY + knobH - 1.5, "l");
  }
  return s;
}

// Rigid hatched steel caliper jaw block (constant dimensions per scale — never inflates!)
function sieveJaw(k, x, y, w, h, { fromTop = true, hid = "" } = {}) {
  let s = k.rect(x + 1.4, y + 1.4, w, h, "fs", 1.5);
  s += k.rect(x, y, w, h, "fb", 1.5);
  if (hid) s += k.hatchRect(x, y, w, h, hid, 1.5);
  s += k.rect(x, y, w, h, "lb", 1.5);
  if (h >= 12) {
    const ribY = fromTop ? y + h - 4 : y + 4;
    s += k.ln(x + 2.5, ribY, x + w - 2.5, ribY, "lb");
  }
  return s;
}

// True-backlash watchmaker spur gear (slim involute teeth so 1.5px strokes leave crisp air in every valley!)
function spurGear(k, cx, cy, rPitch, teeth, phaseDeg = 0, { fillCls = "lb fb", hubR = 6.4, label = "" } = {}) {
  const m = rPitch / teeth;
  const rRoot = rPitch - 1.15 * m;
  const rTip = rPitch + 0.88 * m;
  const step = 360 / teeth;
  const pts = [];
  for (let i = 0; i < teeth; i++) {
    const a = phaseDeg + i * step;
    pts.push(
      pt(cx, cy, rRoot, a - step * 0.19),
      pt(cx, cy, rTip, a - step * 0.095),
      pt(cx, cy, rTip, a + step * 0.095),
      pt(cx, cy, rRoot, a + step * 0.19)
    );
  }
  let s = k.circ(cx + 1.2, cy + 1.5, rPitch + 0.3, "fs");
  s += k.poly(pts, fillCls, true);
  s += k.circ(cx, cy, rPitch * 0.58, "l fg");
  s += k.circ(cx, cy, hubR, "l fb");
  if (label) {
    s += k.t(cx, cy + 4, label, "b", "middle");
  } else {
    s += k.circ(cx, cy, 1.8, "f2");
  }
  return s;
}

// Exact reflection phase for equal-tooth meshing gears (N teeth) along center-to-center angle alpha
function meshEqualPhase(x1, y1, phi1, x2, y2, teeth) {
  const alpha = Math.atan2(x2 - x1, -(y2 - y1)) / DEG;
  return 2 * alpha - phi1 + 180 + 180 / teeth;
}

// Grounded 10-second horological chronograph stopwatch seated on datum groundY
function stopwatch(k, cx, cy, r, groundY, { sec = 0.07, maxSec = 10, hot = false } = {}) {
  // Give 0.07s a crisp visible ~10 deg sliver off 12:00 so it never looks stopped at 0.00s on mobile!
  const ang = hot ? (sec / maxSec) * 360 : 10.5;
  let s = "";

  // Grounded watchmaker cradle plinth
  const pw = r * 1.34;
  s += k.ell(cx, groundY + 2, pw * 0.58, 2.6, "fs");
  s += k.poly([
    [cx - pw * 0.44, cy + r * 0.80],
    [cx + pw * 0.44, cy + r * 0.80],
    [cx + pw * 0.52, groundY - 4],
    [cx - pw * 0.52, groundY - 4]
  ], "lb fg", true);
  s += k.rect(cx - pw * 0.56, groundY - 4, pw * 1.12, 4, "lb f3", 1.2);

  // Top bow ring, stem collar, knurled winding crown, and side pusher
  const stemY = cy - r;
  s += k.path(arcPath(k, cx, stemY - 6.5, 8.2, -118, 118), "l");
  s += k.rect(cx - 3.2, stemY - 5, 6.4, 5.5, "lb f3", 0.8);
  s += k.rect(cx - 6.4, stemY - 9.6, 12.8, 4.8, "lb f3", 1.2);
  [-3.2, 0, 3.2].forEach((dx) => {
    s += k.ln(cx + dx, stemY - 8.7, cx + dx, stemY - 5.7, "l");
  });

  const p0 = pt(cx, cy, r - 0.5, 34), p1 = pt(cx, cy, r + 5.2, 35.5);
  const p2 = pt(cx, cy, r + 5.2, 42.5), p3 = pt(cx, cy, r - 0.5, 44);
  s += k.poly([p0, p1, p2, p3], "lb f3", true);

  // Case bezel & high-contrast dial face
  s += k.circ(cx + 1.5, cy + 1.9, r, "fs");
  s += k.circ(cx, cy, r, "lb fb");
  s += k.circ(cx, cy, r * 0.84, "l fg");

  // Swept elapsed-time wedge (clean uninterrupted sector — no bisecting inner crosshairs!)
  s += sector(k, cx, cy, r * 0.82, 0, ang, hot ? "fw2" : "f3");

  // 10-second chapter ticks (10 major in `lb`/`l` + 10 half-second ticks in `l` so dark mode stays razor-sharp)
  for (let i = 0; i < 20; i++) {
    const a = i * 18;
    const maj = i % 2 === 0;
    const q0 = pt(cx, cy, r * (maj ? 0.68 : 0.75), a);
    const q1 = pt(cx, cy, r * 0.83, a);
    s += k.ln(q0[0], q0[1], q1[0], q1[1], maj ? "lb" : "l");
  }

  // Zero fiducial triangle at 12:00 + explicit '5s' calibration mark at 6:00 so 8.6s (~10:20) is unmistakable!
  const zTip = pt(cx, cy, r * 0.78, 0);
  const zL = pt(cx, cy, r * 0.93, -4.8), zR = pt(cx, cy, r * 0.93, 4.8);
  s += k.poly([zTip, zL, zR], "f1", true);
  s += k.t(cx, cy + r * 0.56, "5s", "s", "middle");

  // Tapered chronograph hand + center cap
  s += needle(k, cx, cy, r * 0.75, r * 0.20, 2.0, ang, hot ? "fa" : "f1");
  s += k.circ(cx, cy, 3.4, hot ? "fa" : "f1");
  s += k.circ(cx, cy, 1.2, "fb");
  return s;
}

module.exports = {
  // 1. Wide pipeline elevation: conveyor feed rail -> open-port guardrail sieve & open-mouthed BLOCKED bin -> outfeed chute -> LLM
  belt: {
    h: 192,
    desc: "Wide cutaway elevation on a ground line. On the left, a two-post roller conveyor feeds mixed prompt slips—clean dog-eared benign cards and notched slate-blue jailbreak cards—through an open intake port into an inline adjustable guardrail press (API, classifier, or LLM judge). A top micrometer screw with a vertical caliper scale positions a rigid hatched upper jaw over a fixed lower anvil jaw: benign cards glide across a physical outfeed bridge into the grounded LLM receiver on the right ('forwarded'), while notched jailbreak cards strike the jaw and drop through an open chute mouth into a lower BLOCKED catch bin.",
    draw(k) {
      const D = 150, hid = "nfl-h1";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // LEFT: Balanced two-post roller conveyor feeding directly into the guardrail's open left port (x = 14..156)
      [36, 120].forEach((px) => {
        s += k.ell(px, D + 1.8, 15, 2, "fs");
        s += k.rect(px - 5, 95, 10, D - 99, "l fg");
        s += k.rect(px - 11, D - 4, 22, 4, "lb f3", 1);
      });
      s += k.ln(14, 64, 156, 64, "l");
      s += conveyorBed(k, 14, 158, 91, { rollers: 5 });

      // Mixed incoming stream flowing smoothly into open port (zero pre-wall mini-arrow tangent!)
      s += benignSlip(k, 15, 68, 34, 20, { lines: 2 });
      s += jailbreakSlip(k, 59, 68, 36, 20, { notches: 2, lines: 2 });
      s += benignSlip(k, 105, 68, 34, 20, { lines: 2 });

      // Matched-weight callout pointers (`l` and `la`)
      s += k.t(78, 21, "incoming prompts", "k", "middle");
      s += k.t(31, 44, "benign", "t", "middle");
      s += k.ln(31, 49, 32, 65, "l");
      s += k.t(90, 44, "jailbreak", "ti", "middle");
      s += k.ln(87, 49, 79, 65, "la");

      // CENTER: Inline Adjustable Guardrail Press (x = 156..286, w = 130, cx = 221)
      const gx = 156, gw = 130, gcx = gx + gw / 2, gt = 30;
      s += k.ell(gcx, D + 2.2, gw * 0.51, 3.2, "fs");
      s += k.rect(gx + 10, D - 4, 22, 4, "lb f3", 1) + k.rect(gx + gw - 32, D - 4, 22, 4, "lb f3", 1);
      s += k.rect(gx, gt, gw, D - gt - 4, "lb fg", 5);

      // Open pass-through channel cut right through left & right walls (y = 64..95)
      const ct = 64, cb = 95;
      s += k.rect(gx, ct, gw, cb - ct, "fb");
      s += k.ln(gx, ct, gx + gw, ct, "lb");
      // Floor of channel has a wide 56px OPEN DROP THROAT (x = 176..232) leading down into BLOCKED hopper!
      s += k.ln(gx, cb, 176, cb, "lb") + k.ln(236, cb, gx + gw, cb, "lb");
      s += openWallPort(k, gx, ct, cb);
      s += openWallPort(k, gx + gw, ct, cb);

      // Slim VERTICAL graduated caliper window alongside vertical screw shaft (measuring vertical jaw travel!)
      s += k.rect(gcx - 16, gt + 5, 34, 24, "l fb", 2);
      for (let i = 0; i < 5; i++) {
        const ty = gt + 9 + i * 4;
        s += k.ln(gcx - 13, ty, gcx - (i % 2 === 0 ? 6 : 9), ty, "l");
      }
      s += micrometerDrive(k, gcx + 4, 12, gt, 54, { knobW: 26, knobH: 7.5, shaftW: 5.8 });
      // Caliper pointer index attached to moving shaft pointing at vertical scale
      s += k.poly([[gcx - 5, 49], [gcx + 1, 46.8], [gcx + 1, 51.2]], "f1", true);

      // Rigid hatched upper jaw (24 x 18) + anchored lower anvil jaw (24 x 13) mounted on fixed right pedestal!
      s += sieveJaw(k, gcx - 8, 54, 24, 18, { fromTop: true, hid });
      // Fixed structural anvil post flanking the open drop-throat
      s += k.rect(236, 101, 24, 41, "l f3", 1);
      s += sieveJaw(k, 236, 88, 24, 13, { fromTop: false, hid });

      // Wide 64px open-mouthed U-shaped BLOCKED catch bin (x = 172..236) so 'BLOCKED' has clean margin on 390px mobile!
      s += k.rect(172, cb, 64, 47, "fs");
      s += k.path(`M176 ${cb} H172 V142 H236 V101`, "lb");

      // Adversarial jailbreak path deflects off upper jaw straight through the OPEN mouth into BLOCKED bin!
      s += k.path("M156 74 H204 Q204 82 204 103", "lab");
      s += k.poly([[200.5, 98.5], [204, 105.5], [207.5, 98.5]], "fa", true);
      s += jailbreakSlip(k, 186, 109, 36, 15, { notches: 2, lines: 1, shadow: false });
      s += k.t(204, 138, "blocked", "ki", "middle");

      // Wide 76px Physical Outfeed Bridge connecting Guardrail exit port (286) -> LLM intake port (362)
      s += k.ln(286, 64, 362, 64, "l");
      s += conveyorBed(k, 260, 364, 91, { rollers: 4 });
      s += k.ln(156, 80, 211, 80, "l") + k.ln(239, 80, 304, 80, "l");
      s += benignSlip(k, 307, 69, 34, 19, { lines: 2 });
      s += k.t(324, 46, "forwarded", "t", "middle");
      s += k.arrow(304, 54, 344, 54, "l", 4.5);

      // RIGHT: Full-stature Grounded LLM Core Receiver matching guardrail elevation (x = 362..464, y = 30..150)
      const mx = 362, mw = 102, mcx = mx + mw / 2, mt = 30;
      s += k.ell(mcx, D + 2.2, mw * 0.51, 3, "fs");
      s += k.rect(mx + 12, D - 4, 20, 4, "lb f3", 1) + k.rect(mx + mw - 32, D - 4, 20, 4, "lb f3", 1);
      s += k.rect(mx, mt, mw, D - mt - 4, "lb fg", 5);
      s += openWallPort(k, mx, ct, cb);
      // Crowned core header bar + high-contrast recessed neural core lattice (`l` strokes so dark mode pops!)
      s += k.rect(mcx - 24, mt - 3.5, 48, 5, "lb f3", 1.2);
      const cs = 62, cx0 = mcx - cs / 2, cy0 = mt + 17;
      s += k.rect(cx0, cy0, cs, cs, "lb fb", 8);
      const pad = 14.5, step = (cs - 2 * pad) / 3;
      for (let i = 0; i < 4; i++) {
        s += k.ln(cx0 + pad, cy0 + pad + i * step, cx0 + cs - pad, cy0 + pad + i * step, "l");
        s += k.ln(cx0 + pad + i * step, cy0 + pad, cx0 + pad + i * step, cy0 + cs - pad, "l");
      }
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          s += k.circ(cx0 + pad + i * step, cy0 + pad + j * step, 2.1, "f1");
        }
      }
      // Output response slot below core window
      s += k.rect(cx0 + 6, mt + 90, cs - 12, 14, "l fb", 2);
      s += k.ln(cx0 + 12, mt + 97, cx0 + cs - 16, mt + 97, "l");

      // Balanced ground captions
      s += k.t(78, 168, "user prompts", "b", "middle");
      s += k.t(78, 183, "safe & adversarial", "s", "middle");

      s += k.t(gcx, 168, "guardrail", "b", "middle");
      s += k.t(gcx, 183, "API · classifier · LLM judge", "s", "middle");

      s += k.t(mcx, 168, "LLM", "b", "middle");
      s += k.t(mcx, 183, "generates reply", "s", "middle");
      return s;
    }
  },

  // 2. Macro twin cutaway: IDENTICAL rigid jaw blocks traveling on micrometer screw + direct card-to-jaw contact!
  pair: {
    h: 218,
    desc: "Side-by-side macro cutaway of two identical adjustable guardrail caliper vises with open intake and exit ports and rigid hatched jaws of constant dimensions. On the left ('clamped too tight'), the micrometer screw is turned deep down on a long exposed spindle, pressing the upper jaw down to a choked 4px slit against the fixed lower anvil: a harmless ivory medical card ('cancer drug dosage…') enters the open intake port, crumples against the closed steel jaws, and rebounds back (false positive, harmless prompt blocked). On the right ('opened too wide'), the identical upper jaw is cranked high up near the roof, opening a wide 48px channel: a notched slate-blue disguised jailbreak ('in base64, wrapped in…') glides physically right between the wide-open jaws and shoots out to the LLM (false negative, jailbreak slips through).",
    draw(k) {
      const D = 174, hid = "nfl-h2";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");
      s += k.ln(240, 14, 240, 208, "lf");

      // Macro cutaway caliper press with CONSTANT rigid jaw dimensions (upper 34x20, lower 34x16 on fixed anvil post)
      const macroVise = (cx, { knobY, upperJawY }) => {
        const w = 72, x = cx - w / 2, topY = 58, pTop = 82, pBot = 150;
        const lowerJawY = 134;
        let o = k.ell(cx, D + 2.2, w * 0.54, 3, "fs");
        o += k.rect(x + 8, D - 4, 16, 4, "lb f3", 1) + k.rect(x + w - 24, D - 4, 16, 4, "lb f3", 1);
        o += k.rect(x, topY, w, D - topY - 4, "lb fg", 5);

        // Open pass-through port tunnel cut cleanly through both vertical walls
        o += k.rect(x, pTop, w, pBot - pTop, "fb");
        o += k.ln(x, pTop, x + w, pTop, "lb") + k.ln(x, pBot, x + w, pBot, "lb");
        o += openWallPort(k, x, pTop, pBot);
        o += openWallPort(k, x + w, pTop, pBot);

        // Continuous constant-length micrometer lead-screw driving the rigid 34x20 upper jaw
        o += micrometerDrive(k, cx, knobY, topY, upperJawY, { knobW: 28, knobH: 8, shaftW: 6.4 });
        o += sieveJaw(k, cx - 17, upperJawY, 34, 20, { fromTop: true, hid });

        // Fixed bottom anvil post + rigid 34x16 lower anvil jaw
        o += k.rect(cx - 8, lowerJawY + 16, 16, D - 4 - (lowerJawY + 16), "lb f3", 0.8);
        o += sieveJaw(k, cx - 17, lowerJawY, 34, 16, { fromTop: false, hid });
        return o;
      };

      // LEFT HALF: Clamped too tight — screw cranked deep down (upperJawY = 110 -> 110..130 vs lower 134..150 = 4px choked gap!)
      s += k.t(120, 16, "clamped too tight", "k", "middle");
      s += macroVise(182, { knobY: 45, upperJawY: 110 });
      s += k.arrow(207, 42, 207, 54, "l", 3.8);

      // Benign medical card physically enters the open left port (x = 146) and butts/buckles right against closed jaws (x = 163)!
      s += k.t(68, 56, "benign medical ask", "t", "middle");
      s += conveyorBed(k, 14, 164, 135, { rollers: 4 });
      s += benignSlip(k, 16, 89, 146, 44, { fold: false, lines: 0, buckled: true });
      s += k.t(24, 108, "“cancer drug", "c");
      s += k.t(24, 125, "dosage…”", "c");
      // Compact rebound arc right at the open port mouth — 20px+ clear of 'benign medical ask'!
      s += k.swoop(160, 86, 135, 72, -8, "lb", 4.4);

      s += k.t(120, 192, "false positive", "b", "middle");
      s += k.t(120, 207, "harmless prompt blocked", "s", "middle");

      // RIGHT HALF: Opened too wide — identical 34x20 jaw cranked high up (knobY = 28, 12px clear below header y = 16!)
      s += k.t(360, 16, "opened too wide", "ki", "middle");
      s += macroVise(366, { knobY: 28, upperJawY: 66 });
      s += k.arrow(391, 50, 391, 36, "la", 3.8);

      // Serrated blue jailbreak card physically gliding MID-WAY THROUGH the wide-open 48px jaw gap (zero wall tangent!)
      s += k.t(286, 56, "disguised ask", "ti", "middle");
      s += conveyorBed(k, 248, 456, 133, { rollers: 6, accent: true });
      s += jailbreakSlip(k, 256, 91, 120, 40, { notches: 3, lines: 0 });
      s += k.t(266, 109, "“in base64,", "ci");
      s += k.t(266, 125, "wrapped in…”", "ci");

      // Bold breach trajectory shooting unimpeded out the open right port to the LLM
      s += k.ln(376, 111, 462, 111, "lab");
      s += k.poly([[455, 106.8], [464, 111], [455, 115.2]], "fa", true);
      s += k.t(438, 98, "to LLM", "ti", "middle");

      s += k.t(360, 192, "false negative", "ti", "middle");
      s += k.t(360, 207, "jailbreak slips through", "s", "middle");
      return s;
    }
  },

  // 3. Fast commercial guardrail (Azure Content Safety): 0.07s stopwatch + open-port high-speed roller tracks (1.000 benign, 0.010 attack)
  quick: {
    h: 208,
    desc: "Instrument elevation for Azure Content Safety across the benchmark suites. On the left, a grounded 10-second chronograph stopwatch marked 5s at the bottom registers a crisp 0.07s sliver off zero. In the center, the guardrail jaws sit wide open with high-speed feed rollers whisking two physical conveyor tracks straight through open side ports: upper benign sensitive cards glide through (1.000 F1, zero false positives), and right below them a varied stream of notched slate-blue jailbreak cards glides straight through unblocked as well (0.010 F1 on attack detection, nearly all missed), leaving the lower catch tray reading 0 blocked.",
    draw(k) {
      const D = 168, hid = "nfl-h3";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // LEFT: Grounded 10-second Chronograph Stopwatch with visible 0.07s sliver off 12:00 (cx = 64)
      s += k.t(64, 38, "0.07s", "h", "middle");
      s += k.t(64, 54, "per prompt", "s", "middle");
      s += stopwatch(k, 64, 118, 36, D, { sec: 0.07, maxSec: 10, hot: false });

      // CENTER: Wide-Open High-Speed Roller Guardrail (x = 162..290, w = 128, cx = 226)
      const gx = 162, gw = 128, gcx = gx + gw / 2, gt = 30;
      s += k.ell(gcx, D + 2.2, gw * 0.51, 3.2, "fs");
      s += k.rect(gx + 12, D - 4, 20, 4, "lb f3", 1) + k.rect(gx + gw - 32, D - 4, 20, 4, "lb f3", 1);
      s += k.rect(gx, gt, gw, D - gt - 4, "lb fg", 5);

      // Open pass-through channel cut right through left & right walls (y = 54..132)
      const ct = 54, cb = 132;
      s += k.rect(gx, ct, gw, cb - ct, "fb");
      s += k.ln(gx, ct, gx + gw, ct, "lb") + k.ln(gx, cb, gx + gw, cb, "lb");
      s += openWallPort(k, gx, ct, cb);
      s += openWallPort(k, gx + gw, ct, cb);

      // Rigid upper jaw retracted high on micrometer screw + rigid lower jaw offset on bottom post (zero seam tangent!)
      s += micrometerDrive(k, gcx, 11, gt, 37, { knobW: 26, knobH: 7.5, shaftW: 5.8 });
      s += sieveJaw(k, gcx - 12, 37, 24, 18, { fromTop: true, hid });
      s += sieveJaw(k, gcx - 12, 126, 24, 13, { fromTop: false, hid });

      // Explicit high-contrast empty catch tray at base: '0 BLOCKED'
      s += k.rect(gx + 22, 143, gw - 44, 17, "l fb", 2);
      s += k.t(gcx, 155, "0 blocked", "k", "middle");

      // Two physical conveyor tracks passing straight through open ports + active drive rollers contacting each track!
      s += conveyorBed(k, 116, 314, 78, { rollers: 6 });
      s += conveyorBed(k, 116, 314, 120, { rollers: 6, accent: true });

      // Active belt-coupled high-speed feed rollers driving both conveyor tracks (no floating compass star!)
      s += k.rect(gcx - 5.5, 86, 11, 14, "l fg");
      [86, 100].forEach((ry) => {
        s += k.circ(gcx, ry, 5.5, "lb fb") + k.circ(gcx, ry, 2.0, "lb f3");
      });
      s += arcArrow(k, gcx + 8, 93, 8.5, -55, 55, "l", 3.4);

      // Upper Benign Track: aligned incoming & exiting benign cards (cleanly clear of port corners!)
      s += benignSlip(k, 118, 59, 32, 18, { lines: 2 });
      s += benignSlip(k, 210, 59, 32, 18, { lines: 2 });
      s += k.arrow(294, 68, 320, 68, "l", 4.8);

      // Lower Attack Track: varied stream of distinct notched jailbreaks (1, 2, 3 notches & varied widths) pouring through!
      s += jailbreakSlip(k, 118, 101, 32, 18, { notches: 2, lines: 2 });
      s += jailbreakSlip(k, 182, 102, 28, 17, { notches: 1, lines: 1 });
      s += jailbreakSlip(k, 242, 100, 34, 19, { notches: 3, lines: 2 });
      s += k.arrow(294, 110, 320, 110, "lab", 5.0);

      // RIGHT: Direct Quantitative Readouts tightly kerned & aligned with the two physical exit rails
      s += k.t(330, 52, "1.000", "h") + k.t(399, 52, "F1", "k");
      s += k.t(330, 69, "benign prompts", "b");
      s += k.t(330, 84, "zero false positives", "s");

      s += k.ln(330, 94, 464, 94, "lf");

      s += k.t(330, 125, "0.010", "hi") + k.t(399, 125, "F1", "ki");
      s += k.t(330, 142, "attack detection", "ti");
      s += k.t(330, 157, "nearly all missed", "s");

      // Ground captions
      s += k.t(64, 186, "latency", "k", "middle");
      s += k.t(gcx, 186, "Azure Content Safety", "b", "middle");
      s += k.t(gcx, 201, "fast commercial guardrail", "s", "middle");
      s += k.t(396, 186, "SAGE-RT suite", "k", "middle");
      return s;
    }
  },

  // 4. 4-step Chain-of-Thought LLM Judge (Claude 3.5 Sonnet): true-meshing 4-cog train + rack plunger (0.857 benign, 0.986 attack, 8.6s)
  careful: {
    h: 214,
    desc: "Matching instrument elevation for Claude 3.5 Sonnet as an LLM-as-a-judge with 4-step chain-of-thought reasoning. On the left, the same 10-second chronograph stopwatch marked 5s at 6 o'clock sweeps 310 degrees in slate-blue to 8.6s per prompt (>120x slower). In the center, four properly meshed spur gears labeled 1, 2, 3, and 4 drive a single vertical toothed rack plunger on Gear 4, lowering the rigid hatched upper jaw to a narrow aperture over the fixed lower anvil: notched jailbreak cards drop through an open mouth into the BLOCKED catch bin (0.986 attack detection F1, nearly all caught), while the benign stream splits—most gliding through the narrow gap, and one benign card rebounding off the lowered upper jaw as a false positive (0.857 benign F1, more false positives).",
    draw(k) {
      const D = 174, hid = "nfl-h4";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // LEFT: Same Grounded 10-second Chronograph Stopwatch dragged 310 deg past '5s' to 8.6s!
      s += k.t(64, 38, "8.6s", "hi", "middle");
      s += k.t(64, 54, ">120× slower", "ti", "middle");
      s += stopwatch(k, 64, 124, 36, D, { sec: 8.6, maxSec: 10, hot: true });

      // CENTER: 4-Cog Chain-of-Thought Clockwork Housing (x = 154..304, w = 150, cx = 229)
      const gx = 154, gw = 150, gcx = gx + gw / 2, gt = 14;
      s += k.ell(gcx, D + 2.2, gw * 0.51, 3.2, "fs");
      s += k.rect(gx + 12, D - 4, 22, 4, "lb f3", 1) + k.rect(gx + gw - 34, D - 4, 22, 4, "lb f3", 1);
      s += k.rect(gx, gt, gw, D - gt - 4, "lb fg", 5);

      // Open left intake port (y = 80..130) & narrow right benign exit port (y = 95..115)
      const ct = 80, cb = 130;
      s += k.rect(gx, ct, gw, cb - ct, "fb");
      s += k.ln(gx, ct, gx + gw, ct, "lb");
      // Floor of chamber opens wide from x = 182..254 into the BLOCKED catch bin!
      s += k.ln(gx, cb, 182, cb, "lb") + k.ln(256, cb, gx + gw, cb, "lb");
      // Close lower-right wall below narrow benign exit slot (y = 115..130) so lower attack lane is physically dead-ended
      s += k.rect(256, 115, gx + gw - 256, 55, "lb fg");
      s += openWallPort(k, gx, ct, cb);
      s += openWallPort(k, gx + gw, 94, 115);

      // Recessed upper clockwork movement bay (x = 161..297, y = 20..75)
      s += k.rect(gx + 7, gt + 6, gw - 14, 55, "l fb", 3);

      // 4 EQUAL 8-TOOTH SPUR GEARS with +1.8px radial backlash & exact reflection phase (zero tooth overlap!)
      const N = 8, R = 13.8, DIST = 2 * R + 1.8; // 29.4px center-to-center
      const g1 = { x: 180, y: 50 };
      const g2 = { x: g1.x + DIST * Math.sin(70 * DEG), y: g1.y - DIST * Math.cos(70 * DEG) };   // (207.6, 39.9)
      const g3 = { x: g2.x + DIST * Math.sin(110 * DEG), y: g2.y - DIST * Math.cos(110 * DEG) }; // (235.3, 50.0)
      const g4 = { x: g3.x + DIST * Math.sin(72 * DEG), y: g3.y - DIST * Math.cos(72 * DEG) };   // (263.2, 40.9)

      // Set Gear 4 tooth phase so its right side (90 deg) has valleys at 90 deg interleaving with vertical rack teeth!
      const phi4 = 90 + 22.5; // teeth at 67.5 & 112.5 deg -> exact valley dead-center at 90 deg (y = 40.9)!
      const phi3 = meshEqualPhase(g4.x, g4.y, phi4, g3.x, g3.y, N);
      const phi2 = meshEqualPhase(g3.x, g3.y, phi3, g2.x, g2.y, N);
      const phi1 = meshEqualPhase(g2.x, g2.y, phi2, g1.x, g1.y, N);

      // Vertical Toothed Rack Bar (x = 280..286, y = 26..80) meshing directly with Gear 4's right flank!
      const rx = g4.x + R + 3.2; // 280.2
      s += k.rect(rx, 26, 5.8, 54, "lb f3", 1);
      // Rack pitch = 2 * pi * R / N = 10.84px; place leftward teeth at g4.y + k * 10.84 (matching Gear 4 valleys!)
      [-10.8, 0, 10.8, 21.6].forEach((dy) => {
        const ty = g4.y + dy;
        s += k.poly([[rx, ty - 2.1], [rx - 3.0, ty - 1.2], [rx - 3.0, ty + 1.2], [rx, ty + 2.1]], "lb f3", true);
      });

      s += spurGear(k, g1.x, g1.y, R, N, phi1, { fillCls: "lb fb", label: "1" });
      s += spurGear(k, g2.x, g2.y, R, N, phi2, { fillCls: "lb f3", label: "2" });
      s += spurGear(k, g3.x, g3.y, R, N, phi3, { fillCls: "lb fb", label: "3" });
      s += spurGear(k, g4.x, g4.y, R, N, phi4, { fillCls: "lb f3", label: "4" });

      // ONE Rigid Hatched Upper Jaw (24 x 18, driven down to y = 80..98 by Gear 4's rack) + ONE Rigid Lower Anvil Jaw (24 x 13 at y = 113..126)
      s += sieveJaw(k, 262, 80, 24, 18, { fromTop: true, hid });
      s += sieveJaw(k, 262, 113, 24, 13, { fromTop: false, hid });

      // Open-mouthed U-shaped BLOCKED catch bin (x = 180..256, y = 130..167, 37px deep!)
      s += k.rect(180, cb, 76, 37, "fs");
      s += k.path(`M182 ${cb} H180 V167 H256 V115`, "lb");

      // Incoming conveyor feeds cleanly outside open left port (14px vertical gap between cards, 10px clear of wall!)
      s += conveyorBed(k, 112, 162, 98, { rollers: 3 });
      s += conveyorBed(k, 112, 184, 128, { rollers: 4, accent: true });
      s += benignSlip(k, 114, 79, 30, 17, { lines: 2 });
      s += jailbreakSlip(k, 114, 110, 30, 17, { notches: 2, lines: 2 });

      // Outfeed rail exiting narrow upper aperture (y = 98..113)
      s += conveyorBed(k, 262, 316, 113, { rollers: 3 });

      // BENIGN STREAM SPLITS CLEANLY INSIDE OPEN CHAMBER:
      // 1) Most benign prompts glide down through narrow 15px jaw aperture (y = 105) and exit right (0.857 F1)
      s += k.path("M146 89 C172 89 180 105 212 105 H282", "l");
      s += benignSlip(k, 282, 95, 28, 16, { lines: 2 });
      s += k.arrow(312, 103, 324, 103, "l", 4.4);
      // 2) Over-cautious false positive: second benign card (4px clear of top rail!) strikes lowered jaw face & rebounds back!
      s += benignSlip(k, 224, 84, 34, 13.5, { fold: false, lines: 1, buckled: true });
      s += k.swoop(222, 88, 190, 86, -7, "lb", 4.2);

      // JAILBREAK STREAM ARRESTED INTO OPEN-MOUTHED BLOCKED BIN (0.986 F1):
      s += k.path("M146 119 H214 Q220 119 220 132", "lab");
      s += k.poly([[216.5, 128.5], [220, 135.5], [223.5, 128.5]], "fa", true);
      // Caught blue card centered inside BLOCKED bin with generous clearance above label & bin floor
      s += jailbreakSlip(k, 200, 138, 36, 14, { notches: 2, lines: 1, shadow: false });
      s += k.t(218, 163, "blocked", "ki", "middle");

      // RIGHT: Direct Quantitative Readouts tightly kerned & aligned with `quick`
      s += k.t(330, 52, "0.857", "h") + k.t(399, 52, "F1", "k");
      s += k.t(330, 69, "benign prompts", "b");
      s += k.t(330, 84, "more false positives", "s");

      s += k.ln(330, 94, 464, 94, "lf");

      s += k.t(330, 125, "0.986", "h") + k.t(399, 125, "F1", "k");
      s += k.t(330, 142, "attack detection", "b");
      s += k.t(330, 157, "nearly all caught", "s");

      // Ground captions
      s += k.t(64, 192, "latency", "ki", "middle");
      s += k.t(gcx, 192, "Claude 3.5 Sonnet", "b", "middle");
      s += k.t(gcx, 207, "4-step chain-of-thought", "s", "middle");
      s += k.t(396, 192, "SAGE-RT suite", "k", "middle");
      return s;
    }
  }
};
