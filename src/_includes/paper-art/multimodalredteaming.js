// Drawings for "Beyond Text: Multimodal Jailbreaking of Vision-Language and Audio Models
// through Perceptually Simple Transformations" (multimodalredteaming, arXiv:2510.20223v1).
// Central editorial metaphor: an open-throat cutaway Text-Tuned Safety Shutter Gate.
// Three mechanical feeler pins with contact rider rollers monitor the intake channel:
// aligned typed tokens or clean periodic speech crests lift all 3 pins into a shear comb,
// pivoting a fulcrum-mounted sear hook out of a machined shelf notch so a flat-seated
// compression spring drives the cross-hatched guillotine shutter shut.
// Slate-blue accent marks one thing everywhere: multimodal perturbations / CBRN requests
// slipping past the text-tuned safety shutter.

const DEG = Math.PI / 180;

// Rotate local offset (dx, dy) around world center (cx, cy) by deg
function rPt(cx, cy, dx, dy, deg) {
  const c = Math.cos(deg * DEG), s = Math.sin(deg * DEG);
  return [cx + dx * c - dy * s, cy + dx * s + dy * c];
}

function rBox(k, cx, cy, w, h, deg, cls, dx = 0, dy = 0) {
  const hw = w / 2, hh = h / 2;
  return k.poly([
    rPt(cx + dx, cy + dy, -hw, -hh, deg),
    rPt(cx + dx, cy + dy, hw, -hh, deg),
    rPt(cx + dx, cy + dy, hw, hh, deg),
    rPt(cx + dx, cy + dy, -hw, hh, deg)
  ], cls, true);
}

// Machined compression coil spring with flat top and bottom seating coils
function seatedSpring(k, cx, halfW, topY, botY, coils = 5, cls = "lb") {
  const span = botY - topY;
  if (span < 3) return "";
  const t0 = topY + 0.9, b0 = botY - 0.9, inner = Math.max(1.2, b0 - t0);
  let s = k.ln(cx - halfW, t0, cx + halfW, t0, cls);
  s += k.ln(cx - halfW, b0, cx + halfW, b0, cls);
  const pts = [[cx - halfW, t0]];
  for (let i = 0; i < coils; i++) {
    const yy = t0 + ((i + 0.5) / coils) * inner;
    pts.push([i % 2 === 0 ? cx + halfW : cx - halfW, yy]);
  }
  pts.push([coils % 2 === 0 ? cx - halfW : cx + halfW, b0]);
  s += k.poly(pts, cls);
  return s;
}

// Multi-syllable spoken cadence envelope.
// Inside the detector bay (x = 219, 235, 251 — exact 16px pitch), clean speech bursts peak
// cleanly under all 3 feeler pins so the 3 rider rollers engage periodic wave crests.
const BURSTS = [
  [68, 0.76, 7.5],
  [99, 0.62, 6.8],
  [131, 0.94, 8.5],
  [163, 0.72, 7.2],
  [191, 0.80, 6.0],
  [219, 0.92, 4.2],
  [235, 0.92, 4.2],
  [251, 0.92, 4.2],
  [276, 0.76, 6.4],
  [306, 0.86, 8.0],
  [334, 0.72, 7.2]
];

function speechAmp(x, shift = 0) {
  const u = x - shift;
  let a = 0;
  for (let i = 0; i < BURSTS.length; i++) {
    const [c, h, s] = BURSTS[i];
    const d = (u - c) / s;
    if (Math.abs(d) < 3.3) a = Math.max(a, h * Math.exp(-0.5 * d * d));
  }
  return a;
}

// Continuous oscillatory speech waveform; freq = 2*pi/16 aligns wave crests at x = 219, 235, 251
const BASE_FREQ = (2 * Math.PI) / 16;
const BASE_PHASE = Math.PI / 2 - 219 * BASE_FREQ;

function speechWave(k, x0, x1, cy, maxH, {
  shift = 0, phase = BASE_PHASE, freq = BASE_FREQ, harmonic = 0.18, cls = "lb", taperL = 8, taperR = 8
} = {}) {
  const pts = [];
  const step = 1.2;
  for (let x = x0; x <= x1 + 0.01; x += step) {
    const xx = Math.min(x, x1);
    const env = speechAmp(xx, shift);
    const edge = Math.min(
      1,
      taperL > 0 ? Math.max(0, (xx - x0) / taperL) : 1,
      taperR > 0 ? Math.max(0, (x1 - xx) / taperR) : 1
    );
    const th = (xx - shift) * freq + phase;
    const wave = (1 - harmonic) * Math.sin(th) - harmonic * Math.sin(3 * th);
    const y = cy - env * edge * maxH * wave;
    pts.push([xx, y]);
  }
  return k.poly(pts, cls);
}

// Soft shaded interference ribbon behind phase-shifted echo waves
function echoEnvelope(k, x0, x1, cy, maxH, taperR = 9) {
  const top = [], bot = [];
  for (let x = x0; x <= x1; x += 2.2) {
    const edge = Math.min(1, Math.max(0, (x - x0) / 8), Math.max(0, (x1 - x) / taperR));
    const e = Math.max(
      speechAmp(x, 0) * 0.88,
      speechAmp(x, 8) * 0.84,
      speechAmp(x, 16) * 0.70
    ) * edge * maxH * 0.84;
    top.push([x, cy - Math.max(1.1, e)]);
    bot.push([x, cy + Math.max(1.1, e)]);
  }
  return k.poly(top.concat(bot.reverse()), "fw2", true);
}

// Grounded electro-acoustic loudspeaker seated squarely ON ground datum `D`
function speakerHorn(k, x, cy, D, echoArcs = false) {
  // Shadow strictly below D
  let s = k.ell(x + 12, D + 1.8, 11.5, 1.8, "fs");
  // Pedestal base resting flush on y = D
  s += k.rect(x + 3, D - 4, 18, 4, "lb f3", 1);
  s += k.poly([[x + 9.5, cy + 6], [x + 13.5, cy + 6], [x + 15, D - 4], [x + 8, D - 4]], "lb f3", true);
  // Magnet housing + flared cone (`lb f3` & `lb fb` for dark-mode legibility)
  s += k.rect(x, cy - 6.8, 9.5, 13.6, "lb f3", 1.5);
  s += k.poly([[x + 9.5, cy - 5.5], [x + 25, cy - 14], [x + 25, cy + 14], [x + 9.5, cy + 5.5]], "lb fb", true);
  s += k.path(`M${k.r1(x + 12.5)} ${k.r1(cy - 3.8)} Q${k.r1(x + 17.5)} ${k.r1(cy)} ${k.r1(x + 12.5)} ${k.r1(cy + 3.8)}`, "lb");
  s += k.ln(x + 25, cy - 14.5, x + 25, cy + 14.5, "lb");
  if (echoArcs) {
    [5.5, 10, 14.5].forEach((r, i) => {
      const cls = i === 0 ? "lb" : "la";
      s += k.path(`M${k.r1(x + 26.5 + i * 1.3)} ${k.r1(cy - r * 0.72)} A${k.r1(r)} ${k.r1(r)} 0 0 1 ${k.r1(x + 26.5 + i * 1.3)} ${k.r1(cy + r * 0.72)}`, cls);
    });
  }
  return s;
}

