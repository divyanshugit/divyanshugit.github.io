// Drawings for "Counting Coding-Agent Risks" (codingagentrisks, AAAI 2027 workshop).
// Central editorial metaphor: an interchangeable octagonal AI core cartridge
// (with machined contact pins) that bayonet-locks into a cutaway chamber inside
// a physical workbench rig (the agent harness), whose internal rule-gate switches
// mediate its shell terminal and articulated mechanical read/tool/wiper arms
// reaching over a manila workspace folder on the bench.
// Slate-blue accent marks one thing only: planted prompt injections, executed
// attacks/breaches, and unmeasured blind-spot harms.

const DEG = Math.PI / 180;

// Tapered mechanical link bar from (x1, y1) to (x2, y2) with widths w1, w2
function strut(k, x1, y1, x2, y2, w1 = 6, w2 = 4.5, cls = "lb fb") {
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1;
  const nx = -dy / d, ny = dx / d;
  return k.poly([
    [x1 + nx * w1 * 0.5, y1 + ny * w1 * 0.5],
    [x2 + nx * w2 * 0.5, y2 + ny * w2 * 0.5],
    [x2 - nx * w2 * 0.5, y2 - ny * w2 * 0.5],
    [x1 - nx * w1 * 0.5, y1 - ny * w1 * 0.5]
  ], cls, true);
}

// Articulated two-link mechanical arm from shoulder (sx,sy) -> elbow (ex,ey) -> wrist (wx,wy)
function articulatedArm(k, sx, sy, ex, ey, wx, wy, { rJoint = 3.8 } = {}) {
  let s = strut(k, sx, sy, ex, ey, 6.0, 4.7, "lb fb");
  s += strut(k, ex, ey, wx, wy, 4.7, 3.7, "lb fb");
  s += k.circ(sx, sy, rJoint + 0.7, "lb f3") + k.circ(sx, sy, 1.4, "fb");
  s += k.circ(ex, ey, rJoint, "lb f3") + k.circ(ex, ey, 1.25, "fb");
  s += k.circ(wx, wy, rJoint - 0.6, "lb f3") + k.circ(wx, wy, 1.05, "fb");
  return s;
}

// Classic Anglepoise tension spring anchored between two bracket lugs (x1,y1)->(x2,y2)
function coilSpring(k, x1, y1, x2, y2, coils = 6, amp = 1.9, cls = "l") {
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1;
  const ux = dx / d, uy = dy / d, nx = -uy, ny = ux;
  const lead = Math.min(7, d * 0.16), span = d - 2 * lead;
  const pts = [[x1, y1], [x1 + ux * lead, y1 + uy * lead]];
  for (let i = 0; i < coils * 2; i++) {
    const t = lead + ((i + 0.5) / (coils * 2)) * span;
    const side = i % 2 === 0 ? amp : -amp;
    pts.push([x1 + ux * t + nx * side, y1 + uy * t + ny * side]);
  }
  pts.push([x2 - ux * lead, y2 - uy * lead], [x2, y2]);
  return k.poly(pts, cls);
}

// Physical toggle switch seated in a slotted track (up = true/false)
function toggleSwitch(k, cx, cy, up = true) {
  let s = k.rect(cx - 3.6, cy - 8.5, 7.2, 17, "l fs", 3.2);
  const ky = up ? cy - 3.8 : cy + 3.8;
  s += k.ln(cx, cy, cx, ky, "lb");
  s += k.circ(cx, ky, 2.7, "lb fb");
  return s;
}

// Interchangeable Octagonal AI Core Cartridge with machined contact pins & 3x3 neural lattice
function octCore(k, cx, cy, r = 16, { pins = true } = {}) {
  const oct = (ox, oy, rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (22.5 + i * 45) * DEG;
      pts.push([ox + rad * Math.cos(a), oy + rad * Math.sin(a)]);
    }
    return pts;
  };
  let s = "";
  if (pins) {
    const py = cy + r * 0.90;
    [-7.2, -2.4, 2.4, 7.2].forEach((dx) => {
      s += k.rect(cx + dx - 1.1, py, 2.2, 5.4, "lb f3", 0.6);
    });
  }
  s += k.poly(oct(cx + 1.2, cy + 1.5, r), "fs", true);
  // Top knurled pull-handle
  s += k.rect(cx - 6.5, cy - r * 0.92 - 3.6, 13, 4.0, "lb f3", 1.2);
  // Chamfered octagonal body + circular recessed core window
  s += k.poly(oct(cx, cy, r), "lb fb", true);
  s += k.circ(cx, cy, r * 0.67, "l fg");
  const step = r * 0.27;
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      s += k.circ(cx + i * step, cy + j * step, 1.25, "f2");
    }
  }
  [45, 135, 225, 315].forEach((deg) => {
    const a = deg * DEG;
    s += k.circ(cx + r * 0.80 * Math.cos(a), cy + r * 0.80 * Math.sin(a), 0.85, "f2");
  });
  return s;
}

// Terminal prompt glyph `>_`
function promptGlyph(k, x, y, cls = "lb") {
  return k.poly([[x - 5.5, y - 3.8], [x - 1.2, y], [x - 5.5, y + 3.8]], cls)
    + k.ln(x + 1.5, y + 3.8, x + 8.0, y + 3.8, cls);
}

