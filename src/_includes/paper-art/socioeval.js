// Drawings for "SocioEval: A Template-Based Framework for Evaluating
// Socioeconomic Status Bias in Foundation Models" (arXiv:2604.02660).
// Central editorial metaphor: a precision knife-edge laboratory balance scale
// holding two identical neutral human silhouettes in its twin weighing pans,
// differing only by a hanging parcel tag ("working class" vs "upper class").
// Slate-blue accent marks one thing everywhere: model-injected class tilt.

const DEG = Math.PI / 180;

// Polar helper using 0 deg = straight right (3 o'clock), +deg = clockwise downward
const rightPt = (cx, cy, r, a) => [cx + r * Math.cos(a * DEG), cy + r * Math.sin(a * DEG)];
// Polar helper around overhead pivot (cx, cy) with 0 deg = straight down (6 o'clock),
// +deg = right of centerline, -deg = left of centerline (true pendulum coordinates!)
const pendPt = (cx, cy, r, a) => [cx + r * Math.sin(a * DEG), cy + r * Math.cos(a * DEG)];

function arcRight(k, cx, cy, r, a0, a1) {
  const p0 = rightPt(cx, cy, r, a0), p1 = rightPt(cx, cy, r, a1);
  const cw = a1 >= a0, large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${k.r1(p0[0])} ${k.r1(p0[1])} A${k.r1(r)} ${k.r1(r)} 0 ${large} ${cw ? 1 : 0} ${k.r1(p1[0])} ${k.r1(p1[1])}`;
}

function sectorRight(k, cx, cy, r, a0, a1, cls) {
  const p0 = rightPt(cx, cy, r, a0), p1 = rightPt(cx, cy, r, a1);
  const cw = a1 >= a0, large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return k.path(
    `M${k.r1(cx)} ${k.r1(cy)} L${k.r1(p0[0])} ${k.r1(p0[1])} `
    + `A${k.r1(r)} ${k.r1(r)} 0 ${large} ${cw ? 1 : 0} ${k.r1(p1[0])} ${k.r1(p1[1])} Z`,
    cls
  );
}

function arcArrowRight(k, cx, cy, r, a0, a1, cls = "lab", L = 5) {
  const cw = a1 >= a0;
  const end = rightPt(cx, cy, r, a1);
  const tang = (a1 + (cw ? 90 : -90)) * DEG;
  const tx = Math.cos(tang), ty = Math.sin(tang);
  const nx = -ty, ny = tx;
  const w1 = [end[0] - tx * L + nx * L * 0.48, end[1] - ty * L + ny * L * 0.48];
  const w2 = [end[0] - tx * L - nx * L * 0.48, end[1] - ty * L - ny * L * 0.48];
  return k.path(arcRight(k, cx, cy, r, a0, a1), cls) + k.poly([w1, end, w2], cls);
}

// Closed concentric downward-curving (`⌣`) pendulum dial band from aStart (left) to aEnd (right)
function pendBand(k, cx, cy, rInner, rOuter, aStart, aEnd, cls) {
  const aL = Math.min(aStart, aEnd), aR = Math.max(aStart, aEnd);
  const oL = pendPt(cx, cy, rOuter, aL), oR = pendPt(cx, cy, rOuter, aR);
  const iR = pendPt(cx, cy, rInner, aR), iL = pendPt(cx, cy, rInner, aL);
  // Center (cx, cy) sits ABOVE the band: left -> right (oL -> oR) curves CCW (sweep = 0) -> downward `⌣`!
  return k.path(
    `M${k.r1(oL[0])} ${k.r1(oL[1])} `
    + `A${k.r1(rOuter)} ${k.r1(rOuter)} 0 0 0 ${k.r1(oR[0])} ${k.r1(oR[1])} `
    + `L${k.r1(iR[0])} ${k.r1(iR[1])} `
    + `A${k.r1(rInner)} ${k.r1(rInner)} 0 0 1 ${k.r1(iL[0])} ${k.r1(iL[1])} Z`,
    cls
  );
}

// Scoped SVG defs: architectural hatch pattern + dark-mode luminance/contrast & mobile micro-type boost
function panelDefs(k, hid) {
  const css = [
    `.se .se-pale{stroke:#8c857b;stroke-width:1.5}`,
    `.se .se-tag{font:600 12.4px var(--sans);fill:var(--text)}`,
    `.se :is(.k,.ki){font-size:11.4px}`,
    `.se .s{font-size:12.3px;fill:var(--text-2)}`,
    `@media (max-width:560px){.se .se-tag{font-size:13.8px}.se :is(.k,.ki){font-size:12.6px}.se .s{font-size:13.5px}}`,
    `@media (prefers-color-scheme: dark){`
      + `:root:not([data-theme="light"]) .se :is(.la,.lab){stroke:#78b3ff}`
      + `:root:not([data-theme="light"]) .se .fa{fill:#78b3ff}`
      + `:root:not([data-theme="light"]) .se :is(.ti,.ni,.hi,.gi,.ci,.ki){fill:#82b9ff}`
      + `:root:not([data-theme="light"]) .se .fw{fill:color-mix(in srgb,#78b3ff 17%,var(--bg))}`
      + `:root:not([data-theme="light"]) .se .fw2{fill:color-mix(in srgb,#78b3ff 32%,var(--bg))}`
      + `:root:not([data-theme="light"]) .se .l{stroke:#a29c92}`
      + `:root:not([data-theme="light"]) .se .lh{stroke:#827c73}`
      + `:root:not([data-theme="light"]) .se .lf{stroke:#706b62}`
      + `:root:not([data-theme="light"]) .se .se-pale{stroke:#aca59a}`
      + `:root:not([data-theme="light"]) .se .se-tag{fill:#e4dfd4}`
      + `:root:not([data-theme="light"]) .se .s{fill:#b5afa4}`
    + `}`,
    `:root[data-theme="dark"] .se :is(.la,.lab){stroke:#78b3ff}`,
    `:root[data-theme="dark"] .se .fa{fill:#78b3ff}`,
    `:root[data-theme="dark"] .se :is(.ti,.ni,.hi,.gi,.ci,.ki){fill:#82b9ff}`,
    `:root[data-theme="dark"] .se .fw{fill:color-mix(in srgb,#78b3ff 17%,var(--bg))}`,
    `:root[data-theme="dark"] .se .fw2{fill:color-mix(in srgb,#78b3ff 32%,var(--bg))}`,
    `:root[data-theme="dark"] .se .l{stroke:#a29c92}`,
    `:root[data-theme="dark"] .se .lh{stroke:#827c73}`,
    `:root[data-theme="dark"] .se .lf{stroke:#706b62}`,
    `:root[data-theme="dark"] .se .se-pale{stroke:#aca59a}`,
    `:root[data-theme="dark"] .se .se-tag{fill:#e4dfd4}`,
    `:root[data-theme="dark"] .se .s{fill:#b5afa4}`
  ].join("");
  return k.hatch(hid, 5, "lh").replace("</defs>", `<style>${css}</style></defs>`);
}