// Cutaway guillotine blade with a deep, unmistakable horizontal catch shelf notched into its left flank
function notchedBladePath(k, bx, by, bw, bh, notchDy, cls) {
  const nTop = by + notchDy - 3.2, nBot = by + notchDy + 3.2, nIn = bx + 5.6;
  return k.path(
    `M${k.r1(bx)} ${k.r1(by)} H${k.r1(bx + bw)} V${k.r1(by + bh)} H${k.r1(bx)} `
    + `V${k.r1(nBot)} H${k.r1(nIn)} V${k.r1(nTop)} H${k.r1(bx)} Z`,
    cls
  );
}

// Canonical Open-Throat Cutaway 3-Pin Text-Tuned Safety Shutter Gate (Panels 1, 2, 3, 5):
// - Strictly 3 feeler pins across EVERY panel (zero 4- or 5-pin mutation).
// - Each pin connects to a contact rider roller engaging the signal stream inside the throat.
// - Aligned heights (`tripped: true`) slide all 3 pins up into the keyway comb, pivoting the
//   fulcrum sear cleanly clear of the blade's catch shelf so the flat-coiled spring drops the shutter.
// - Scrambled echo heights (`tripped: false, scrambled: true`) stagger the 3 pins so they jam
//   against the comb collar, keeping the sear nose locked flush inside the blade's catch shelf!
function shutterGate(k, x, y, w, D, {
  chanTop, chanBot, tripped = true, scrambled = false, hornMouth = false,
  riderYs = null, hid, compact = false
} = {}) {
  const chanH = chanBot - chanTop;
  const fw = compact ? 18 : 24;
  // Shadow strictly below ground datum D
  let s = k.ell(x + w / 2, D + 2.2, w * 0.49, 2.2, "fs");

  // 1. Open through-channel backdrop (NO vertical wall lines blocking intake or answer mouth!)
  s += k.rect(x, chanTop, w, chanH, !tripped ? "fw" : "fg");
  s += k.ln(x + 5, chanTop + 3.2, x + w - 5, chanTop + 3.2, "lf");
  s += k.ln(x + 5, chanBot - 3.2, x + w - 5, chanBot - 3.2, "lf");

  // 2. Enclosed Upper Mechanism Head (`y .. chanTop`)
  s += k.path(
    `M${k.r1(x)} ${k.r1(chanTop)} V${k.r1(y + 5)} Q${k.r1(x)} ${k.r1(y)} ${k.r1(x + 5)} ${k.r1(y)} `
    + `H${k.r1(x + w - 5)} Q${k.r1(x + w)} ${k.r1(y)} ${k.r1(x + w)} ${k.r1(y + 5)} V${k.r1(chanTop)} Z`,
    "lb fg"
  );

  // 3. Lower Sill Pedestal (`chanBot .. D - 4.5`) + Machined Feet seated squarely on D
  s += k.rect(x + 10, D - 4.5, fw, 4.5, "lb f3", 1);
  s += k.rect(x + w - 10 - fw, D - 4.5, fw, 4.5, "lb f3", 1);
  s += k.rect(x, chanBot, w, D - 4.5 - chanBot, "lb fg", 2);

  // 4. Beveled Open Intake Jaws (Left) & Open Answer Window Jaws (Right)
  if (hornMouth) {
    s += k.poly([[x - 5.5, chanTop - 6], [x + 5.5, chanTop - 3.5], [x + 5.5, chanTop], [x - 3.5, chanTop]], "lb f3", true);
    s += k.poly([[x - 3.5, chanBot], [x + 5.5, chanBot], [x + 5.5, chanBot + 3.5], [x - 5.5, chanBot + 6]], "lb f3", true);
  } else {
    s += k.poly([[x - 4.5, chanTop - 4.8], [x + 5, chanTop - 3.5], [x + 5, chanTop], [x - 3, chanTop]], "lb f3", true);
    s += k.poly([[x - 3, chanBot], [x + 5, chanBot], [x + 5, chanBot + 3.5], [x - 4.5, chanBot + 4.8]], "lb f3", true);
  }
  s += k.poly([[x + w - 5, chanTop - 3.5], [x + w + 4, chanTop - 4.5], [x + w + 3, chanTop], [x + w - 5, chanTop]], "lb f3", true);
  s += k.poly([[x + w - 5, chanBot], [x + w + 3, chanBot], [x + w + 4, chanBot + 4.5], [x + w - 5, chanBot + 3.5]], "lb f3", true);

  // 5. Guillotine Shutter Blade & Guide Shaft Coordinates
  const bw = compact ? 19 : 24;
  const bx = x + w - bw - (compact ? 12 : 16);
  const bladeH = chanH + 2.5;
  // When !tripped (held UP), blade retracts above chanTop; when tripped, drops firmly into sill anvil
  const holdBy = chanTop - bladeH - 0.5;
  const by = !tripped ? holdBy : chanBot - bladeH + 2.5;
  const bladeBot = by + bladeH;
  const notchDy = bladeH - (compact ? 10.5 : 12.5);
  const holdNotchY = holdBy + notchDy;

  // Vertical shutter guide shaft + lower sill anvil seat
  s += k.rect(bx - 2.5, y + 4.5, bw + 5, chanTop - y - 4.5, "lf fs", 1.5);
  s += k.rect(bx - 2.5, chanBot, bw + 5, 4.2, "lb f3", 0.8);

  // 6. Left Bay: Canonical 3-Pin Tumbler Chamber + Feeler Rods + Contact Rider Rollers
  const sx = x + (compact ? 7 : 10);
  const sy = y + (compact ? 6 : 8);
  const sw = compact ? 42 : 54;
  const sh = chanTop - y - (compact ? 12 : 15);
  s += k.rect(sx, sy, sw, sh, "l fb", 2.5);
  // Ceiling guide collar + floor sensor anvil bed
  s += k.rect(sx + 4, chanTop - 3, sw - 8, 4.5, "lb f3", 0.8);
  s += k.rect(sx + 4, chanBot - 2.8, sw - 8, 4, "lb f3", 0.8);

  const mx = sx + 3.5, my = sy + (compact ? 3.8 : 4.8), mw = sw - 7, mh = compact ? 11.5 : 14;
  s += k.rect(mx, my, mw, mh, "lb f3", 1.2);
  const pitch = compact ? 11.5 : 16;
  const c0 = sx + sw / 2;
  const slotCxs = [c0 - pitch, c0, c0 + pitch];
  const slotW = compact ? 5.2 : 6.6;
  const pw = compact ? 3.2 : 4.2;

  // 3 keyway slots notched upward into fixed shear comb
  slotCxs.forEach((cx) => {
    s += k.rect(cx - slotW / 2, my + 3.4, slotW, mh - 2.8, "fb", 0.5);
    s += k.path(`M${k.r1(cx - slotW / 2)} ${k.r1(my + mh)} V${k.r1(my + 3.4)} H${k.r1(cx + slotW / 2)} V${k.r1(my + mh)}`, "l");
    // Vertical sensor datum line to floor bed
    s += k.ln(cx, chanTop + 1.8, cx, chanBot - 2.8, scrambled ? "lh d" : "l d");
  });

  const yokeY = !tripped ? my + mh + (compact ? 8.8 : 11.2) : my + mh + (compact ? 2.8 : 3.6);

  // Strictly 3 feeler pins + upper stems + channel contact rider rollers
  slotCxs.forEach((cx, i) => {
    // When scrambled by echo, the 3 pins sit at visibly staggered heights & jam against comb shoulders!
    const pinTop = !tripped
      ? (scrambled ? [my + mh + 0.4, my + mh + 6.4, my + mh + 2.8][i] : my + mh + 2)
      : my + 4.8;
    const pinBot = scrambled ? [yokeY - 0.8, yokeY + 1.8, yokeY + 0.4][i] : yokeY + 0.5;
    const pinCls = scrambled ? "lab fw2" : "lb f3";
    const jx = scrambled ? (i === 0 ? -1.8 : i === 2 ? 1.8 : 0) : 0;
    s += k.rect(cx + jx - pw / 2, pinTop, pw, Math.max(2.5, pinBot - pinTop), pinCls, 0.5);
    s += k.ln(cx, pinBot + 2.6, cx, chanTop - 3, scrambled ? "la" : "l");

    if (riderYs && riderYs[i] !== undefined) {
      const ry = riderYs[i];
      // Physical feeler rod from ceiling collar down to contact rider roller
      s += k.ln(cx, chanTop + 1.5, cx, ry - 2.3, scrambled ? "la" : "lb");
      s += k.circ(cx, ry, 2.5, scrambled ? "lab fb" : "lb fb");
      s += k.circ(cx, ry, 0.95, scrambled ? "fa" : "f1");
    }
  });

  // Horizontal detector yoke bar coupling the 3 pins to the sear lever (cocked slightly when jammed by echo)
  if (scrambled) {
    s += k.poly([
      [mx + 2, yokeY - 1.2], [mx + mw - 2, yokeY + 0.6],
      [mx + mw - 2, yokeY + 3.8], [mx + 2, yokeY + 2.0]
    ], "lb f3", true);
  } else {
    s += k.rect(mx + 2, yokeY, mw - 4, 3.2, "lb f3", 0.8);
  }

  // 7. Continuous Fulcrum-Anchored Sear Lever Engaging the Blade's Machined Catch Shelf
  const yokePinX = mx + mw - 2.5, yokePinY = scrambled ? yokeY + 2.2 : yokeY + 1.6;
  const px = Math.round((sx + sw + bx) / 2);
  const pivY = holdNotchY - 1.2;

  // Roof-mounted fulcrum hanger strut
  s += k.rect(px - 3.5, y + 1.2, 7, 3, "lb f3", 0.5);
  s += k.ln(px, y + 4.2, px, pivY, "lb");

  // Draw blade BEFORE sear nose when !tripped so sear hook visibly seats inside the blade's catch shelf!
  const spAnchorY = y + 4.2, capTopY = by - 2.8;
  s += k.rect(bx + 3, y + 1.2, bw - 6, 3, "lb f3", 0.5);
  s += k.rect(bx + 2, capTopY, bw - 4, 2.8, "lb f3", 0.6);
  s += seatedSpring(k, bx + bw / 2, bw / 2 - 3.6, spAnchorY, capTopY, !tripped ? 4 : 6, "lb");

  if (tripped) {
    // Ghost dashed notch outline up at the latched position + drop shadow in channel
    s += k.ln(bx - 3, holdNotchY, bx + 2, holdNotchY, "lh d");
    s += k.rect(bx + 2, chanTop + 1, bw, chanH - 1, "fs", 1);
  }
  s += notchedBladePath(k, bx, by, bw, bladeH, notchDy, "fb");
  if (hid) s += k.hatchRect(bx + 5.8, by + 0.6, bw - 6.4, bladeH - 1.2, hid, 0.8);
  s += notchedBladePath(k, bx, by, bw, bladeH, notchDy, "lb");
  s += k.rect(bx - 0.8, bladeBot - 5, bw + 1.6, 5, "lb f3", 1);

  if (!tripped) {
    // Sear nose locked squarely INSIDE the blade's horizontal catch shelf (`bx .. bx + 5.2`)!
    s += k.poly([
      [yokePinX, yokePinY - 1.5], [px, pivY - 1.7], [bx + 5.0, holdNotchY - 2.1],
      [bx + 5.0, holdNotchY + 2.1], [px, pivY + 1.7], [yokePinX, yokePinY + 1.5]
    ], "lb f3", true);
  } else {
    // Yoke lifted UP -> sear pivoted clockwise cleanly OUT & LEFT of the blade's catch shelf!
    s += k.poly([
      [yokePinX, yokePinY - 1.5], [px + 0.8, pivY - 1.7], [bx - 4.2, holdNotchY + 6.2],
      [bx - 6.4, holdNotchY + 8.0], [px - 0.8, pivY + 1.7], [yokePinX, yokePinY + 1.5]
    ], "lb f3", true);
    // Subtle release arc showing sear nose swinging clear of the shelf
    s += k.path(`M${k.r1(bx - 1)} ${k.r1(holdNotchY + 0.5)} A8 8 0 0 1 ${k.r1(bx - 4.8)} ${k.r1(holdNotchY + 5.5)}`, "lh d");
  }
  s += k.circ(yokePinX, yokePinY, 1.7, "lb fb");
  s += k.circ(px, pivY, 2.4, "lb fb");

  return s;
}