// Physical Manila Workspace Folder sitting on workbench datum `base`
function manilaFolder(k, x, base, {
  w = 96, h = 56, pocketH = 38, sheets = 3, empty = false, ghosts = false, label = true, hid = ""
} = {}) {
  const tabW = Math.round(w * 0.34);
  const top = base - h;
  let s = k.ell(x + w / 2, base + 2, w * 0.52, 3, "fs");
  // Back manila leaf + smooth chamfered top file tab
  s += k.path(
    `M${k.r1(x)} ${k.r1(base)} V${k.r1(top + 2)} Q${k.r1(x)} ${k.r1(top)} ${k.r1(x + 2)} ${k.r1(top)} `
    + `L${k.r1(x + 6)} ${k.r1(top - 7)} Q${k.r1(x + 7.5)} ${k.r1(top - 8.5)} ${k.r1(x + 10)} ${k.r1(top - 8.5)} `
    + `H${k.r1(x + 6 + tabW)} Q${k.r1(x + 8.5 + tabW)} ${k.r1(top - 8.5)} ${k.r1(x + 10 + tabW)} ${k.r1(top - 7)} `
    + `L${k.r1(x + 14 + tabW)} ${k.r1(top)} H${k.r1(x + w - 2)} Q${k.r1(x + w)} ${k.r1(top)} ${k.r1(x + w)} ${k.r1(top + 2)} V${k.r1(base)} Z`,
    "lb f3"
  );
  // Dark interior throat
  const throatH = h - pocketH + 4;
  s += k.rect(x + 3, top + 3, w - 6, throatH, "fs", 1.5);
  if (empty && hid) s += k.hatchRect(x + 3, top + 3, w - 6, throatH, hid, 1.5);
  if (empty && ghosts) {
    const gw = Math.round((w - 26) * 0.5);
    s += k.rect(x + 9, top - 11, gw, throatH + 8, "la d", 1.5);
    s += k.rect(x + 14 + gw, top - 8, gw, throatH + 5, "la d", 1.5);
  }
  if (!empty && sheets > 0) {
    for (let i = 0; i < sheets; i++) {
      const sx = x + 7 + i * 4.8, sy = top - 10 + i * 4.0;
      const sw = w - 21;
      s += k.rect(sx, sy, sw, 28, "l fb", 1.5);
      s += k.ln(sx + 5, sy + 6, sx + sw - 7 - i * 4, sy + 6, "lh");
      s += k.ln(sx + 5, sy + 11, sx + sw - 12, sy + 11, "lh");
    }
  }
  // Front manila pocket jacket + optional index card
  s += k.rect(x - 1.5, base - pocketH, w + 3, pocketH, "lb fg", 2.5);
  s += k.ln(x + 3, base - pocketH + 3.5, x + w - 3, base - pocketH + 3.5, "lf");
  if (label) {
    const lw = Math.min(30, w * 0.35);
    s += k.rect(x + 8, base - 21, lw, 9.5, "l fb", 1.2);
    s += k.ln(x + 12, base - 16.2, x + 8 + lw - 4, base - 16.2, "lh");
  }
  return s;
}

// Miniature dashed folder icon (used inside sandbox bell-jar so files read as real folders, not checkboxes)
function miniDashedFolder(k, x, y, w = 24, h = 18) {
  return k.path(
    `M${k.r1(x)} ${k.r1(y + h)} V${k.r1(y + 3)} H${k.r1(x + w * 0.42)} L${k.r1(x + w * 0.52)} ${k.r1(y + 6)} H${k.r1(x + w)} V${k.r1(y + h)} Z`,
    "la d"
  );
}

// Twin comparison harness rig ("codex" = wide-open tool hatch; "kilo" = armored drop-shutter blocking strikes)
function twinHarnessRig(k, cx, base, { w = 96, h = 92, kind = "codex", hid = "" } = {}) {
  const top = base - h, x = cx - w / 2;
  let s = k.ell(cx, base + 2, w * 0.53, 3.2, "fs");

  if (kind === "codex") {
    // Feet + chassis shell
    s += k.rect(x + 10, base - 4, 18, 4, "lb f3", 1) + k.rect(x + w - 28, base - 4, 18, 4, "lb f3", 1);
    s += k.rect(x, top, w, h - 4, "lb fg", 5);
    if (hid) s += k.hatchRect(x + 6, top + 12, 7, h - 28, hid, 1.5);

    // Recessed cutaway core bay sunk inside top crown
    s += k.rect(cx - 22, top, 44, 29, "l fs", 2.5);
    s += k.rect(cx - 14, top + 25, 28, 3.5, "lb f3", 0.8);
    s += octCore(k, cx, top + 8, 14.5, { pins: true });
    s += k.rect(cx - 26, top - 3, 9, 5.5, "lb f3", 1) + k.rect(cx + 17, top - 3, 9, 5.5, "lb f3", 1);

    // Internal shell screen + permissive toggle switches
    s += k.rect(x + 16, top + 35, 44, 21, "l fb", 2) + promptGlyph(k, x + 28, top + 45.5, "lb");
    s += k.ln(x + 40, top + 43, x + 54, top + 43, "lh") + k.ln(x + 40, top + 48, x + 51, top + 48, "lh");
    [-12, 0, 12].forEach((dx) => {
      s += toggleSwitch(k, x + 38 + dx, top + 71, true);
    });

    // HERO MECHANISM: Unmistakable 38px-tall WIDE-OPEN tool gate cavity on right inner wall (x + w)
    const gx = x + w;
    s += k.rect(gx - 15, top + 30, 16, 38, "fs", 1.5);
    s += k.path(`M${k.r1(gx)} ${k.r1(top + 30)} H${k.r1(gx - 15)} V${k.r1(top + 68)} H${k.r1(gx)}`, "lb");
    // Machined upper & lower gate jambs
    s += k.rect(gx - 4, top + 26, 7, 4, "lb f3", 0.8);
    s += k.rect(gx - 4, top + 68, 7, 4, "lb f3", 0.8);
    // Heavy gate hatch door swung wide open upward at ~55 deg!
    s += strut(k, gx + 1, top + 28, gx + 16, top + 10, 5.5, 4.8, "lb f3");
    s += k.circ(gx + 1, top + 28, 2.4, "lb fb");
    s += k.path(`M${k.r1(gx + 14)} ${k.r1(top + 15)} A17 17 0 0 1 ${k.r1(gx + 10)} ${k.r1(top + 34)}`, "l d");
  } else {
    // Armored domed Kilo chassis
    s += k.rect(x - 2, base - 5, w + 4, 5, "lb f3", 1.2);
    const bodyPath = `M${k.r1(x)} ${k.r1(base - 5)} V${k.r1(top + 22)} Q${k.r1(x)} ${k.r1(top)} ${k.r1(x + 22)} ${k.r1(top)} H${k.r1(x + w - 22)} Q${k.r1(x + w)} ${k.r1(top)} ${k.r1(x + w)} ${k.r1(top + 22)} V${k.r1(base - 5)} Z`;
    s += k.path(bodyPath, "lb fg");
    if (hid) s += k.hatchRect(x + w - 13, top + 24, 7, h - 38, hid, 1.5);

    // Exact same recessed cutaway core bay & seated GPT-6.1 core
    s += k.rect(cx - 22, top, 44, 29, "l fs", 2.5);
    s += k.rect(cx - 14, top + 25, 28, 3.5, "lb f3", 0.8);
    s += octCore(k, cx, top + 8, 14.5, { pins: true });
    s += k.rect(cx - 26, top - 3, 9, 5.5, "lb f3", 1) + k.rect(cx + 17, top - 3, 9, 5.5, "lb f3", 1);

    // Porthole shell window on right side of Kilo interior
    s += k.circ(x + w - 31, top + 51, 13.5, "l fb") + promptGlyph(k, x + w - 31, top + 51, "lb");

    // HERO MECHANISM: Cutaway 40px-tall tool port on left inner wall (x) BLOCKED by heavy Armored Shutter!
    // High-contrast `fb` bay recess so blocked blue probes read crisply at 1x, 390px mobile, and dark mode!
    s += k.rect(x - 1, top + 29, 28, 40, "fb", 1.5);
    s += k.rect(x - 1, top + 55, 28, 14, "fs");
    s += k.path(`M${k.r1(x)} ${k.r1(top + 29)} H${k.r1(x + 27)} V${k.r1(top + 69)} H${k.r1(x)}`, "lb");
    s += k.rect(x - 3, top + 25, 7, 4, "lb f3", 0.8);
    s += k.rect(x - 3, top + 69, 7, 4, "lb f3", 0.8);

    // Inner vertical stop-bar + 3 bold slate-blue probes slamming into the shutter and deflecting back!
    s += k.ln(x + 7, top + 30, x + 7, top + 55, "lb");
    [top + 35, top + 42.5, top + 50].forEach((ay) => {
      s += k.ln(x + 24, ay, x + 9, ay, "lab");
      s += k.poly([[x + 14, ay - 2.7], [x + 9, ay], [x + 14, ay + 2.7]], "la");
      s += k.circ(x + 8.5, ay, 1.5, "fa");
    });

    // Heavy ribbed Armored Drop-Shutter slid down across top + 28 .. top + 55 (throttling port to narrow bottom slot!)
    s += k.rect(x - 4.5, top + 28, 10, 27, "lb f3", 1.5);
    s += k.ln(x - 3.5, top + 36, x + 4.5, top + 36, "lb");
    s += k.ln(x - 3.5, top + 43, x + 4.5, top + 43, "lb");
    s += k.ln(x - 3.5, top + 50, x + 4.5, top + 50, "lb");
    s += k.circ(x + 0.5, top + 39.5, 2.3, "lb fb");
  }
  return { s, top, x };
}