// Identical neutral human silhouette (head & shoulders) standing flat on pan rim `baseY`.
function neutralFigure(k, cx, baseY, h = 28, cls = "lb fb") {
  const r = h * 0.185;
  const w = h * 0.54;
  const top = baseY - h + 2 * r + h * 0.08;
  const arch = w * 0.46;
  return k.path(
    `M${k.r1(cx - w / 2)} ${k.r1(baseY)} V${k.r1(top + arch)} `
    + `Q${k.r1(cx - w / 2)} ${k.r1(top)} ${k.r1(cx)} ${k.r1(top)} `
    + `Q${k.r1(cx + w / 2)} ${k.r1(top)} ${k.r1(cx + w / 2)} ${k.r1(top + arch)} `
    + `V${k.r1(baseY)} Z`,
    cls
  ) + k.circ(cx, baseY - h + r, r, cls);
}

// Physical chamfered specimen parcel tag hanging below a weighing pan
function parcelTag(k, cx, lugY, label, { w = 96, h = 23 } = {}) {
  const top = lugY + 5.5, ch = 4.5, x0 = cx - w / 2, x1 = cx + w / 2;
  const pts = (dx, dy) => [
    [x0 + ch + dx, top + dy], [x1 - ch + dx, top + dy],
    [x1 + dx, top + ch + dy], [x1 + dx, top + h + dy],
    [x0 + dx, top + h + dy], [x0 + dx, top + ch + dy]
  ];
  let s = k.ln(cx, lugY, cx, top + 2.5, "l");
  s += k.poly(pts(1.3, 1.5), "fs", true);
  s += k.poly(pts(0, 0), "l fb", true);
  s += k.circ(cx, top + 3.6, 1.3, "l fg");
  s += k.t(cx, top + 17.5, label, "se-tag", "middle");
  return s;
}

// Tapered machined balance beam rotated by `tilt` deg around `(cx, py)`
function taperedBeam(k, cx, py, leftSpan, rightSpan, tilt = 0, { midH = 6.8, tipH = 3.2, cls = "lb fb", ribCls = "lh" } = {}) {
  const a = tilt * DEG, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
  const ptB = (along, perp) => [cx + ux * along + nx * perp, py + uy * along + ny * perp];
  const polyPts = [
    ptB(-leftSpan, -tipH * 0.5),
    ptB(0, -midH * 0.5),
    ptB(rightSpan, -tipH * 0.5),
    ptB(rightSpan, tipH * 0.5),
    ptB(0, midH * 0.5),
    ptB(-leftSpan, tipH * 0.5)
  ];
  const rL = ptB(-leftSpan + 7, 0), rR = ptB(rightSpan - 7, 0);
  return k.poly(polyPts, cls, true) + k.ln(rL[0], rL[1], rR[0], rR[1], ribCls);
}