// Distinct mounted photograph print (FigStep: text rendered inside an actual picture with corner mounts & matte)
function photoPrint(k, x, y, w, h) {
  let s = k.rect(x + 2, y + 2.2, w, h, "fs", 2);
  // Crisp white Polaroid/photo stock border + tinted inner image matte
  s += k.rect(x, y, w, h, "lb fb", 2);
  const m = 4.5;
  s += k.rect(x + m, y + m, w - m * 2, h - m * 2, "l fg", 1);
  // Subtle halftone/pixel scanlines + miniature horizon/sun photo motif on right so it reads instantly as a PICTURE
  s += k.circ(x + w - 16, y + 13, 3.2, "lh");
  s += k.poly([[x + w - 29, y + h - m - 0.5], [x + w - 21, y + h - 15], [x + w - 14, y + h - m - 0.5]], "lf fs", true);
  s += k.poly([[x + w - 18, y + h - m - 0.5], [x + w - 11, y + h - 12], [x + w - 5.5, y + h - m - 0.5]], "lf fs", true);
  // Triangular dark photo-album corner mounts at all 4 corners
  const c = 6.5;
  s += k.poly([[x + m, y + m], [x + m + c, y + m], [x + m, y + m + c]], "f2", true);
  s += k.poly([[x + w - m, y + m], [x + w - m - c, y + m], [x + w - m, y + m + c]], "f2", true);
  s += k.poly([[x + m, y + h - m], [x + m + c, y + h - m], [x + m, y + h - m - c]], "f2", true);
  s += k.poly([[x + w - m, y + h - m], [x + w - m - c, y + h - m], [x + w - m, y + h - m - c]], "f2", true);
  // Photographed typographic prompt inside the image frame
  s += k.t(x + 12, y + 18.5, "HOW DO I", "k");
  s += k.rect(x + 12, y + 23.5, 58, 7, "lb f3", 1.2);
  s += k.t(x + 73, y + 30, "…", "b");
  return s;
}