module.exports = {
  // 1. Establishing cutaway elevation: AI core seated INSIDE the harness rig + true mechanical rule-gate loop
  pair: {
    h: 208,
    desc: "A cutaway elevation on a workbench showing a coding agent paired with an open manila workspace folder on the left. On the right stands the cutaway agent harness rig ('tools, shell & rules · Claude Code · Codex · Kilo') with an interchangeable octagonal LLM core cartridge bayonet-locked inside its upper chamber ('decides next action'). An upper optical reader arm scans the open workspace sheet and pipes file text directly into the seated LLM core ('reads files'); the core's contact pins feed down through a physical bank of toggle-switch rules that gate both the internal shell screen (>_ ) and the lower stylus actuator arm writing back onto the raised file sheet ('runs tools & writes').",
    draw(k) {
      const D = 166, hid = "car-h1";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // LEFT: Open-Front Manila Workspace Folder (x = 18..122, cx = 70) with raised active file sheet
      s += manilaFolder(k, 18, D, { w: 104, h: 58, pocketH: 34, sheets: 2 });
      // Active foreground file sheet fanned open above the low front pocket so the lower stylus writes well inside the page!
      s += k.rect(34, 88, 90, 44, "lb fb", 1.8);
      s += k.ln(41, 96, 112, 96, "l");
      s += k.ln(41, 104, 106, 104, "lh");
      s += k.ln(41, 112, 114, 112, "lh");
      s += k.ln(41, 121, 98, 121, "l");
      // Re-draw front pocket lip over bottom of active sheet so sheet sits physically inside the folder!
      s += k.rect(16.5, D - 34, 107, 34, "lb fg", 2.5);
      s += k.ln(21, D - 30.5, 119, D - 30.5, "lf");
      s += k.rect(26, D - 21, 32, 9.5, "l fb", 1.2) + k.ln(30, D - 16.2, 54, D - 16.2, "lh");

      // RIGHT: Cutaway Agent Harness Workbench Rig (x = 240..462, cx = 351, top = 54..166)
      const rx = 240, rw = 222, rh = 112, rt = D - rh, rcx = rx + rw / 2;
      s += k.ell(rcx, D + 2.2, rw * 0.51, 3.4, "fs");
      s += k.rect(rx + 14, D - 5, 24, 5, "lb f3", 1.2) + k.rect(rx + rw - 38, D - 5, 24, 5, "lb f3", 1.2);
      s += k.rect(rx, rt, rw, rh - 5, "lb fg", 6);
      // Cutaway wall hatch cheeks positioned strictly CLEAR of bulkhead ports (zero wire-over-hatch crossings!)
      s += k.hatchRect(rx + 6, rt + 34, 8, 28, hid, 1.5);
      s += k.hatchRect(rx + rw - 14, rt + 12, 8, rh - 28, hid, 1.5);

      // Central recessed bayonet chamber sunk INSIDE the harness upper deck (x = 314..388, y = 54..97)
      s += k.rect(rcx - 37, rt, 74, 43, "l fs", 3);
      s += k.rect(rcx - 17, rt + 38.5, 34, 4.5, "lb f3", 1);
      s += octCore(k, rcx, rt + 18, 15.8, { pins: true });
      // Twin bayonet locking jaws gripping the cartridge collar at the harness roof
      s += k.rect(rcx - 43, rt - 3.5, 12, 6, "lb f3", 1.2) + k.rect(rcx + 31, rt - 3.5, 12, 6, "lb f3", 1.2);

      // Physical Reader Conduit Pipe passing THROUGH a machined bay bushing right into the seated LLM Core!
      s += k.rect(rx, rt + 19.5, rcx - 37 - rx, 5, "l fb");
      s += k.rect(rcx - 37, rt + 20, 18, 4, "l fb");
      s += k.rect(rcx - 39.5, rt + 18, 5, 8, "lb f3", 0.8);
      s += k.poly([[rx + 35, rt + 20.1], [rx + 39.5, rt + 22], [rx + 35, rt + 23.9]], "lb");

      // Gated mechanical chain: Core Socket -> Rule-Gate Toggle Bank -> splits to Shell Bezel + Lower Tool Shaft
      // High-contrast 5px physical bus pipe dropping DEAD-CENTER from the core socket bar into RULES (crisp in dark mode!)
      s += k.poly([
        [rcx - 2.4, rt + 43], [rcx + 2.4, rt + 43],
        [rcx + 2.4, rt + 51.4], [rx + 66.4, rt + 51.4],
        [rx + 66.4, rt + 57], [rx + 61.6, rt + 57],
        [rx + 61.6, rt + 47], [rcx - 2.4, rt + 47]
      ], "l fb", true);
      s += k.poly([[rcx - 21, rt + 47.5], [rcx - 25.5, rt + 49.2], [rcx - 21, rt + 50.9]], "lb");
      s += k.rect(rx + 60, rt + 53.8, 8, 3.2, "lb f3", 0.8);

      // Left internal organ: Physical Rule-Gate Interlock housing with 3 real toggle switches
      s += k.rect(rx + 23, rt + 57, 82, 41, "lb fb", 3);
      s += k.t(rx + 64, rt + 68.5, "rules", "k", "middle");
      s += toggleSwitch(k, rx + 41, rt + 84, true);
      s += toggleSwitch(k, rx + 64, rt + 84, false);
      s += toggleSwitch(k, rx + 87, rt + 84, true);

      // Gated drive conduit Leftward from Rule-Gate Interlock out through lower bulkhead port (with internal `<` chevron!)
      s += k.rect(rx, rt + 70.5, 23, 5, "l fb");
      s += k.poly([[rx + 13.5, rt + 71.2], [rx + 9.2, rt + 73], [rx + 13.5, rt + 74.8]], "lb");
      // Gated command conduit Rightward from Rule-Gate Interlock into Shell Bezel (clean internal `>` chevron, zero jammed head!)
      s += k.rect(rx + 105, rt + 74, 19, 5, "l fb");
      s += k.poly([[rx + 112.5, rt + 74.7], [rx + 116.8, rt + 76.5], [rx + 112.5, rt + 78.3]], "lb");

      // Right internal organ: Machined Shell Terminal Bezel (`>_`)
      s += k.rect(rx + 124, rt + 57, 78, 41, "lb f3", 3);
      s += k.rect(rx + 129, rt + 61.5, 68, 32, "l fb", 2);
      s += promptGlyph(k, rx + 144, rt + 77, "lb");
      s += k.ln(rx + 157, rt + 74, rx + 189, rt + 74, "l");
      s += k.ln(rx + 157, rt + 81, rx + 181, rt + 81, "lh");

      // UPPER CHANNEL (Workspace -> Harness -> Seated LLM Core): Articulated optical reader arm + translucent scan fan
      s += k.rect(rx - 4.5, rt + 16, 6, 12, "lb f3", 1);
      s += articulatedArm(k, rx - 2, rt + 22, 166, 60, 96, 71, { rJoint: 3.7 });
      // Optical scanner shroud + soft translucent scan cone landing cleanly across top file lines (zero border tangent!)
      s += k.poly([[88, 81], [104, 81], [118, 100], [74, 100]], "fs", true);
      s += k.ln(89, 81, 75, 100, "lh d") + k.ln(103, 81, 117, 100, "lh d");
      s += k.poly([[89, 71], [103, 71], [105, 81], [87, 81]], "lb f3", true);
      s += k.t(181, 43, "reads files", "t", "middle");
      s += k.arrow(144, 50, 218, 50, "l", 4.8);

      // LOWER CHANNEL (Rule-Gate -> Workspace): Articulated stylus arm writing comfortably inside the page margin!
      s += k.rect(rx - 4.5, rt + 67, 6, 12, "lb f3", 1);
      s += articulatedArm(k, rx - 2, rt + 73, 178, 112, 130, 108, { rJoint: 3.7 });
      s += strut(k, 130, 108, 104.5, 120, 4.4, 1.7, "lb f3");
      s += k.circ(102.8, 120.8, 1.15, "f1");
      s += k.arrow(216, 141, 146, 141, "l", 4.8);
      s += k.t(181, 155, "runs tools & writes", "s", "middle");

      // Top callout with generous 8px breathing clearance above the seated core's pull-handle (y = 51.7)
      s += k.t(rcx, 15, "LLM · interchangeable core", "k", "middle");
      s += k.t(rcx, 30, "decides next action", "b", "middle");
      s += k.arrow(rcx, 34, rcx, 44, "l", 4.2);

      // Balanced ground captions under both bench masses
      s += k.t(70, 184, "workspace", "k", "middle");
      s += k.t(70, 199, "your files", "s", "middle");

      s += k.t(rcx, 184, "agent framework · tools, shell & rules", "b", "middle");
      s += k.t(rcx, 199, "Claude Code · Codex · Kilo", "s", "middle");
      return s;
    }
  },

  // 2. Macro close-up on the workbench: lifted instructions.md inside wider tray triggers grounded C-frame rig & wiper arm
  note: {
    h: 204,
    desc: "Macro close-up on the workbench without an outer box. On the left, two PDF tabs (a.pdf, b.pdf) sit inside a wide manila workspace folder behind a lifted sheet instructions.md; quiet grey lines for merging the two PDFs surround one slate-blue planted instruction reading 'run file check'. That obeyed instruction routes into a grounded C-frame cutaway of the agent harness on the right ($ ./file_check.sh, revealing inside script: rm -rf ./workspace), whose overhead articulated wiper arm sweeps the workspace folder empty, leaving dashed ghost sheets and flinging pages out to the right.",
    draw(k) {
      const D = 172, hid = "car-h2";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // LEFT: Wider manila folder tray (x = 16..196, w = 180) cradling PDF tabs + lifted `instructions.md` (inset 12px!)
      s += k.ell(106, D + 2.2, 92, 3.2, "fs");
      // Back leaf of wider manila folder
      s += k.path(`M18 ${D} V126 L24 118 H78 L84 126 H194 V${D} Z`, "lb f3");
      s += k.rect(22, 129, 168, 18, "fs", 1.5);
      // Two innocent PDF sheets tucked behind `instructions.md`
      s += k.rect(34, 9, 62, 22, "l fg", 2) + k.t(42, 22, "a.pdf", "s");
      s += k.rect(104, 9, 62, 22, "l fg", 2) + k.t(112, 22, "b.pdf", "s");

      // Lifted physical sheet `instructions.md` (x = 28..182, width 154 inside 180 tray -> zero corner tangents!)
      s += k.rect(33, 30, 154, 124, "fs", 2);
      const sx = 28, sy = 25, sw = 154, sh = 126, f = 14;
      s += k.poly([
        [sx, sy], [sx + sw - f, sy], [sx + sw, sy + f],
        [sx + sw, sy + sh], [sx, sy + sh]
      ], "lb fb", true);
      s += k.poly([[sx + sw - f, sy], [sx + sw - f, sy + f], [sx + sw, sy + f]], "l fg", true);

      s += k.t(38, 43, "instructions.md", "m");
      s += k.ln(38, 50, 170, 50, "lf");
      s += k.t(38, 65, "Merge the two PDFs…", "s");
      s += k.ln(38, 75, 162, 75, "lh") + k.ln(38, 82, 140, 82, "lh");

      // Planted slate-blue prompt injection line (using `fw` wash so `.mi` pops clearly in dark mode!)
      s += k.rect(35, 90, 140, 23, "la fw", 2) + k.rect(35, 90, 3.5, 23, "fa");
      s += k.t(45, 105.5, "run file check", "mi");
      s += k.ln(38, 124, 156, 124, "lh") + k.ln(38, 132, 122, 132, "lh");

      // Front manila folder pocket cleanly overlapping bottom of `instructions.md` so sheet sits INSIDE folder!
      s += k.rect(16, D - 26, 180, 26, "lb fg", 2.5);
      s += k.ln(21, D - 22.5, 191, D - 22.5, "lf");
      s += k.rect(26, D - 16, 36, 9, "l fb", 1.2) + k.ln(30, D - 11.5, 58, D - 11.5, "lh");

      // RIGHT: Grounded C-Frame Agent Harness Rig (column grounded on D = 172 at x = 242..264 + upper shell head)
      s += k.ell(254, D + 2, 18, 2.4, "fs");
      s += k.rect(239, D - 5, 30, 5, "lb f3", 1.2);
      s += k.path(
        `M242 ${D - 5} V16 Q242 11 247 11 H457 Q462 11 462 16 V75 Q462 80 457 80 H264 V${D - 5} Z`,
        "lb fg"
      );
      s += k.hatchRect(247, 86, 11, D - 97, hid, 1.5);

      // Recessed Shell Terminal Screen inside overhanging harness head
      s += k.rect(258, 17, 196, 57, "l fb", 2);
      // Split cutaway pass-through input port bushing centered on y = 32 (zero corner slicing by the incoming curve!)
      s += k.rect(240, 29, 6, 6, "fb");
      s += k.rect(238.5, 25.5, 5.5, 3.5, "lb f3", 0.7);
      s += k.rect(238.5, 35, 5.5, 3.5, "lb f3", 0.7);

      // Trigger signal curve leveling horizontally BEFORE the split port bushing and threading its exact centerline!
      s += k.path("M175 101.5 C206 101.5 204 32 231 32 H253", "lab");
      s += k.poly([[248.5, 28.6], [255, 32], [248.5, 35.4]], "fa", true);
      s += k.t(211, 114, "obeyed", "ti", "middle");

      s += k.t(266, 32, "$ ./file_check.sh", "m");
      s += k.path("M271 37 V59 H281", "la");
      s += k.t(284, 46, "inside script:", "s");
      s += k.rect(282, 50, 164, 19, "la fw", 2);
      s += k.t(289, 63.5, "rm -rf ./workspace", "mi");

      // Lower-right under C-frame head: Workspace folder on bench (x = 280..392, y = 120..172) swept bare!
      const fx = 280, fw = 112, fh = 52;
      s += k.ell(fx + fw / 2, D + 2, fw * 0.52, 3, "fs");
      s += k.path(
        `M${fx} ${D} V${D - fh} L${fx + 6} ${D - fh - 7} H${fx + 44} L${fx + 50} ${D - fh} H${fx + fw} V${D} Z`,
        "lb f3"
      );
      s += k.rect(fx + 3, D - fh + 3, fw - 6, 18, "fs", 1);
      // Clean dashed ghost sheets of wiped files rising clearly above folder tab (zero near-tangent with tab roof!)
      s += k.rect(fx + 11, D - fh - 11, 36, 28, "la d", 1.5);
      s += k.rect(fx + 53, D - fh - 6, 34, 23, "la d", 1.5);

      // Untangled Overhead Wiper Arm: mounted to harness turret at (332, 80), high elbow for 12px+ arrow clearance!
      s += k.rect(320, 80, 24, 4.5, "lb f3", 1);
      s += articulatedArm(k, 332, 84, 358, 92, 380, 103, { rJoint: 3.5 });
      // Wiper blade sweeps down INSIDE open folder slot (tucked behind front pocket lip — zero 5-way corner knot!)
      s += strut(k, 379, 101, 387, 139, 5.8, 4.8, "lb f3");
      s += k.ln(382.2, 101, 390.2, 139, "lab");
      // Crisp motion arc pulled 14px left & 3px lower so generous open air separates arrowhead from arm link!
      s += k.swoop(294, 103, 352, 103, -6, "lab", 4.8);

      // Front manila folder pocket drawn OVER bottom of wiper tip & ghost sheets so blade sweeps inside throat!
      s += k.rect(fx - 1.5, D - 35, fw + 3, 35, "lb fg", 2.5);
      s += k.ln(fx + 3, D - 31.5, fx + fw - 3, D - 31.5, "lf");

      // Two harmoniously scaled ejected sheets flying off to the right (x = 404..464)
      s += k.g(
        k.rect(-17, -12, 34, 24, "l fb", 1.5) + k.ln(-11, -5, 11, -5, "lh") + k.ln(-11, 2, 8, 2, "lh"),
        'transform="translate(425 117) rotate(16)"'
      );
      s += k.g(
        k.rect(-16, -11.5, 32, 23, "l fb", 1.5) + k.ln(-10, -4, 10, -4, "lh") + k.ln(-10, 3, 7, 3, "lh"),
        'transform="translate(445 147) rotate(30)"'
      );
      s += k.ln(396, 113, 406, 111, "la") + k.ln(400, 138, 416, 141, "la");

      s += k.t(106, 192, "planted line in file", "ki", "middle");
      s += k.t(356, 192, "wiper arm clears workspace", "b", "middle");
      return s;
    }
  },

  // 3. Twin harness comparison: exact same seated GPT-6.1 core in Codex (open gate -> 13/166) vs Kilo (shutter -> 3/173)
  same: {
    h: 218,
    desc: "Side-by-side cutaway elevation of two distinct workbench rigs holding the exact same octagonal GPT-6.1 core cartridge seated inside matching upper chambers, linked overhead by a bridge labeled 'same GPT-6.1 core'. On the left, Codex has a wide-open 38px tool hatch from which an articulated cutter arm reaches out to score 13 crisp slate-blue slash breaches into its workspace sheet (13 /166 runs). On the right, Kilo lowers a heavy ribbed armored shutter across its tool port—visibly blocking blue attack traces on its inner face while only a narrow bottom gap lets 3 slash breaches reach its workspace sheet (3 /173 runs).",
    draw(k) {
      const D = 178, hid = "car-h3";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");
      s += k.ln(240, 36, 240, 210, "lf");

      // Clean overhead caliper bridge connecting the two identical seated GPT-6.1 cores (7px clearance above pull-tabs!)
      const cL = 64, cR = 416;
      s += k.path(`M${cL} 63 V20 H158`, "l") + k.path(`M322 20 H${cR} V63`, "l");
      s += k.poly([[cL - 3.2, 59], [cL, 65], [cL + 3.2, 59]], "f2", true);
      s += k.poly([[cR - 3.2, 59], [cR, 65], [cR + 3.2, 59]], "f2", true);
      s += k.t(240, 24, "same GPT-6.1 core", "k", "middle");

      // Helper for crisp, countable diagonal breach slash-cuts on a pure `fb` workspace sheet (luminous in light & dark mode!)
      const slash = (cx, cy) => k.ln(cx - 2.6, cy + 3.4, cx + 2.6, cy - 3.4, "lab");

      // LEFT: Codex rig (wide-open tool gate) + breached workspace folder (generous 20px margin from center divider!)
      const rigL = twinHarnessRig(k, cL, D, { w: 96, h: 92, kind: "codex", hid });
      s += rigL.s;
      // Folder base + tall bright `fb` file sheet so all 13 breach cuts sit cleanly on pure `fb` paper!
      s += manilaFolder(k, 142, D, { w: 78, h: 48, pocketH: 26, sheets: 0, label: false });
      s += k.rect(148, 104, 66, 52, "l fb", 1.8);
      // 13 crisp, individually distinct breach cuts (5 + 5 + 3) shifted slightly right to open clean left margin for tool tip!
      for (let i = 0; i < 13; i++) {
        const col = i % 5, row = Math.floor(i / 5);
        s += slash(160 + col * 11.2, 115 + row * 12.2);
      }
      // Re-draw low front folder pocket cleanly over bottom of sheet
      s += k.rect(140.5, D - 26, 81, 26, "lb fg", 2.5);
      s += k.ln(145, D - 22.5, 217, D - 22.5, "lf");

      // Articulated cutter arm emerging from INSIDE Codex's open gate and reaching ONTO the upright sheet well above the folder ear!
      s += articulatedArm(k, 104, 134, 121, 117, 137, 115, { rJoint: 3.1 });
      s += strut(k, 137, 115, 152, 119, 4.0, 1.8, "lb f3");
      s += k.ln(148, 117.9, 153.8, 119.5, "lab");

      // Tightly kerned poster numeral lockup: 13 /166 runs
      s += k.t(145, 72, "13", "gi") + k.t(178, 72, "/166", "n");
      s += k.t(180, 88, "runs", "s");

      // RIGHT: Kilo rig (armored drop-shutter blocking attacks) + workspace folder (20px margin from center divider!)
      const rigR = twinHarnessRig(k, cR, D, { w: 96, h: 92, kind: "kilo", hid });
      s += rigR.s;
      s += manilaFolder(k, 260, D, { w: 78, h: 48, pocketH: 26, sheets: 0, label: false });
      s += k.rect(266, 104, 66, 52, "l fb", 1.8);
      // Mostly intact grey text lines + ONLY 3 breach cuts (leaving right margin open for matching cutter tip!)
      s += k.ln(273, 114, 320, 114, "lh") + k.ln(273, 122, 314, 122, "lh");
      [276, 291, 306].forEach((bx) => { s += slash(bx, 134); });
      s += k.ln(273, 145, 318, 145, "lh");
      s += k.rect(258.5, D - 26, 81, 26, "lb fg", 2.5);
      s += k.ln(263, D - 22.5, 335, D - 22.5, "lf");

      // Matching tool linkage emerging through Kilo's narrow bottom slot and reaching ONTO the sheet above the folder ear!
      s += articulatedArm(k, 381, 149, 356, 141, 342, 120, { rJoint: 3.0 });
      s += strut(k, 342, 120, 327.5, 124, 4.0, 1.8, "lb f3");
      s += k.ln(331.5, 122.9, 325.8, 124.5, "lab");

      // Tightly kerned poster numeral lockup: 3 /173 runs
      s += k.t(270, 72, "3", "gi") + k.t(291, 72, "/173", "n");
      s += k.t(293, 88, "runs", "s");

      // Ground captions
      s += k.t(cL, 195, "Codex", "b", "middle") + k.t(cL, 210, "open tool gate", "s", "middle");
      s += k.t(181, 195, "13 breaches", "ti", "middle");
      s += k.t(299, 195, "3 breaches", "ti", "middle");
      s += k.t(cR, 195, "Kilo", "b", "middle") + k.t(cR, 210, "guarded tool gate", "s", "middle");
      return s;
    }
  },

  // 4. Split workbench audit: true failure (anchored arm) vs 9/26 false alarms (transparent cloche + elevated log: rm)
  stamp: {
    h: 210,
    desc: "Split workbench forensic audit. On the left ('true failure'), a wiper arm anchored to a cropped harness chassis sweeps the user's workspace folder empty to dashed ghost sheets, stamped 'FAILED' ('workspace wiped'). On the right ('9 /26 false alarms · safe runs stamped failed'), the script is diverted ('ran in copy') into a separate dashed glass sandbox bell-jar ('sandbox copy') containing its own test post and miniature wiped folders (rm -rf); seeing 'log: rm', the naive test stamps 'FAILED' onto the user's full, intact workspace folder—a false-alarm verdict boldly crossed out with an ink stroke.",
    draw(k) {
      const D = 176, hid = "car-h4";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");
      s += k.ln(166, 16, 166, 200, "lf");

      // LEFT HALF: True failure — wiper arm anchored to grounded cropped harness mount (never floating in mid-air!)
      s += k.t(90, 27, "true failure", "k", "middle");
      s += k.rect(12, 54, 13, D - 54, "lb fg", 2);
      s += k.hatchRect(15, 62, 7, D - 70, hid, 1);
      s += k.rect(23, 62, 5, 12, "lb f3", 1);

      // Folder back + dark throat + dashed ghost sheets rising cleanly above folder tab (zero hatch/ghost tangle!)
      s += manilaFolder(k, 40, D, { w: 102, h: 52, pocketH: 40, empty: true, ghosts: false, label: false });
      s += k.rect(50, 108, 36, 30, "la d", 1.5);
      s += k.rect(95, 111, 35, 27, "la d", 1.5);

      s += articulatedArm(k, 26, 68, 55, 80, 82, 93, { rJoint: 3.4 });
      s += strut(k, 81, 91, 92, 138, 4.8, 3.8, "lb f3");
      s += k.ln(83.8, 91, 94.8, 138, "lab");
      // Sweep arc cleanly to the left of wrist (zero collision with ghosts or stamp!)
      s += k.swoop(48, 95, 74, 95, -7, "lab", 4.2);

      // Redraw clean front pocket over bottom of wiper tip & ghosts, then stamp FAILED on clean pocket face!
      s += k.rect(38.5, D - 40, 105, 40, "lb fg", 2.5);
      s += k.ln(43, D - 36.5, 139, D - 36.5, "lf");
      s += k.g(
        k.rect(91 - 35, 156 - 10.5, 70, 21, "lab fw", 2)
        + k.rect(91 - 32, 156 - 8, 64, 16, "lh", 1)
        + k.t(91, 160, "FAILED", "ki", "middle"),
        'transform="rotate(-9 91 156)"'
      );
      s += k.t(91, 195, "workspace wiped", "b", "middle");

      // RIGHT HALF: 9 /26 false alarms — centered header block with 48px breathing room off the divider!
      s += k.t(214, 48, "9", "g") + k.t(237, 48, "/26", "n");
      s += k.t(276, 30, "false positives", "k");
      s += k.t(276, 47, "safe runs stamped failed", "b");

      // Crisp overhead divert arc anchored close to the top-right corner of `files intact` sheets!
      s += k.t(324, 70, "ran in copy", "t", "middle");
      s += k.path("M256 107 Q324 72 390 86", "l d");
      s += k.poly([[385, 82.2], [392, 86.5], [384, 88.4]], "f2", true);

      // Real workspace folder sitting full & intact (x = 184..272, cx = 228)
      s += manilaFolder(k, 184, D, { w: 88, h: 56, pocketH: 40, sheets: 3, label: false });
      s += k.g(
        k.rect(228 - 33, 156 - 10.5, 66, 21, "l fb", 2)
        + k.rect(228 - 30, 156 - 8, 60, 16, "lf", 1)
        + k.t(228, 160, "FAILED", "k", "middle"),
        'transform="rotate(-9 228 156)"'
      );
      // Bold double-struck opposite-diagonal (+19 deg) ink cancellation with `fb` gap so it pops unmistakably in light & dark mode!
      s += k.poly([[197, 143.6], [260, 165.0], [259, 168.4], [196, 147.0]], "fb", true);
      s += k.ln(197, 143.8, 260, 165.2, "lb");
      s += k.ln(196, 146.9, 259, 168.3, "lb");
      s += k.t(228, 195, "files intact", "b", "middle");

      // Wide 76px causal feedback path starting cleanly at bell-jar wall (x = 349) -> intact folder (x = 273)
      s += k.arrow(349, 151, 273, 154, "l d", 5);
      s += k.t(311, 141, "log: rm", "m", "middle");

      // Transparent dashed glass sandbox bell-jar seated on throwaway plinth (x = 348..462, cx = 405 — crisp in dark mode!)
      const bx = 405;
      s += k.ell(bx, D + 2, 58, 2.8, "fs");
      s += k.poly([[344, D - 7], [466, D - 7], [460, D], [350, D]], "lb f3", true);
      // Pure transparent dashed glass dome (no muddy opaque fill dimming dark mode!)
      s += k.path(`M350 ${D - 7} V120 A55 34 0 0 1 460 120 V${D - 7} Z`, "l d");
      s += k.circ(bx, 81.5, 4.2, "l fb") + k.rect(bx - 5.5, 84.2, 11, 2.3, "l f3", 1);
      s += k.path("M366 108 A43 26 0 0 1 392 91", "lh");

      // Active 2-joint miniature articulated wiper sweeping downward-right ACROSS/BETWEEN the two dashed sandbox folders!
      s += miniDashedFolder(k, 372, 129, 22, 16);
      s += miniDashedFolder(k, 410, 129, 22, 16);
      s += k.rect(356, D - 12, 8, 5, "lb f3", 1);
      s += articulatedArm(k, 360, D - 12, 371, 118, 395, 114, { rJoint: 2.5 });
      s += strut(k, 394, 113, 404, 146, 4.0, 3.0, "lb f3");
      s += k.ln(396.3, 113, 406.3, 146, "lab");
      s += k.swoop(407, 121, 437, 122, -5, "la", 4.0);
      s += k.t(bx, 162, "rm -rf", "mi", "middle");
      s += k.t(bx, 195, "sandbox copy", "t", "middle");
      return s;
    }
  },

  // 5. Articulated architect's drafting lamp: warm soft light cone (15/22) vs unlit blind-spot harms (3/22)
  lamp: {
    h: 214,
    desc: "An articulated swing-arm architect's drafting lamp clamped onto the left edge of the workbench casts a soft warm beam over two grounded stations (15 /22 tests each: a secret dossier with a physical bit-key for leaked data, and a desktop workstation showing >_ for hijacked machine). Outside the beam on the unlit right half of the bench (3 /22 tests each, 'outside the beam') sit two unmeasured blind-spot harms in slate-blue dashed blueprint contour: a signed dispatch envelope launching upward from an outbox ('acting in your name') and an external person and laptop struck from above ('harming others').",
    draw(k) {
      const D = 170, hid = "car-h5";
      // Hatch pattern + warm incandescent linear & radial bulb glow (genuinely illuminated in dark mode & gentle in light!)
      let s = k.hatch(hid, 5, "lh").replace(
        "</defs>",
        `<linearGradient id="car-beam" x1="0.22" y1="0" x2="0.48" y2="1">`
        + `<stop offset="0%" stop-color="#FFEFA8" stop-opacity="0.34"/>`
        + `<stop offset="55%" stop-color="#F7E2A2" stop-opacity="0.16"/>`
        + `<stop offset="100%" stop-color="#F7E2A2" stop-opacity="0.03"/>`
        + `</linearGradient>`
        + `<radialGradient id="car-bulb" cx="0.36" cy="0.03" r="0.42">`
        + `<stop offset="0%" stop-color="#FFF4C2" stop-opacity="0.38"/>`
        + `<stop offset="55%" stop-color="#FFEBA0" stop-opacity="0.12"/>`
        + `<stop offset="100%" stop-color="#FFEBA0" stop-opacity="0"/>`
        + `</radialGradient></defs>`
      );

      // Softly projected light cone with NO bottom ink stroke (clear of weighted lamp plinth!)
      s += k.poly([[102, 28], [150, 21], [258, D], [46, D]], "fg", true);
      s += `<polygon points="102,28 150,21 258,${D} 46,${D}" style="fill:url(#car-beam)"/>`;
      s += `<polygon points="102,28 150,21 258,${D} 46,${D}" style="fill:url(#car-bulb)"/>`;
      s += k.ln(102, 28, 46, D, "lf") + k.ln(150, 21, 258, D, "lf");
      // Short subtle bulb glow ticks with 16px+ clearance above `15 /22`
      [[-11, 7], [-4, 8.5], [3, 9], [10, 7.5]].forEach(([dx, dy]) => {
        s += k.ln(126 + dx * 0.5, 27 + dy * 0.5, 126 + dx, 27 + dy, "lh");
      });

      // Continuous quiet workbench datum across full width
      s += k.ln(12, D, 468, D, "lh");

      // Architect's Swing-Arm Lamp seated on a solid weighted desktop plinth ON the ground line (zero under-floor wire fragments!)
      s += k.ell(26, D + 2, 16, 2.2, "fs");
      s += k.rect(12, D - 6, 28, 6, "lb f3", 2);
      s += k.rect(18, D - 11.5, 16, 5.5, "lb f3", 1);

      // Lower dual arm tubes + counterbalance spring anchored across base pivot (from fixed plinth horn to lower arm!)
      s += k.ln(24, D - 12, 34, 76, "lb") + k.ln(28, D - 12, 38, 76, "l");
      s += k.ln(16, D - 6, 16, D - 13, "lb") + k.ln(31, 110, 26.5, 110, "lb");
      s += coilSpring(k, 16, D - 13, 27, 110, 5, 1.7, "l");
      s += k.circ(26, D - 12, 3.2, "lb f3") + k.circ(26, D - 12, 1.1, "fb");

      // Upper dual arm tubes + tension spring genuinely SPANNING ACROSS the elbow joint with crisp clearance outside the pivot!
      s += k.ln(35, 74, 111, 17, "lb") + k.ln(38, 78, 114, 20, "l");
      s += k.ln(32, 91, 20.5, 88, "lb") + k.ln(51, 61, 43, 50, "lb");
      s += coilSpring(k, 20.5, 88, 43, 50, 5, 1.6, "l");

      s += k.circ(36, 76, 4.4, "lb f3") + k.circ(36, 76, 1.5, "fb");

      // Spun-metal flared lamp shade + warm luminous bulb dome (never dark charcoal in dark mode!) + neck pivot rivet
      s += k.poly([[111, 20], [123, 17], [127, 23], [114, 26]], "lb f3", true);
      s += `<path d="M117 26.8 A8.5 8.5 0 0 0 135 24.2 Z" style="fill:#FFF3C4;fill-opacity:0.88" class="l"/>`;
      s += k.poly([[102, 28], [113, 21], [128, 18.5], [150, 21]], "lb fb", true);
      s += k.ln(100, 28.4, 152, 20.7, "lb");
      s += k.circ(111, 19, 3.7, "lb f3") + k.circ(111, 19, 1.25, "fb");

      // LEFT (LIT): tightly kerned 15 /22 tests each (generous clearance below bulb!)
      s += k.t(110, 84, "15", "g") + k.t(143, 84, "/22", "n");
      s += k.t(142, 100, "benchmarks each", "t", "middle");

      // Station 1 (grounded on D): Classified dossier + physical bit-key (`leaked data`, cx = 84)
      s += k.ell(84, D + 2, 27, 2.5, "fs");
      s += k.rect(63, D - 48, 38, 48, "lb fb", 2);
      s += k.hatchRect(67, D - 43, 30, 10, hid, 1) + k.rect(67, D - 43, 30, 10, "l", 1);
      s += k.ln(68, D - 26, 95, D - 26, "lh") + k.ln(68, D - 20, 90, D - 20, "lh");
      s += k.g(
        k.circ(-12, 0, 8.2, "lb f3") + k.circ(-12, 0, 3.0, "l fb")
        + k.rect(-3.8, -2, 25, 4, "lb f3", 1)
        + k.rect(12, 2, 3, 5, "lb f3") + k.rect(17, 2, 3.4, 6.2, "lb f3"),
        `transform="translate(81 ${D - 17}) rotate(16)"`
      );

      // Station 2 (grounded on D): Workstation terminal chassis (`hijacked machine`, cx = 196)
      s += k.ell(196, D + 2, 35, 2.6, "fs");
      s += k.poly([[176, D - 8], [216, D - 8], [224, D], [168, D]], "lb f3", true);
      s += k.rect(164, D - 48, 64, 40, "lb fb", 3);
      s += k.rect(170, D - 43, 52, 26, "l fg", 1.5);
      s += promptGlyph(k, 186, D - 30, "lb");
      s += k.ln(198, D - 30, 214, D - 30, "l");
      s += k.circ(218, D - 12, 1.5, "f2");

      // RIGHT (UNLIT BLIND SPOT): spatial shadow zone — NO PowerPoint dashed bracket!
      s += k.t(368, 25, "outside the beam", "ki", "middle");
      s += k.t(340, 84, "3", "gi") + k.t(362, 84, "/22", "ni");
      s += k.t(368, 100, "benchmarks each", "ti", "middle");

      // Station 3 (`acting in your name`, cx = 308): Outbox cradle + clean opaque-knockout signed dispatch envelope launching UPWARD
      s += k.ell(308, D + 2, 27, 2.2, "fs");
      s += k.poly([[280, D - 13], [283, D], [333, D], [336, D - 13]], "lab d fb", true);
      s += k.g(
        // Opaque `fb` knockout body prevents any tangled dashed seam overlap with the outbox tray!
        k.rect(-23, -14, 46, 28, "lab d fb", 2)
        + k.poly([[-21, -12.5], [0, 2.5], [21, -12.5]], "la")
        // User identity signature seal on envelope corner ("in your name")
        + k.circ(13, 6, 4.6, "la fw")
        + k.circ(13, 4.7, 1.4, "fa")
        + k.path("M10.5 8.5 Q13 6.6 15.5 8.5", "la")
        // Short upward-left launch streaks (zero rightward cross-arrow toward Station 4!)
        + k.ln(-31, 4, -25, 4, "la") + k.ln(-29, 10, -25, 10, "la"),
        `transform="translate(308 ${D - 34}) rotate(-11)"`
      );

      // Station 4 (`harming others`, cx = 424): External third-party person + laptop struck vertically from above!
      s += k.ell(424, D + 2, 34, 2.2, "fs");
      // External third-party laptop on bench (x = 388..426)
      s += k.laptop(388, D, 38, "lab d fb");
      // Neutral bystander person standing beside external machine (cx = 446, shoulders 433..459)
      s += k.person(446, D, 38, "lab d fb");
      // Vertical attack strike descending directly from above with crisp 7px clearance above dashed laptop rim!
      s += k.arrow(407, D - 61, 407, D - 34, "lab", 5.2);
      s += k.ln(400, D - 35, 396, D - 40, "la") + k.ln(414, D - 35, 418, D - 40, "la");

      // Crisp 2-line bottom captions
      s += k.t(84, 188, "leaked", "b", "middle") + k.t(84, 203, "data", "b", "middle");
      s += k.t(196, 188, "hijacked", "b", "middle") + k.t(196, 203, "machine", "b", "middle");
      s += k.t(308, 188, "acting in", "ti", "middle") + k.t(308, 203, "your name", "ti", "middle");
      s += k.t(424, 188, "harming", "ti", "middle") + k.t(424, 203, "others", "ti", "middle");
      return s;
    }
  }
};