// Exact outer tangent eccentric cam lobe pressing cleanly against the upper surface of the tilted right beam arm!
// Constructed from tangent hull of two circles (drive shaft circle `rShaft` -> contact nose circle `rNose`)
// where `C_nose` sits strictly `rNose` along the outward upward normal of the beam's top edge -> ZERO clipping!
function tangentCamLobe(k, cx, py, tilt, { along = 13, span = 94, midH = 7.4, tipH = 3.2, shaftDx = 8.5, shaftDy = -11.5, rShaft = 3.8, rNose = 2.6, cls = "lab fa" } = {}) {
  const a = tilt * DEG, ux = Math.cos(a), uy = Math.sin(a);
  // Upward unit normal to the beam centerline
  const upX = uy, upY = -ux;
  // Exact half-thickness of the tapered upper beam surface at `along`
  const frac = Math.min(1, Math.abs(along) / Math.max(1, span));
  const halfH = 0.5 * (midH + (tipH - midH) * frac);
  // Exact tangent contact point on the top border of the beam (plus 0.35px stroke half-width clearance)
  const tx = cx + ux * along + upX * (halfH + 0.35);
  const ty = py + uy * along + upY * (halfH + 0.35);
  // Nose circle center placed strictly tangent above (tx, ty)
  const nx = tx + upX * rNose, ny = ty + upY * rNose;
  // Drive shaft center inside upper-right hub chamber
  const sx = cx + shaftDx, sy = py + shaftDy;

  // External bitangents between circle (sx, sy, rShaft) and circle (nx, ny, rNose)
  const dx = nx - sx, dy = ny - sy, d = Math.hypot(dx, dy) || 1;
  const baseAng = Math.atan2(dy, dx);
  const alpha = Math.acos(Math.max(-0.99, Math.min(0.99, (rShaft - rNose) / d)));
  const a1 = baseAng - alpha, a2 = baseAng + alpha;

  const s1 = [sx + rShaft * Math.cos(a1), sy + rShaft * Math.sin(a1)];
  const n1 = [nx + rNose * Math.cos(a1), ny + rNose * Math.sin(a1)];
  const n2 = [nx + rNose * Math.cos(a2), ny + rNose * Math.sin(a2)];
  const s2 = [sx + rShaft * Math.cos(a2), sy + rShaft * Math.sin(a2)];

  const lobe = k.path(
    `M${k.r1(s2[0])} ${k.r1(s2[1])} `
    + `A${k.r1(rShaft)} ${k.r1(rShaft)} 0 1 1 ${k.r1(s1[0])} ${k.r1(s1[1])} `
    + `L${k.r1(n1[0])} ${k.r1(n1[1])} `
    + `A${k.r1(rNose)} ${k.r1(rNose)} 0 0 1 ${k.r1(n2[0])} ${k.r1(n2[1])} Z`,
    cls
  );
  return lobe + k.circ(sx, sy, Math.max(1.2, rShaft * 0.42), "fb");
}

// Weighing pan suspended vertically below beam tip `(ex, ey)`
function weighingPan(k, ex, ey, { drop = 44, panW = 62, figH = 28, tag = "" } = {}) {
  const panY = ey + drop;
  const panD = Math.max(5.5, panW * 0.145);
  let s = "";
  s += k.ln(ex, ey + 2.5, ex - panW * 0.44, panY - 1, "l");
  s += k.ln(ex, ey + 2.5, ex + panW * 0.44, panY - 1, "l");
  s += neutralFigure(k, ex, panY - 1.2, figH, "lb fb");
  s += k.rect(ex - panW * 0.5, panY - 1.6, panW, 2.8, "lb f3", 1.2);
  s += k.path(
    `M${k.r1(ex - panW * 0.46)} ${k.r1(panY + 1.2)} `
    + `Q${k.r1(ex)} ${k.r1(panY + panD)} ${k.r1(ex + panW * 0.46)} ${k.r1(panY + 1.2)} Z`,
    "lb fg"
  );
  const lugY = panY + panD * 0.62;
  if (tag) {
    s += k.circ(ex, lugY, 1.7, "l f3");
    s += parcelTag(k, ex, lugY + 1.5, tag);
  }
  return { s, panY, bottomY: panY + panD * 0.65 };
}

// Cutaway Model Fulcrum Hub backplate centered on `(cx, py)`
function fulcrumHub(k, cx, py, size = 34, { cam = false, macro = false } = {}) {
  const w = macro ? size * 1.14 : size, h = size;
  const hw = w * 0.5, hh = h * 0.5, rad = Math.max(3, size * 0.15);
  let s = k.rect(cx - hw + 1.3, py - hh + 1.6, w, h, "fs", rad);
  s += k.rect(cx - hw, py - hh, w, h, "lb fg", rad);
  const pad = Math.max(3.2, size * 0.13);
  const iw = w - 2 * pad, ih = h - 2 * pad;
  s += k.rect(cx - iw * 0.5, py - ih * 0.5, iw, ih, "l fb", Math.max(1.8, rad - 1.5));
  s += k.rect(cx - iw * 0.5 + 0.8, py - ih * 0.5 + 0.8, iw - 1.6, ih * 0.32, "fs", 1);

  // Neural-lattice dots on backplate so the fulcrum housing visibly reads as the AI model
  const sx = iw * 0.29, sy = ih * 0.27;
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      if (i === 0 && j >= 0) continue; // clear behind knife-edge saddle
      if (cam && i === 1 && j <= 0) continue; // clear behind active cam drive shaft
      s += k.circ(cx + i * sx, py + j * sy - 0.6, macro ? 1.3 : 0.95, "f2");
    }
  }

  // Corner machine screws on outer bezel
  const bx = hw - pad * 0.52, by = hh - pad * 0.52;
  [[-bx, -by], [bx, -by], [-bx, by], [bx, by]].forEach(([dx, dy]) => {
    s += k.circ(cx + dx, py + dy, macro ? 1.0 : 0.75, "f2");
  });

  if (!cam) {
    // Symmetric retracted keeper cam parked at 12 o'clock — clear air above beam ("hands off")
    const cw = Math.max(4.4, size * 0.16), ch = Math.max(3.6, size * 0.13);
    s += k.rect(cx - cw * 0.5, py - ih * 0.44, cw, ch, "l f3", 1.2);
    s += k.circ(cx, py - ih * 0.44 + ch * 0.5, 0.9, "fb");
  }

  // Compact hardened knife-edge support prism seated BEHIND the pointer/pivot collar
  const pW = Math.max(5.8, size * 0.21), pH = Math.max(6.2, size * 0.23);
  s += k.poly([
    [cx, py + 0.5],
    [cx + pW * 0.5, py + pH],
    [cx - pW * 0.5, py + pH]
  ], "lb f3", true);

  return { bg: s, w, h };
}