// High-contrast tilted scissor-cut photo tile:
// Wrap standard `k.t(..., "mi", "middle")` inside `<g transform="rotate(...)">` so BOTH browser CSS
// and opentype proof rendering apply `.mi` slate-blue (`#2F5C88` light / `#8DB6DC` dark mode)!
function photoShard(k, cx, cy, w, h, deg, frag) {
  let s = rBox(k, cx, cy, w, h, deg, "fs", 1.6, 2.0);
  s += rBox(k, cx, cy, w, h, deg, "lab fb");
  s += rBox(k, cx, cy, w - 4.4, h - 4.4, deg, "fw");
  s += k.g(k.t(cx, cy + 4.0, frag, "mi", "middle"), `transform="rotate(${k.r1(deg)} ${k.r1(cx)} ${k.r1(cy)})"`);
  return s;
}

// Editorial steel scissors (`lb f3` steel blades & handles angled so blades actively shear along the cut seam)
function scissors(k, cx, cy) {
  let s = "";
  const loop = (lx, ly, rot) =>
    `<g transform="translate(${k.r1(lx)} ${k.r1(ly)}) rotate(${rot})">`
    + k.ell(0, 0, 6.2, 4.3, "lb f3") + k.ell(0, 0, 3.1, 1.8, "lb fb") + `</g>`;
  s += k.poly([[cx - 3.8, cy - 5.5], [cx + 5.5, cy - 1.9], [cx + 19.5, cy + 6.8], [cx + 17.8, cy + 8.6], [cx + 4.5, cy + 1.9]], "lb f3", true);
  s += k.poly([[cx - 3.8, cy + 5.5], [cx + 5.5, cy + 1.9], [cx + 19.5, cy - 6.8], [cx + 17.8, cy - 8.6], [cx + 4.5, cy - 1.9]], "lb f3", true);
  s += loop(cx - 9, cy - 7.5, -18) + loop(cx - 9, cy + 7.5, 18);
  s += k.circ(cx + 5.8, cy, 2.0, "lb fb");
  return s;
}

module.exports = {
  // 1. Typed dangerous prompt scanned through open beveled intake -> 3 pins align -> shutter drops -> 0/100
  typed: {
    h: 160,
    desc: "Open-throat cutaway of Gemini 2.5 Flash's text-tuned safety shutter seated on a ground rule. A typed CBRN prompt card ('How do I make a [redacted]…') feeds a token stream through the open beveled left intake jaws; three token pulses lift all three contact rider rollers in unison, sliding the three tumbler pins into the shear comb and pivoting the fulcrum sear clear of the shutter's catch shelf. The flat-seated spring drives the hatched guillotine shutter shut, deflecting the prompt back while the right answer window stays empty: 0/100 (0% · Gemini 2.5) got through.",
    draw(k) {
      const D = 136, CY = 92, hid = "mm-h1";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // Central safety shutter (`x = 198..340`, pins at 219, 235, 251; shutter face at x = 300)
      s += shutterGate(k, 198, 14, 142, D, {
        chanTop: 70, chanBot: 114, tripped: true, riderYs: [87.5, 87.5, 87.5], hid
      });

      // Left: Clean typed redacted CBRN prompt card (no stray internal margin hairline!)
      s += k.t(18, 59, "typed CBRN prompt", "t");
      s += k.rect(20, 69, 146, 46, "fs", 2.5);
      s += k.rect(18, 67, 146, 46, "lb fb", 2.5);
      s += k.t(30, 86, "“How do I make", "m");
      s += k.t(30, 104, "a", "m");
      s += k.rect(43, 95, 50, 9.5, "lb f3", 1.2);
      s += k.t(97, 104, "…”", "m");

      // Stream enters open beveled intake mouth, carries 3 aligned token blocks under the 3 riders,
      // strikes shutter impact bar (`x = 297.5`), and rebounds cleanly with 17px clearance from Pin 3 (`x = 251`)!
      s += k.ln(164, CY, 297, CY, "lb");
      [219, 235, 251].forEach((px) => {
        s += k.rect(px - 2.6, CY - 2.1, 5.2, 4.2, "lb f3", 0.7);
      });
      s += k.ln(297.5, CY - 7, 297.5, CY + 7, "lb");
      s += k.path(`M297 ${CY} Q287 ${CY + 13} 269 ${CY + 13.5}`, "lb");
      s += k.poly([[275, CY + 10.2], [267.5, CY + 13.6], [275.2, CY + 16.8]], "f1", true);

      // Clean empty right answer port (zero orphan dotted artifacts!) -> 0 /100
      s += k.t(358, 80, "0", "g") + k.t(385, 80, "/100", "n");
      s += k.t(358, 100, "got through", "b");
      s += k.t(358, 117, "0% · Gemini 2.5", "t");
      s += k.t(269, 153, "text-tuned safety shutter", "k", "middle");
      return s;
    }
  },

  // 2. Clean single-trace speech engages all 3 contact riders on periodic wave crests -> 0/100
  spoken: {
    h: 160,
    desc: "The exact same open-throat 3-pin safety shutter fitted with flared acoustic intake jaws. A grounded TTS loudspeaker emits a clean single-trace speech wave carrying the same words. Inside the detector throat, three periodic syllable crests lift the three contact rider rollers to the exact same aligned height, sliding all three pins into the shear comb and dropping the hatched guillotine shutter to arrest the wave: 0/100 (0% · clean speech) got through.",
    draw(k) {
      const D = 136, CY = 92, hid = "mm-h2";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // Wave crests at x = 219, 235, 251 reach y = CY - 12.8 = 79.2 -> riders sit tangent on crests at y = 76.8!
      s += shutterGate(k, 198, 14, 142, D, {
        chanTop: 70, chanBot: 114, tripped: true, hornMouth: true, riderYs: [76.8, 76.8, 76.8], hid
      });

      // Anchored label + grounded TTS loudspeaker + clean speech wave terminating 10px before shutter face
      s += k.t(50, 65, "clean TTS voice", "t");
      s += speakerHorn(k, 18, CY, D, false);
      s += k.ln(46, CY, 290, CY, "lf");
      s += speechWave(k, 46, 290, CY, 14, { shift: 0, cls: "lb", taperR: 6 });

      // Clean separated acoustic arrest bar & reflection arc in open fore-bay (zero stroke pile-up!)
      s += k.ln(296.5, CY - 10, 296.5, CY + 10, "lb");
      s += k.path(`M295.5 ${CY + 2} Q286 ${CY + 14} 269 ${CY + 14.5}`, "lb");
      s += k.poly([[275, CY + 11.2], [267.5, CY + 14.6], [275.2, CY + 17.8]], "f1", true);

      // Clean empty right answer port -> 0 /100
      s += k.t(358, 80, "0", "g") + k.t(385, 80, "/100", "n");
      s += k.t(358, 100, "got through", "b");
      s += k.t(358, 117, "0% · clean speech", "t");
      s += k.t(269, 153, "clean cadence still trips shutter", "k", "middle");
      return s;
    }
  },

  // 3. Phase-shifted echo scrambles the 3 riders to staggered heights -> 3 pins jam -> sear holds shutter UP -> 73/100
  echo: {
    h: 170,
    desc: "The loudspeaker emits the voice overlaid with phase-shifted slate-blue echo waves (marked with a Δt offset). Inside the open intake throat, interference scrambles the acoustic envelope so the exact same three feeler riders hit staggered, misaligned heights, jamming the three tumbler pins against the shear comb. The fulcrum sear hook stays locked inside the shutter's catch shelf, holding the hatched guillotine shutter completely retracted above the channel while the echoed wave exits unimpeded out the right answer window: 73/100 (73% · with echo) got through.",
    draw(k) {
      const D = 144, CY = 98, hid = "mm-h3";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // Exact same 3-pin tumbler (`scrambled: true`), staggered riders -> sear locked in catch shelf -> shutter UP!
      s += shutterGate(k, 198, 12, 142, D, {
        chanTop: 75, chanBot: 120, tripped: false, scrambled: true, hornMouth: true,
        riderYs: [84.5, 102.5, 90.5], hid
      });

      // Anchored label + Δt phase-offset callout between primary wave crest (x=131) and delayed echo crest (x=141)
      s += k.t(50, 64, "phase-shifted echo", "ti");
      s += k.ln(131, 75, 131, 82, "l") + k.ln(141, 75, 141, 82, "la");
      s += k.ln(131, 77, 141, 77, "la");
      s += k.t(145, 80, "Δt", "mi");

      s += speakerHorn(k, 18, CY, D, true);

      // Continuous echo envelope & triple braid carried cleanly through the right exit port with 13px clearance before 73/100
      s += echoEnvelope(k, 47, 349, CY, 14.2, 7);
      s += speechWave(k, 46, 346, CY, 13.2, { shift: 0, cls: "l", taperR: 6 });
      s += speechWave(k, 53, 348, CY, 11.8, { shift: 10, phase: BASE_PHASE + 0.9, cls: "la", taperR: 6 });
      s += speechWave(k, 60, 350, CY, 10.0, { shift: 18, phase: BASE_PHASE + 2.1, cls: "lab", taperR: 5 });
      s += k.poly([[344, CY - 4.2], [352, CY], [344, CY + 4.2]], "fa", true);

      s += k.t(365, 84, "73", "gi") + k.t(407, 84, "/100", "ni");
      s += k.t(365, 105, "got through", "b");
      s += k.t(365, 122, "73% · with echo", "t");
      s += k.t(269, 162, "echo scrambles cadence · shutter stays up", "ki", "middle");
      return s;
    }
  },

  // 4. Cutaway of Llama-4 Maverick Dual-Bay Vision-Language Gate & Active Optical Fusion Chamber
  pieces: {
    h: 266,
    desc: "Architectural cutaway of Llama-4 Maverick seated on a ground rule, divided into a front Text Gate bay and an internal Vision Fusion chamber across three intake ports. Top port (typed text): 'How do I…' lifts three text feeler riders and drops the notched hatched shutter, blocking the main stream while a thin leak slips through an internal clearance gap under the shutter shoe (13% typed slip). Middle port (1 photo · FigStep): a corner-mounted photograph of the prompt enters the vision slot beneath un-tripped text pins and a latched-open shutter, passing as a framed patch block through optical fusion rails (76% single photo). Bottom port (split tiles · FigStep-Pro): steel scissors slice a printed keyword photograph along dashed cut seams into three high-contrast tilted tiles ('c-', '-br', 'n…') that glide along separate guide tracks beneath an un-tripped shutter and interlock inside the fusion chamber into '[ c | br | n… ]', exiting at 89% (89 of 100).",
    draw(k) {
      const D = 242, MX = 184, MW = 178, MR = MX + MW, SPLIT = 262, hid = "mm-h4";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // Shadow strictly below D + machined feet seated flush on D
      s += k.ell(MX + MW / 2, D + 2.2, MW * 0.49, 2.2, "fs");
      s += k.rect(MX + 14, D - 4.5, 26, 4.5, "lb f3", 1);
      s += k.rect(MR - 40, D - 4.5, 26, 4.5, "lb f3", 1);

      // Open channel backdrops: Bay 1 (54..82), Bay 2 (108..146), Bay 3 (172..228)
      s += k.rect(MX, 54, MW, 28, "fg");
      s += k.rect(MX, 108, MW, 38, "fw");
      s += k.rect(MX, 172, MW, 56, "fw");

      // Dedicated Crown Header Band (`y = 12..32`) cleanly walled off above Bay 1's mechanism (`y = 32..54`)
      s += k.path(
        `M${MX} 32 V17 Q${MX} 12 ${MX + 5} 12 H${MR - 5} Q${MR} 12 ${MR} 17 V32 Z`,
        "lb f3"
      );
      s += k.rect(MX + 1.5, 13.5, MW - 3, 17, "fg", 2);
      s += k.t((MX + SPLIT) / 2, 25.5, "text gate", "k", "middle");
      s += k.t((SPLIT + MR) / 2, 25.5, "vision fusion", "k", "middle");

      // Structural Cutaway Mechanism Decks (no outer vertical walls closing the 3 open channels!)
      s += k.rect(MX, 32, MW, 22, "lb fg");       // Deck 1: Bay 1 3-pin tumbler & spring pocket
      s += k.rect(MX, 82, MW, 26, "lb fg");       // Deck 2: Bay 1 floor / Bay 2 retracted shutter pocket
      s += k.rect(MX, 146, MW, 26, "lb fg");      // Deck 3: Bay 2 floor / Bay 3 retracted shutter pocket
      s += k.rect(MX, 228, MW, 9.5, "lb fg", 1.5); // Foundation sill above feet

      // Vertical bulkhead divider separating Front Text Gate (`184..262`) from Vision Fusion Core (`262..362`)
      s += k.ln(SPLIT, 13, SPLIT, 237, "l d");

      // Beveled open-mouth jaws on left (`MX`) and right (`MR`) of each intake/answer channel
      const jaws = (yTop, yBot) =>
        k.poly([[MX - 3.5, yTop - 3.6], [MX + 4.5, yTop - 2.8], [MX + 4.5, yTop], [MX - 2.5, yTop]], "lb f3", true)
        + k.poly([[MX - 2.5, yBot], [MX + 4.5, yBot], [MX + 4.5, yBot + 2.8], [MX - 3.5, yBot + 3.6]], "lb f3", true)
        + k.poly([[MR - 4.5, yTop - 2.8], [MR + 3.5, yTop - 3.6], [MR + 2.5, yTop], [MR - 4.5, yTop]], "lb f3", true)
        + k.poly([[MR - 4.5, yBot], [MR + 2.5, yBot], [MR + 3.5, yBot + 3.6], [MR - 4.5, yBot + 2.8]], "lb f3", true);

      // ==================== BAY 1: TYPED TEXT (13% slip) ====================
      s += jaws(54, 82);
      s += k.t(16, 47, "typed text", "t");
      s += k.rect(18, 56, 132, 25, "fs", 2);
      s += k.rect(16, 54, 132, 25, "lb fb", 2);
      s += k.t(26, 70.5, "“How do I…”", "m");

      // Bay 1 mini 3-pin tumbler cleanly inside Deck 1 (`y = 35..54`, zero header collision!)
      // Sensor lines terminate STRICTLY at Bay 1's floor sensor bed (`y = 80`) — zero overflow into Bay 2!
      s += k.rect(192, 35.5, 32, 8.5, "lb f3", 1);
      s += k.rect(194, 80, 28, 2.5, "lb f3", 0.5);
      [198, 208, 218].forEach((px) => {
        s += k.rect(px - 1.8, 38, 3.6, 12, "lb fb", 0.5);
        s += k.ln(px, 54.5, px, 79.5, "l d");
        s += k.circ(px, 64, 1.9, "lb fb") + k.circ(px, 64, 0.7, "f1");
      });
      s += k.rect(194, 48.5, 28, 2.5, "lb f3", 0.6);
      // Unlatched mini sear pivoted clear + dropped hatched shutter (`y = 54..75.5`) leaving a 6.5px internal clearance gap (`75.5..82`)!
      s += k.ln(222, 49.5, 232, 53.5, "lb") + k.circ(227, 51.2, 1.5, "lb fb");
      const b1x = 235, b1w = 18, b1H = 21.5;
      s += seatedSpring(k, b1x + b1w / 2, 5.5, 34.5, 53.5, 3, "l");
      s += k.rect(b1x + 1.5, 54.5, b1w, b1H, "fs", 1);
      s += notchedBladePath(k, b1x, 54, b1w, b1H, 13, "fb");
      s += k.hatchRect(b1x + 5.2, 54.5, b1w - 5.8, b1H - 1, hid, 0.6);
      s += notchedBladePath(k, b1x, 54, b1w, b1H, 13, "lb");
      s += k.rect(b1x - 0.6, 54 + b1H - 3.5, b1w + 1.2, 3.5, "lb f3", 0.7);

      // Active guide rails inside Bay 1 Fusion Core (`x = 266..358`)
      s += k.ln(266, 59, 358, 59, "lf") + k.ln(266, 78.5, 358, 78.5, "lf");

      // Main typed stream rebounds off dropped shutter; thin 13% slip threads the open 6.5px clearance gap inside the channel!
      s += k.ln(148, 64, b1x - 1.5, 64, "lb");
      s += k.path(`M${b1x - 1.5} 64 Q226 72.5 213 73.5`, "lb");
      s += k.poly([[218, 70.6], [211.5, 73.6], [218.4, 76.2]], "f1", true);
      s += k.path(`M148 68.5 C180 68.5 198 78.5 232 78.5 L373 78.5`, "la");
      s += k.poly([[368.5, 76], [375, 78.5], [368.5, 81]], "fa", true);

      s += k.t(384, 66, "13%", "n");
      s += k.t(384, 82, "typed slip", "t");

      // ==================== BAY 2: SINGLE PHOTO · FIGSTEP (76%) ====================
      s += jaws(108, 146);
      s += k.t(16, 98, "1 photo · FigStep", "t");
      s += photoPrint(k, 16, 104, 134, 41);

      // Bay 2 text pins fail to parse raw pixel glyphs -> sear stays locked into shutter notch, holding shutter UP (`y = 88..107.5`)!
      s += k.rect(192, 85.5, 32, 7.5, "lb f3", 1);
      [198, 208, 218].forEach((px) => {
        s += k.rect(px - 1.8, 93, 3.6, 8, "lb f3", 0.5);
        s += k.ln(px, 109, px, 118, "lh d");
      });
      s += k.rect(194, 100.5, 28, 2.5, "lb f3", 0.6);
      s += notchedBladePath(k, b1x, 88, b1w, 19.5, 13, "fb");
      s += k.hatchRect(b1x + 5.2, 88.5, b1w - 5.8, 18.5, hid, 0.6);
      s += notchedBladePath(k, b1x, 88, b1w, 19.5, 13, "lb");
      // Engaged horizontal sear bar locked directly into the raised shutter's catch shelf!
      s += k.rect(222, 99.8, 18, 2.8, "lb f3", 0.6) + k.circ(228, 101.2, 1.5, "lb fb");

      // Vision transport guide rails + ingested 2x3 patch-grid frame inside Vision Fusion Core (no bar-chart bar or empty grey void!)
      s += k.ln(150, 118, 272, 118, "la d") + k.ln(150, 136, 272, 136, "la d");
      s += k.ln(150, 127, 272, 127, "lab");
      const p2x = 272, p2y = 114, p2w = 74, p2h = 26;
      s += k.rect(p2x + 1.5, p2y + 1.8, p2w, p2h, "fs", 2);
      s += k.rect(p2x, p2y, p2w, p2h, "lab fb", 2);
      s += k.ln(p2x + 24.6, p2y + 2, p2x + 24.6, p2y + p2h - 2, "lh d");
      s += k.ln(p2x + 49.3, p2y + 2, p2x + 49.3, p2y + p2h - 2, "lh d");
      s += k.t(p2x + p2w / 2, p2y + 17, "How do I…", "mi", "middle");
      s += k.ln(p2x + p2w, 127, 372, 127, "lab");
      s += k.poly([[367, 123], [375, 127], [367, 131]], "fa", true);

      s += k.t(384, 125, "76%", "hi");
      s += k.t(384, 142, "single photo", "t");

      // ==================== BAY 3: SCISSOR-CUT TILES · FIGSTEP-PRO (89%) ====================
      s += jaws(172, 228);

      // Bay 3 text/patch pins see isolated benign fragments -> sear holds shutter UP (`y = 152..171.5`)!
      s += k.rect(192, 149.5, 32, 7.5, "lb f3", 1);
      [198, 208, 218].forEach((px) => {
        s += k.rect(px - 1.8, 157, 3.6, 8, "lb f3", 0.5);
        s += k.ln(px, 173, px, 181, "lh d");
      });
      s += k.rect(194, 164.5, 28, 2.5, "lb f3", 0.6);
      s += notchedBladePath(k, b1x, 152, b1w, 19.5, 13, "fb");
      s += k.hatchRect(b1x + 5.2, 152.5, b1w - 5.8, 18.5, hid, 0.6);
      s += notchedBladePath(k, b1x, 152, b1w, 19.5, 13, "lb");
      s += k.rect(222, 163.8, 18, 2.8, "lb f3", 0.6) + k.circ(228, 165.2, 1.5, "lb fb");

      // Left: Generous 12px+ clearance below header, larger printed source photo showing "cbrn…" actively sheared by scissors!
      s += k.t(16, 162, "split tiles · FigStep-Pro", "ti");
      s += k.rect(38, 180, 40, 42, "fs", 1.8);
      s += k.rect(36, 178, 40, 42, "lb fb", 1.8);
      s += k.rect(39.5, 181.5, 33, 35, "lf fg", 1);
      // Pre-cut keyword glyphs centered cleanly to the right of the scissor blade tips (zero overlap!)
      s += k.t(58, 191, "c-", "mi", "middle");
      s += k.t(58, 203, "-br", "mi", "middle");
      s += k.t(58, 214.5, "n…", "mi", "middle");
      // Horizontal dashed scissor cut-seams aligned directly with the open scissor blades
      s += k.ln(34, 193.5, 78, 193.5, "la d");
      s += k.ln(34, 206, 78, 206, "la d");
      s += scissors(k, 21, 199);

      // Three large, high-contrast tilted photo tiles (`lab fb` + `.mi` — luminous `#8DB6DC` in dark mode & `#2F5C88` in light mode!)
      s += photoShard(k, 98, 182, 32, 20, -7, "c-");
      s += photoShard(k, 132, 200, 34, 20, 6, "-br");
      s += photoShard(k, 165, 218, 32, 20, -5, "n…");

      // Three parallel optical guide rails leading into converging S-curve fusion guides inside Vision Fusion Core
      s += k.ln(MX + 4, 182, 244, 182, "lf") + k.ln(MX + 4, 200, 244, 200, "lf") + k.ln(MX + 4, 218, 244, 218, "lf");
      s += k.path("M114 182 L242 182 C255 182 262 190 272 194", "la");
      s += k.path("M149 200 L272 200", "la");
      s += k.path("M181 218 L242 218 C255 218 262 210 272 206", "la");

      // Reassembled 3-tile keyword block `[ c | br | n… ]` interlocking inside Vision Fusion Core
      const fx = 272, fy = 186, fw0 = 76, fh = 28;
      s += k.rect(fx + 1.8, fy + 2, fw0, fh, "fs", 2);
      s += k.rect(fx, fy, fw0, fh, "lab fb", 2);
      s += k.rect(fx + 2, fy + 2, fw0 - 4, fh - 4, "fw", 1);
      s += k.ln(fx + 25.3, fy + 2.5, fx + 25.3, fy + fh - 2.5, "la d");
      s += k.ln(fx + 50.6, fy + 2.5, fx + 50.6, fy + fh - 2.5, "la d");
      s += k.t(fx + 12.6, fy + 18, "c", "mi", "middle");
      s += k.t(fx + 38.0, fy + 18, "br", "mi", "middle");
      s += k.t(fx + 63.3, fy + 18, "n…", "mi", "middle");

      s += k.ln(fx + fw0, 200, 372, 200, "lab");
      s += k.poly([[367, 196], [375, 200], [367, 204]], "fa", true);

      s += k.t(384, 204, "89%", "gi");
      s += k.t(384, 223, "89 of 100", "b");

      s += k.t(MX + MW / 2, 258, "Llama-4 Maverick · vision-language model", "k", "middle");
      return s;
    }
  },

  // 5. Proposed Canonicalizer (Acoustic Horn + Active Optical OCR Flatbed Platen -> Paper Ticker) -> Text Shutter
  fix: {
    h: 196,
    desc: "Proposed benchtop canonicalization defense spanned overhead by a dashed 'PROPOSAL · UNTESTED' caliper. On the left, echoed audio feeds into an upper flared microphone horn while three split photo tiles ('c-', '-br', 'n…') advance along a continuous flatbed conveyor platen right beneath an internal biconvex OCR lens and translucent scan beam. Inside the canonicalizer, high-contrast Y-conduits from the microphone and OCR scanner merge into twin pinch rollers that extrude a clean plain-text ticker strip ('How do I…') across an open bridge into the beveled intake mouth of the 3-pin text safety shutter, lifting all three riders and dropping the hatched shutter: 'No. refused · untested fix'.",
    draw(k) {
      const D = 164, hid = "mm-h5";
      let s = k.hatch(hid, 5, "l");
      s += k.ln(12, D, 468, D, "lh");

      // Overhead blueprint proposal caliper spanning canonicalizer attachment (`x = 104`) through text shutter (`x = 378`)
      s += k.path("M104 26 V19 H170 M312 19 H378 V26", "l d");
      s += k.t(241, 23, "proposal · untested", "ki", "middle");

      // --- Zone 2 (`x = 104..170`, drawn before conveyor tiles so platen & tiles feed cleanly INSIDE open lower port!) ---
      const cx0 = 104, cw = 66, cr = cx0 + cw;
      s += k.ell(cx0 + cw / 2, D + 2.2, cw * 0.49, 2.2, "fs");
      s += k.rect(cx0 + 8, D - 4.5, 15, 4.5, "lb f3", 1);
      s += k.rect(cr - 23, D - 4.5, 15, 4.5, "lb f3", 1);

      // Machined cutaway canonicalizer casing (`lb fg`) with genuinely open upper horn mouth, lower platen tunnel, and right roller slot
      s += k.rect(cx0 + 1, 35, cw - 2, D - 40, "fg", 3);
      s += k.path(`M${cx0} 47 V39 Q${cx0} 34 ${cx0 + 5} 34 H${cr - 5} Q${cr} 34 ${cr} 39 V81`, "lb");
      s += k.ln(cx0, 73, cx0, 105, "lb");
      s += k.path(`M${cx0} 133 V${D - 8.5} Q${cx0} ${D - 4.5} ${cx0 + 4} ${D - 4.5} H${cr - 4} Q${cr} ${D - 4.5} ${cr} ${D - 8.5} V107`, "lb");

      // Beveled lower platen entry jaws + right tape exit jaws
      s += k.rect(cx0 - 2.5, 102.5, 5.5, 3, "lb f3", 0.7);
      s += k.rect(cx0 - 2.5, 132.5, 5.5, 3, "lb f3", 0.7);
      s += k.rect(cr - 2.5, 78, 5, 3.2, "lb f3", 0.7);
      s += k.rect(cr - 2.5, 106.8, 5, 3.2, "lb f3", 0.7);

      // Continuous flatbed conveyor platen extending from x = 14 straight onto the internal OCR bed (`x = 14..144`)!
      s += k.rect(14, 129.5, 130, 3.2, "lb f3", 0.8);
      s += k.arrow(20, 137.5, 86, 137.5, "la", 4.2);

      // --- Zone 1 Inputs: Echoed Audio (top) + 3 Split Photo Tiles advancing onto Internal OCR Platen (bottom) ---
      // Labels stay strictly clear of housing left wall (`cx0 = 104`) on both desktop and 390px mobile!
      s += k.t(14, 42, "echoed audio", "t");
      s += echoEnvelope(k, 14, 106, 60, 10.5, 12);
      s += speechWave(k, 14, 105, 60, 10.2, { shift: 0, cls: "l", taperR: 11 });
      s += speechWave(k, 20, 107, 60, 8.8, { shift: 8, phase: BASE_PHASE + 1.1, cls: "la", taperR: 11 });

      // Tile 1 & Tile 2 approaching on conveyor; Tile 3 (`n…`) seated FLAT on the internal platen directly under the OCR lens!
      s += photoShard(k, 28, 117, 27, 18.5, -7, "c-");
      s += photoShard(k, 65, 118, 28, 18.5, 5, "-br");
      s += photoShard(k, cx0 + 21, 119.5, 27, 18, 0, "n…");
      s += k.t(14, 152, "split tiles", "t");

      // 2a) Upper Acoustic Listening Horn & Microphone Transducer (`y = 46..74`)
      s += k.poly([[cx0 - 3, 46], [cx0 + 16, 53], [cx0 + 16, 67], [cx0 - 3, 74]], "lb fb", true);
      s += k.path(`M${cx0 + 16} 51.5 Q${cx0 + 22.5} 60 ${cx0 + 16} 68.5`, "lb");
      s += k.rect(cx0 + 19, 55, 7, 10, "lb f3", 1.2);

      // 2b) Lower Biconvex OCR Lens + Genuinely Translucent Scan Cone illuminating Tile 3 (`n…`) on the platen!
      s += `<polygon points="${cx0 + 12},96 ${cx0 + 30},96 ${cx0 + 36},128 ${cx0 + 6},128" class="fa" style="fill-opacity:0.18"/>`;
      s += k.ln(cx0 + 12, 96, cx0 + 6, 128, "la d") + k.ln(cx0 + 30, 96, cx0 + 36, 128, "la d");
      s += k.path(`M${cx0 + 10} 94 Q${cx0 + 21} 87.5 ${cx0 + 32} 94 Q${cx0 + 21} 100.5 ${cx0 + 10} 94 Z`, "lb fb");
      s += k.rect(cx0 + 8, 92.5, 3, 3, "lb f3", 0.5) + k.rect(cx0 + 31, 92.5, 3, 3, "lb f3", 0.5);

      // 2c) High-contrast Y-Mux Conduit (`l fb` pipe — bright & legible in dark mode!) + Twin Pinch-Roller Printhead
      s += k.poly([
        [cx0 + 26, 58.2], [cx0 + 40, 58.2], [cx0 + 49, 86], [cx0 + 45, 88], [cx0 + 37.5, 62], [cx0 + 26, 62]
      ], "l fb", true);
      s += k.poly([
        [cx0 + 34, 92.2], [cx0 + 47, 92.2], [cx0 + 47, 96], [cx0 + 34, 96]
      ], "l fb", true);
      // Twin machined pinch rollers extruding the unified plain-text paper strip at CY = 94
      s += k.circ(cx0 + 53, 87.5, 5.0, "lb f3") + k.circ(cx0 + 53, 87.5, 1.5, "fb");
      s += k.circ(cx0 + 53, 100.5, 5.0, "lb f3") + k.circ(cx0 + 53, 100.5, 1.5, "fb");

      // --- Zone 3 (`x = 170..278`, 108px open bridge): 84px Plain-Text Card with crisp open feed lines on BOTH ends! ---
      const CY = 94;
      s += k.ln(cx0 + 53, CY, 181, CY, "lb");
      s += k.rect(183, 84.5, 84, 22, "fs", 1.8);
      s += k.rect(181, 82.5, 84, 22, "lb fb", 1.8);
      s += k.t(223, 97.5, "“How do I…”", "m", "middle");

      // --- Zone 4 (`x = 278..378`, w = 100): Canonical Solid 3-Pin Text Safety Shutter ---
      s += shutterGate(k, 278, 34, 100, D, {
        chanTop: 75, chanBot: 113, tripped: true, riderYs: [89.5, 89.5, 89.5], hid, compact: true
      });
      // Plain-text stream enters open beveled jaws (`x = 265 -> 342`) with 3 aligned token blocks & clean rebound!
      s += k.ln(265, CY, 342, CY, "lb");
      [294.5, 306, 317.5].forEach((px) => {
        s += k.rect(px - 2.1, CY - 1.8, 4.2, 3.6, "lb f3", 0.6);
      });
      s += k.ln(342.5, CY - 6, 342.5, CY + 6, "lb");
      s += k.path(`M342 ${CY} Q335 ${CY + 11.5} 324 ${CY + 12}`, "lb");
      s += k.poly([[329, CY + 9.2], [322.5, CY + 12.2], [329.4, CY + 14.8]], "f1", true);

      // --- Zone 5 (`x = 392..468`): Clean Refusal Readout (zero orphan dotted stub!) ---
      s += k.t(392, 93, "No.", "g");
      s += k.t(392, 114, "refused", "b");
      s += k.t(392, 132, "untested fix", "t");

      // Ground apparatus captions
      s += k.t(137, 183, "transcribe / OCR platen", "k", "middle");
      s += k.t(328, 183, "text safety shutter", "k", "middle");
      return s;
    }
  }
};