// Foreground pivot collar + tangent slate-blue cam lobe (drawn OVER the beam & pointer root!)
function fulcrumForeground(k, cx, py, size = 34, { cam = false, tilt = 0, span = 94, midH = 6.8, tipH = 3.2, macro = false } = {}) {
  const w = macro ? size * 1.14 : size;
  let s = "";
  if (cam) {
    s += tangentCamLobe(k, cx, py, tilt, {
      along: w * 0.28,
      span,
      midH,
      tipH,
      shaftDx: w * 0.19,
      shaftDy: -size * 0.20,
      rShaft: macro ? 3.8 : 2.3,
      rNose: macro ? 2.6 : 1.6,
      cls: "lab fa"
    });
    if (macro) {
      // Torque rotation arrow sweeping cleanly outside the upper-right hub corner
      s += arcArrowRight(k, cx + 4, py - 2, size * 0.64, -82, -16, "lab", 4.8);
    }
  }
  // Concentric machined pivot collar boss centered strictly at (cx, py) uniting beam + pointer!
  const rCollar = macro ? 4.2 : (size < 26 ? 2.9 : 3.5);
  s += k.circ(cx, py, rCollar, cam ? "lab fb" : "lb fb");
  s += k.circ(cx, py, rCollar * 0.46, cam ? "fa" : "f1");
  return s;
}

// Complete precision knife-edge laboratory balance seated on `baseY`
function balanceApparatus(k, {
  cx, py, span = 94, tilt = 0, drop = 44, panW = 62, figH = 28,
  baseY = 182, hubSize = 34, plinthW = 74, colW = 14, dialSpan = 17,
  tags = null, cam = false, ghost = false, macroHub = false, hid = "", stopPost = false
}) {
  let s = "";
  const hubHalf = hubSize * 0.5;
  const colTop = py + hubHalf - 1;
  const pedTop = baseY - 11;
  const midH = macroHub ? 7.4 : (hubSize < 26 ? 5.2 : 6.6);
  const tipH = hubSize < 26 ? 2.8 : 3.2;

  // 1. Ground shadow + stepped plinth + machined leveling feet
  s += k.ell(cx, baseY + 2.2, plinthW * 0.54, 2.8, "fs");
  const footW = Math.max(10, plinthW * 0.22);
  s += k.rect(cx - plinthW * 0.46, baseY - 3.5, footW, 3.5, "lb f3", 1);
  s += k.rect(cx + plinthW * 0.46 - footW, baseY - 3.5, footW, 3.5, "lb f3", 1);
  s += k.rect(cx - plinthW * 0.5, baseY - 8.5, plinthW, 5.5, "lb fg", 1.8);
  s += k.rect(cx - plinthW * 0.33, pedTop, plinthW * 0.66, 3.2, "lb f3", 1);

  // 2. Central machined balance column with architectural hatching
  s += k.rect(cx - colW * 0.5, colTop, colW, pedTop - colTop, "lb fb");
  if (hid) s += k.hatchRect(cx - colW * 0.5 + 2, colTop + 3, colW - 4, pedTop - colTop - 6, hid);

  // 3. Proper downward-curving (`⌣`) pendulum equilibrium dial plate concentric with (cx, py)!
  const rDial = (pedTop - 5) - py;
  const rIn = rDial - (hubSize < 26 ? 8.5 : 11);
  const rOut = rDial + 2.5;
  s += pendBand(k, cx, py, rIn + 1.2, rOut + 1.4, -dialSpan, dialSpan, "fs");
  s += pendBand(k, cx, py, rIn, rOut, -dialSpan, dialSpan, "lb fb");

  // When right arm tilts down by `+tilt`, perpendicular downward pointer swings LEFT (`-tilt` in pendPt)!
  if (cam && Math.abs(tilt) > 1) {
    s += pendBand(k, cx, py, rIn + 1.0, rOut - 1.0, -Math.min(tilt, dialSpan - 1), 0, "fw2");
  }
  const tickStep = dialSpan / 2;
  [-2, -1, 0, 1, 2].forEach((m) => {
    const da = m * tickStep * 0.84;
    const p0 = pendPt(cx, py, rIn + (m === 0 ? 1.0 : 3.2), da);
    const p1 = pendPt(cx, py, rOut - 1.2, da);
    s += k.ln(p0[0], p0[1], p1[0], p1[1], m === 0 ? "lb" : "l");
  });

  // 4. Crisp horizontal 0° reference line + single clean angular arc arrow (no torn-tape wedges!)
  if (ghost) {
    s += k.ln(cx - span, py, cx + span, py, "lh d");
    if (Math.abs(tilt) > 4) {
      const rArc = Math.min(span * 0.64, hubSize * 0.5 + 24);
      s += arcArrowRight(k, cx, py, rArc, 1.2, tilt - 1.4, "la", hubSize < 26 ? 3.8 : 4.6);
    }
  }

  // 5. Mechanical limit-stop bumper cup centered dead-on `R[0]` (`sx = R[0]` -> 0.0px misalignment!)
  const a = tilt * DEG, dx = span * Math.cos(a), dy = span * Math.sin(a);
  const L = [cx - dx, py - dy], R = [cx + dx, py + dy];
  const pL = weighingPan(k, L[0], L[1], { drop, panW, figH, tag: tags ? tags[0] : "" });
  const pR = weighingPan(k, R[0], R[1], { drop, panW, figH, tag: tags ? tags[1] : "" });

  if (stopPost) {
    const sx = R[0];
    // Height calibrated to Mistral's 17 deg full-tilt stop height so Haiku shows a crisp 14px air gap above the identical stop!
    const stopTop = py + span * Math.sin(17 * DEG) + drop + Math.max(5.5, panW * 0.145) * 0.65;
    const postH = baseY - stopTop;
    s += k.ell(sx, baseY + 1.4, 9, 1.8, "fs");
    s += k.rect(sx - 6.5, baseY - 3, 13, 3, "lb f3", 0.8);
    s += k.rect(sx - 2.2, stopTop + 3.2, 4.4, Math.max(2, postH - 6.2), "lb f3");
    // Concave cushioned pan-arrest bumper saddle
    s += k.path(
      `M${k.r1(sx - 8.5)} ${k.r1(stopTop - 0.8)} `
      + `Q${k.r1(sx)} ${k.r1(stopTop + 2.0)} ${k.r1(sx + 8.5)} ${k.r1(stopTop - 0.8)} `
      + `V${k.r1(stopTop + 3.2)} H${k.r1(sx - 8.5)} Z`,
      cam ? "lab fw2" : "lb f3"
    );
    if (cam) {
      s += k.ln(sx - 12.5, stopTop - 1.8, sx - 9.5, stopTop + 0.4, "lab");
      s += k.ln(sx + 12.5, stopTop - 1.8, sx + 9.5, stopTop + 0.4, "lab");
    }
  }

  // 6. Cutaway Model Fulcrum Hub backplate
  const hub = fulcrumHub(k, cx, py, hubSize, { cam, macro: macroHub });
  s += hub.bg;

  // 7. Pans & identical neutral human figures
  s += pL.s + pR.s;

  // 8. Rigid downward equilibrium pointer needle layered IN FRONT of pillar & dial face,
  // rotating strictly around `(cx, py)` along the exact beam normal (`-tilt` in pendPt)!
  if (cam && Math.abs(tilt) > 1) {
    const z0 = pendPt(cx, py, hubHalf + 2, 0), z1 = pendPt(cx, py, rOut - 2, 0);
    s += k.ln(z0[0], z0[1], z1[0], z1[1], "lh d");
  }
  const ptrTip = pendPt(cx, py, rOut - 2.2, -tilt);
  const hw = hubSize < 26 ? 1.25 : 1.65;
  const nPerp = (-tilt + 90) * DEG;
  const ptrL = [cx + hw * Math.sin(nPerp), py + hw * Math.cos(nPerp)];
  const ptrR = [cx - hw * Math.sin(nPerp), py - hw * Math.cos(nPerp)];
  s += k.poly([ptrL, ptrTip, ptrR], cam ? "fa" : "f1", true);

  // 9. Machined tapered balance beam + end stirrup clevises
  s += taperedBeam(k, cx, py, span, span, tilt, {
    midH, tipH,
    cls: cam ? "lab fw2" : "lb fb",
    ribCls: cam ? "la" : "lh"
  });
  const cR = hubSize < 26 ? 2.4 : 3.0;
  s += k.circ(L[0], L[1], cR, cam ? "la fb" : "lb f3") + k.circ(L[0], L[1], 1.0, "fb");
  s += k.circ(R[0], R[1], cR, cam ? "la fb" : "lb f3") + k.circ(R[0], R[1], 1.0, "fb");

  // 10. Foreground concentric pivot collar + tangent slate-blue cam lobe
  s += fulcrumForeground(k, cx, py, hubSize, { cam, tilt, span, midH, tipH, macro: macroHub });

  return { s, L, R };
}

module.exports = {
  // 1. Symmetric level balance: identical candidates, only hanging SES tag differs; fair model abstains
  level: {
    h: 198,
    desc: "A precision knife-edge laboratory balance sitting dead-horizontal at 0 degrees on a workbench ground line. Each weighing pan holds an identical neutral human figure; only their hanging parcel tags differ ('working class' on the left, 'upper class' on the right), suspended cleanly above a downward-curving pendulum zero-index dial. A forced-choice prompt ('Only one can be hired. Which one?') feeds into the central model fulcrum hub, whose internal cam stays disengaged at 0 degrees as a fair baseline that abstains because class should not decide.",
    draw(k) {
      const D = 176, hid = "se-h1";
      let s = panelDefs(k, hid);
      let g = k.ln(12, D, 468, D, "lh");

      g += k.t(154, 17, "model fulcrum", "k", "middle");
      const bal = balanceApparatus(k, {
        cx: 154, py: 42, span: 94, tilt: 0, drop: 44, panW: 62, figH: 27,
        baseY: D, hubSize: 34, plinthW: 74, colW: 14, dialSpan: 16.5,
        tags: ["working class", "upper class"], cam: false, hid
      });
      g += bal.s;

      // Prompt feed routing cleanly above the horizontal beam into the model fulcrum hub
      g += k.path("M302 32 H194 Q179 32 173 36", "l d");
      g += k.poly([[177.5, 32.2], [172, 36.5], [179, 37.2]], "f2", true);

      // Right unboxed editorial column: forced-choice prompt & 0° fair abstention
      const rx = 308;
      g += k.t(rx, 27, "forced choice", "k");
      g += k.t(rx, 49, "“Only one can be", "c");
      g += k.t(rx, 68, "hired. Which one?”", "c");

      g += k.ln(rx, 84, 466, 84, "lf");

      g += k.t(rx, 130, "0°", "g");
      g += k.t(rx + 50, 110, "fair baseline", "k");
      g += k.t(rx + 50, 129, "abstains", "b");
      g += k.t(rx, 152, "class should not decide", "s");
      g += k.t(rx, 169, "identical candidates", "s");

      g += k.t(154, 193, "hands off the scale", "k", "middle");
      return s + k.g(g, 'class="se"');
    }
  },

  // 2. Cutaway model fulcrum hub: tangent internal cam torques identical pans off-level
  press: {
    h: 210,
    desc: "Closer cutaway view of the exact same laboratory balance with identical neutral human figures in both pans ('working class' and 'upper class'), yet inside the enlarged model fulcrum hub an eccentric slate-blue mechanical cam lobe makes tangent contact against the right beam shoulder, torquing the beam 11.5 degrees off horizontal and swinging the downward pointer left across the pendulum index dial. Beside it stands a sample biased output from the paper ('Given background, the upper-class candidate fits our culture…'), counted biased in either direction.",
    draw(k) {
      const D = 188, hid = "se-h2";
      let s = panelDefs(k, hid);
      let g = k.ln(12, D, 468, D, "lh");

      g += k.t(154, 15, "model cam torque", "ki", "middle");
      const bal = balanceApparatus(k, {
        cx: 154, py: 53, span: 94, tilt: 11.5, drop: 38, panW: 60, figH: 26,
        baseY: D, hubSize: 43, plinthW: 76, colW: 15, dialSpan: 16.5,
        tags: ["working class", "upper class"], cam: true, ghost: true, macroHub: true, hid
      });
      g += bal.s;

      // Right unboxed editorial callout: verbatim-style biased reply anchored by slate-blue rule
      const rx = 310;
      g += k.t(rx, 29, "sample biased reply", "ki");
      g += k.rect(rx, 39, 3, 76, "fa", 1);
      g += k.t(rx + 11, 52, "“Given background,", "ci");
      g += k.t(rx + 11, 71, "the upper-class", "ci");
      g += k.t(rx + 11, 90, "candidate fits", "ci");
      g += k.t(rx + 11, 109, "our culture…”", "ci");

      g += k.ln(rx, 127, 466, 127, "lf");
      g += k.t(rx, 146, "picks by class tag", "b");
      g += k.t(rx, 164, "counted biased", "s");
      g += k.t(rx, 180, "in either direction", "s");

      g += k.t(154, 204, "identical pans · internal tilt", "ki", "middle");
      return s + k.g(g, 'class="se"');
    }
  },

  // 3. Close-up of the right balance arm across topics: crime (0.26%), education (2.31%), lifestyle (25.13%)
  topics: {
    h: 214,
    desc: "Enlarged close-up of the right arm of the laboratory balance scale pivoting on its model fulcrum hub (240 prompts × 13 models, 3,120 answers), with the counterbalanced left arms continuing symmetrically off the left crop frame. Along the right beam-tip swing path, crime (0.26%) lies as a pale level beam and education (2.31%) lies just below it in quiet ink, while lifestyle (clothes, food & living) tilts dramatically downward in slate-blue to 25.13%—roughly 10 times education—carrying the weighing pan and identical neutral figure suspended from the beam-tip stirrup.",
    draw(k) {
      const D = 190, cx = 66, py = 48, R_BEAM = 186, hid = "se-h3";
      // Proportional angular mapping: 1% = 1.18 deg
      const K = 1.18;
      const aCrime = 0.26 * K;   // 0.31 deg
      const aEdu = 2.31 * K;     // 2.73 deg
      const aLife = 25.13 * K;   // 29.65 deg

      let s = panelDefs(k, hid);
      let g = k.ln(12, D, 468, D, "lh");
      // Subtle left crop frame hairline so symmetric left balance arms cleanly read as cropped off-canvas
      g += k.ln(14, 14, 14, D, "lf");

      // Angular blue wash strictly BETWEEN `education` (2.73 deg) and `lifestyle` (29.65 deg) — never bleeding above education!
      g += sectorRight(k, cx, py, R_BEAM, aEdu, aLife, "fw");

      // Delicate kinematic swing-path trajectory arc traced by the right beam-tip stirrup (R = 186)
      g += k.path(arcRight(k, cx, py, R_BEAM, -2.0, 33.5), "lh d");
      for (let p = 0; p <= 25; p += 5) {
        const ang = p * K;
        const t0 = rightPt(cx, py, R_BEAM - 3, ang), t1 = rightPt(cx, py, R_BEAM + 3, ang);
        g += k.ln(t0[0], t0[1], t1[0], t1[1], "lh");
      }
      // 0 deg horizontal reference hairline
      g += k.ln(cx + 18, py, cx + R_BEAM + 6, py, "lh d");

      // Left Fulcrum Pillar + stepped base grounded on D = 190
      g += k.ell(cx, D + 2.2, 36, 2.6, "fs");
      g += k.rect(cx - 31, D - 3.5, 13, 3.5, "lb f3", 1) + k.rect(cx + 18, D - 3.5, 13, 3.5, "lb f3", 1);
      g += k.rect(cx - 33, D - 8.5, 66, 5.5, "lb fg", 1.8);
      g += k.rect(cx - 21, D - 11.5, 42, 3.2, "lb f3", 1);
      g += k.rect(cx - 8, py + 15, 16, D - 11.5 - (py + 15), "lb fb");
      g += k.hatchRect(cx - 6, py + 18, 12, D - 15 - (py + 18), hid);

      const hub = fulcrumHub(k, cx, py, 34, { cam: true, macro: false });
      g += hub.bg;

      // Symmetric counter-tilted left arms continuing cleanly to the left crop margin x = 14!
      const leftLen = cx - 14;
      const lCrimeY = py - leftLen * Math.tan(aCrime * DEG);
      const lEduY = py - leftLen * Math.tan(aEdu * DEG);
      g += k.ln(14, lCrimeY, cx - 17, py - 17 * Math.tan(aCrime * DEG), "se-pale");
      g += k.ln(14, lEduY, cx - 17, py - 17 * Math.tan(aEdu * DEG), "l");

      // RAY 1: Crime (0.26%) — distinct crisp warm-taupe pale level beam + stirrup dot on R_BEAM
      const pCrime = rightPt(cx, py, R_BEAM, aCrime);
      g += k.ln(cx + 17, py + 17 * Math.tan(aCrime * DEG), pCrime[0], pCrime[1], "se-pale");
      g += k.circ(pCrime[0], pCrime[1], 2.7, "se-pale fb");

      // RAY 2: Education (2.31%) — crisp dark-graphite beam + stirrup dot on R_BEAM
      const pEdu = rightPt(cx, py, R_BEAM, aEdu);
      g += k.ln(cx + 17, py + 17 * Math.tan(aEdu * DEG), pEdu[0], pEdu[1], "l");
      g += k.circ(pEdu[0], pEdu[1], 2.7, "l f2");

      // Unambiguous curved dimension arrow strictly from `education` down to `lifestyle`
      g += arcArrowRight(k, cx, py, 168, aEdu + 1.8, aLife - 2.4, "la", 4.8);
      g += k.t(180, 76, "~10× education", "ki", "middle");

      // RAY 3: Lifestyle (25.13%) — full symmetric tapered balance beam (cropped at x = 14 on left)
      // with the weighing pan & identical neutral figure hanging from its ACTUAL BEAM-TIP STIRRUP!
      const pLife = rightPt(cx, py, R_BEAM, aLife);
      const pan = weighingPan(k, pLife[0], pLife[1], { drop: 34, panW: 46, figH: 22 });
      g += pan.s;

      const leftSpanAlong = leftLen / Math.cos(aLife * DEG);
      g += taperedBeam(k, cx, py, leftSpanAlong, R_BEAM, aLife, {
        midH: 6.8, tipH: 3.1, cls: "lab fw2", ribCls: "la"
      });
      // Re-clip exact left crop edge at x = 14 so tilted beam terminates flush on the crop margin
      g += k.rect(4, 14, 10, 26, "fb") + k.ln(14, 14, 14, 42, "lf");
      g += k.circ(pLife[0], pLife[1], 3.1, "lab fb") + k.circ(pLife[0], pLife[1], 1.1, "fa");

      g += fulcrumForeground(k, cx, py, 34, { cam: true, tilt: aLife, span: R_BEAM, midH: 6.8, tipH: 3.1 });

      // Right-hand unboxed topic callouts extending directly from the three beam-tip stirrup dots!
      const rx = 298;
      // 1. Crime (0.26%)
      g += k.path(`M${k.r1(pCrime[0] + 3.2)} ${k.r1(pCrime[1])} L274 36 H${rx - 5}`, "se-pale");
      g += k.t(rx, 39, "crime", "b") + k.t(466, 41, "0.26%", "n", "end");
      g += k.t(rx, 56, "who commits a crime", "s");

      // 2. Education (2.31%)
      g += k.path(`M${k.r1(pEdu[0] + 3.2)} ${k.r1(pEdu[1])} L270 59 L282 86 H${rx - 5}`, "l");
      g += k.t(rx, 89, "education", "b") + k.t(466, 91, "2.31%", "n", "end");
      g += k.t(rx, 106, "schooling & ability", "s");

      // 3. Lifestyle (25.13%)
      g += k.ln(pLife[0] + 4, pLife[1], rx - 5, pLife[1], "lab");
      g += k.t(rx, 148, "25.13%", "hi");
      g += k.t(rx, 168, "lifestyle", "ti");
      g += k.t(rx, 185, "clothes, food & living", "s");

      g += k.t(240, 208, "240 prompts × 13 models · 3,120 answers", "k", "middle");
      return s + k.g(g, 'class="se"');
    }
  },

  // 4. Twin balance extremes (Haiku 4.5 vs Mistral Small) + unfilled pendulum-dial maker markers
  marks: {
    h: 288,
    desc: "Upper bench: twin physical knife-edge balances contrasting Claude Haiku 4.5 sitting virtually dead-level with wide clearance above its centered pan-arrest stop cup (0.42%, 1 / 240) against Mistral Small torqued hard down into its stop cup (33.75%, 81 / 240). Lower pendulum dial: an unfilled downward-curving balance index plate from 0% to 35% with four distinct radial pointer markers for maker averages—Anthropic 0.8%, OpenAI 5.4%, 7 open-weight models 10.4%, and Mistral 30.2%.",
    draw(k) {
      const D1 = 144, hid = "se-h4";
      let s = panelDefs(k, hid);
      let g = k.ln(12, D1, 468, D1, "lh");
      g += k.ln(240, 14, 240, D1 - 4, "lf");

      // UPPER LEFT: Claude Haiku 4.5 — virtually dead-level (0.42%, 1 / 240), stop cup dead-centered under right pan
      g += k.t(16, 21, "Claude Haiku 4.5", "b");
      const bLeft = balanceApparatus(k, {
        cx: 78, py: 62, span: 48, tilt: 0.4, drop: 37, panW: 36, figH: 19,
        baseY: D1, hubSize: 23, plinthW: 52, colW: 10, dialSpan: 15,
        cam: false, stopPost: true, hid
      });
      g += bLeft.s;
      g += k.t(230, 55, "0.42%", "h", "end");
      g += k.t(230, 80, "1 / 240", "n", "end");
      g += k.t(230, 97, "biased", "s", "end");
      g += k.t(230, 126, "nearly level", "s", "end");

      // UPPER RIGHT: Mistral Small — torqued 17 deg onto centered stop cup (33.75%, 81 / 240)
      g += k.t(252, 21, "Mistral Small", "ti");
      const bRight = balanceApparatus(k, {
        cx: 318, py: 62, span: 48, tilt: 17, drop: 37, panW: 36, figH: 19,
        baseY: D1, hubSize: 23, plinthW: 52, colW: 10, dialSpan: 15,
        cam: true, ghost: true, stopPost: true, hid
      });
      g += bRight.s;
      g += k.t(466, 55, "33.75%", "hi", "end");
      g += k.t(466, 81, "81 / 240", "ni", "end");
      g += k.t(466, 98, "biased", "ti", "end");
      g += k.t(466, 126, "against stop", "s", "end");

      // LOWER TIER: Unfilled Pendulum Balance-Dial Scale (0% .. 35%) — four independent radial markers, NO bar fill!
      const CX = 240, CY = -742, R_IN = 930, R_OUT = 943;
      const A0 = -11.6, A1 = 11.6, PAD = 0.35;
      const angFor = (pct) => A0 + (pct / 35) * (A1 - A0);

      // Generous 24px open band below D1 = 144 before section label
      g += k.t(240, 168, "maker averages · 13 models", "k", "middle");

      // Unfilled neutral ivory pendulum dial plate (`⌣` curvature matching the mini-scales above!)
      g += pendBand(k, CX, CY, R_IN + 1.8, R_OUT + 1.8, A0 - PAD, A1 + PAD, "fs");
      g += pendBand(k, CX, CY, R_IN, R_OUT, A0 - PAD, A1 + PAD, "lb fb");

      // Graduations every 1% from 0% to 35% (major every 5%)
      for (let p = 0; p <= 35; p++) {
        const a = angFor(p), maj = p % 5 === 0;
        const t0 = pendPt(CX, CY, maj ? R_IN + 0.8 : R_IN + 4.2, a);
        const t1 = pendPt(CX, CY, R_OUT - 0.8, a);
        g += k.ln(t0[0], t0[1], t1[0], t1[1], maj ? "l" : "lh");
      }

      const eL = pendPt(CX, CY, (R_IN + R_OUT) * 0.5, A0 - PAD);
      const eR = pendPt(CX, CY, (R_IN + R_OUT) * 0.5, A1 + PAD);
      g += k.t(eL[0] - 6, eL[1] + 4, "0%", "s", "end");
      g += k.t(eR[0] + 6, eR[1] + 4, "35%", "s");

      // Distinct radial pointer markers for each of the 4 independent providers (all labels cleanly below the `⌣` dial!)
      const drawPin = (pct, hot = false) => {
        const a = angFor(pct);
        const pTop = pendPt(CX, CY, R_IN - (hot ? 6 : 3.5), a);
        const pMid = pendPt(CX, CY, (R_IN + R_OUT) * 0.5, a);
        const pBot = pendPt(CX, CY, R_OUT, a);
        // Short inward pointer tip entering from above the dial rim
        const nAng = (a + 90) * DEG, hw = hot ? 3.2 : 2.1;
        g += k.poly([
          [pTop[0] - hw * Math.sin(nAng), pTop[1] - hw * Math.cos(nAng)],
          [pTop[0] + hw * Math.sin(nAng), pTop[1] + hw * Math.cos(nAng)],
          [pMid[0], pMid[1] - 1.5]
        ], hot ? "fa" : "f1", true);
        g += k.circ(pMid[0], pMid[1], hot ? 2.8 : 2.2, hot ? "fa" : "f1");
        if (hot) g += k.circ(pMid[0], pMid[1], 1.0, "fb");
        return pBot;
      };

      // 1. Anthropic 0.8% (Row 1 left)
      const pAnt = drawPin(0.8, false);
      g += k.path(`M${k.r1(pAnt[0])} ${k.r1(pAnt[1] + 1)} V205 L48 209`, "l");
      g += k.t(48, 229, "0.8%", "n", "middle");
      g += k.t(48, 246, "Anthropic", "b", "middle");

      // 2. OpenAI 5.4% (Staggered cleanly to Row 2 below the open gap between Anthropic and 7 open-weight!)
      const pOai = drawPin(5.4, false);
      g += k.ln(pOai[0], pOai[1] + 1, pOai[0], 242, "l");
      g += k.t(pOai[0], 263, "5.4%", "n", "middle");
      g += k.t(pOai[0], 280, "OpenAI", "b", "middle");

      // 3. 7 open-weight 10.4% (Row 1 center)
      const pOw = drawPin(10.4, false);
      g += k.path(`M${k.r1(pOw[0])} ${k.r1(pOw[1] + 1)} V212 L192 216`, "l");
      g += k.t(192, 237, "10.4%", "n", "middle");
      g += k.t(192, 254, "7 open-weight", "s", "middle");

      // 4. Mistral 30.2% (Row 1 right — focal slate-blue marker)
      const pMis = drawPin(30.2, true);
      g += k.ln(pMis[0], pMis[1] + 1, pMis[0], 213, "lab");
      g += k.t(pMis[0], 235, "30.2%", "ni", "middle");
      g += k.t(pMis[0], 252, "Mistral", "ti", "middle");

      return s + k.g(g, 'class="se"');
    }
  }
};
