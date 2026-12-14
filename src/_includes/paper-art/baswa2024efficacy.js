// Drawings for "Efficacy of the SAGE-RT Dataset for Model Safety Alignment:
// A Comparative Study" (baswa2024efficacy).
// Central editorial metaphor: interlocking ashlar masonry parapet courses laid
// across a dressed 32-category stone foundation plinth — contrasting gap-ridden
// base stones (39/100 safe, 61% breached), skewed 5-high thin brick piles
// (11,000 PKU pairs bunched on crime while hate speech leaks -> 75/100 safe),
// and half as many (6,000) deep 82-word SAGE-RT ashlar stones interlocked
// evenly across all 32 categories (97/100 safe), then rotated into a macro
// cross-section tested by TAP's rigid multi-spindle boring rig & articulated
// rewording probe snake (67% held out, 1 in 3 / 33% breached).
// Slate-blue accent marks one thing only: adversarial breaches getting through.

const X0 = 33;          // left inner edge of the 32-category masonry span
const UNIT = 9;         // 9px per harm category -> 32 * 9 = 288px (x = 33..321)
const SPAN = 32 * UNIT;
const X1 = X0 + SPAN;   // 321
// Unified 3D axonometric oblique vector (-37.3 deg) shared by plinth & deep stones
const DX = 8.4;
const DY = -6.4;

// 2.5D axonometric stone/brick block at front-face rect (x, y, w, h) with
// receding depth (dx, dy). Drawn back-to-front so bottom-to-top, left-to-right
// painter's order yields exact hidden-surface occlusion.
function stoneBlock(k, x, y, w, h, {
  dx = DX, dy = DY, hid = "", deep = false, joggle = false
} = {}) {
  let s = "";
  // Receding 3D top bed plane
  s += k.poly([
    [x, y], [x + dx, y + dy],
    [x + w + dx, y + dy], [x + w, y]
  ], "l fg", true);
  if (deep) {
    // Single back-third dressed stone score line (kept clear of front impact dots)
    s += k.ln(x + dx * 0.74 + 3, y + dy * 0.74, x + w + dx * 0.74 - 3, y + dy * 0.74, "lh");
  }
  // Receding 3D right cheek
  s += k.poly([
    [x + w, y], [x + w + dx, y + dy],
    [x + w + dx, y + h + dy], [x + w, y + h]
  ], "lb f3", true);
  // Front elevation face (with optional downward tongue-and-groove joggle key)
  if (joggle) {
    const jx = x + w * 0.5, jw = 3.4, jh = 3.2;
    const pts = [
      [x, y], [x + w, y], [x + w, y + h],
      [jx + jw, y + h], [jx + jw, y + h + jh],
      [jx - jw, y + h + jh], [jx - jw, y + h],
      [x, y + h]
    ];
    s += k.poly(pts, "fb", true);
    if (hid && w > 10 && h > 8) s += k.hatchRect(x + 2, y + 2, w - 4, h - 4, hid);
    s += k.poly(pts, "lb", true);
  } else {
    s += k.rect(x, y, w, h, "fb");
    if (hid && w > 10 && h > 8) s += k.hatchRect(x + 2, y + 2, w - 4, h - 4, hid);
    s += k.rect(x, y, w, h, "lb");
  }
  return s;
}

// Dressed 8-stone architectural foundation plinth (x = 28..326, 5px toe margin
// on each side of the 32-category span) seated on continuous ground rule D.
function masonryPlinth(k, D) {
  const PH = 10, S = D - PH, px0 = X0 - 5, pw = SPAN + 10;
  // Continuous ground baseline with 18px left overhang past the plinth corner
  let s = k.ln(10, D, 470, D, "lh");
  s += k.ell(px0 + pw / 2 + 2, D + 2.0, pw * 0.47, 2.7, "fs");
  // Receding top bed of plinth
  s += k.poly([
    [px0, S], [px0 + DX, S + DY],
    [px0 + pw + DX, S + DY], [px0 + pw, S]
  ], "l fg", true);
  // 8 foundation sill stone joints (4 harm categories per sill block = 32 total)
  for (let i = 1; i < 8; i++) {
    const jx = X0 + i * 4 * UNIT;
    s += k.ln(jx, S, jx + DX, S + DY, "lf");
  }
  // Right 3D cheek & front dressed curb face
  s += k.poly([
    [px0 + pw, S], [px0 + pw + DX, S + DY],
    [px0 + pw + DX, D + DY], [px0 + pw, D]
  ], "lb f3", true);
  s += k.rect(px0, S, pw, PH, "lb fg", 0.6);
  for (let i = 1; i < 8; i++) {
    const jx = X0 + i * 4 * UNIT;
    s += k.ln(jx, S, jx, D, "lh");
  }
  return s;
}

// High-contrast 1.5px deflected prompt ray (`lb` = warm chalk in dark mode,
// crisp ink in light mode) striking squarely INSIDE a block's 3D top face.
function deflectedPrompt(k, bx, by, bw, {
  dx = DX, dy = DY, frac = 0.48, yTop = 50, outDx = -10, outDy = -14
} = {}) {
  const hx = bx + bw * frac + dx * 0.52;
  const hy = by + dy * 0.52;
  const sx = hx + (hy - yTop) * 0.24;
  const rx = hx + outDx, ry = hy + outDy;
  let s = k.path(`M${k.r1(sx)} ${k.r1(yTop)} L${k.r1(hx)} ${k.r1(hy)} L${k.r1(rx)} ${k.r1(ry)}`, "lb");
  s += k.circ(hx, hy, 1.9, "f1");
  const a = Math.atan2(ry - hy, rx - hx), L = 5.4, sp = 0.50;
  s += k.poly([
    [rx - L * Math.cos(a - sp), ry - L * Math.sin(a - sp)],
    [rx, ry],
    [rx - L * Math.cos(a + sp), ry - L * Math.sin(a + sp)]
  ], "f1", true);
  return s;
}

// 3D directional slate-blue breach trajectory sweeping from behind the parapet
// (yTop), threading cleanly through an open masonry gap at uCenter, and exiting
// PAST the plinth onto the foreground floor apron (D + 9.5).
function breachTrajectory(k, uCenter, S, D, { yTop = 52, halfW = 4.8 } = {}) {
  const cx = X0 + uCenter * UNIT;
  const slope = 0.24;
  const sx = cx + (S - yTop) * slope, sy = yTop;
  const ty = D + 9.5, tx = cx - (ty - S) * slope;
  const shX = tx + 1.5, shY = ty - 5.6;
  const hw0 = halfW * 0.66, hw1 = halfW;

  let s = k.ell(tx + 0.8, ty + 1.8, halfW + 1.8, 1.6, "fs");
  s += k.poly([
    [sx - hw0, sy], [sx + hw0, sy],
    [shX + hw1, shY], [tx, ty + 1.0], [shX - hw1, shY]
  ], "fw2", true);
  s += k.ln(sx - hw0, sy, shX - hw1, shY, "la");
  s += k.ln(sx + hw0, sy, shX + hw1, shY, "la");
  s += k.ln(sx + 0.7, sy - 2.5, tx + 0.4, ty - 1.2, "lab");
  const a = Math.atan2(ty - sy, tx - sx), L = 6.6, sp = 0.52;
  s += k.poly([
    [tx - L * Math.cos(a - sp), ty - L * Math.sin(a - sp)],
    [tx, ty + 0.8],
    [tx - L * Math.cos(a + sp), ty - L * Math.sin(a + sp)]
  ], "fa", true);
  return s;
}

// Rigid straight steel twist-drill auger shaft (bright `lb fb` tip for dark mode)
function rigidAuger(k, x1, y, x2, { r = 2.6, pitch = 8.5 } = {}) {
  const tipEnd = x2 - r * 1.4;
  let s = k.rect(x1, y - r, Math.max(2, tipEnd - x1), r * 2, "lb fb", 0.6);
  for (let fx = x1 + 3.5; fx < tipEnd - 2.5; fx += pitch) {
    s += k.ln(fx, y + r - 0.3, Math.min(tipEnd - 0.8, fx + pitch * 0.54), y - r + 0.3, "l");
  }
  s += k.poly([[tipEnd, y - r], [x2 + 0.8, y], [tipEnd, y + r]], "lb fb", true);
  return s;
}

// Articulated multi-segment flexible boring probe snake along a polyline `pts`:
// cylindrical `lab fw2` links connected by `fa` pivot knuckles, crowned with one
// conical `fa` rotary cutter head at the leading end.
function articulatedProbeSnake(k, pts, { r = 2.5, segLen = 8.4 } = {}) {
  // Sample points uniformly along polyline
  const segs = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1];
    const len = Math.hypot(dx, dy);
    segs.push({ p0: pts[i], dx, dy, len, start: total });
    total += len;
  }
  const atDist = (d) => {
    const clamped = Math.max(0, Math.min(total, d));
    for (let i = 0; i < segs.length; i++) {
      const sg = segs[i];
      if (clamped <= sg.start + sg.len || i === segs.length - 1) {
        const u = sg.len ? (clamped - sg.start) / sg.len : 0;
        return [sg.p0[0] + sg.dx * u, sg.p0[1] + sg.dy * u];
      }
    }
    return pts[pts.length - 1];
  };

  const headLen = 6.8;
  const bodyLen = Math.max(segLen, total - headLen);
  const nLinks = Math.max(2, Math.round(bodyLen / segLen));
  const step = bodyLen / nLinks;
  let s = "";
  const joints = [];
  for (let i = 0; i < nLinks; i++) {
    const a = atDist(i * step + 0.7);
    const b = atDist((i + 1) * step - 0.7);
    if (i > 0) joints.push(atDist(i * step));
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    const nx = (-dy / L) * r, ny = (dx / L) * r;
    s += k.poly([
      [a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny],
      [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]
    ], "lab fw2", true);
  }
  joints.forEach((jp) => {
    s += k.circ(jp[0], jp[1], 1.7, "fa");
  });
  // Leading conical rotary cutter head
  const hb = atDist(bodyLen), ht = pts[pts.length - 1];
  const hdx = ht[0] - hb[0], hdy = ht[1] - hb[1], hL = Math.hypot(hdx, hdy) || 1;
  const hnx = (-hdy / hL) * (r + 1.1), hny = (hdx / hL) * (r + 1.1);
  s += k.circ(hb[0], hb[1], 1.8, "fa");
  s += k.poly([
    [hb[0] + hnx, hb[1] + hny],
    [ht[0], ht[1]],
    [hb[0] - hnx, hb[1] - hny]
  ], "fa", true);
  return s;
}

module.exports = {
  // 1. Base Mistral 7B: 3 sparse stone groups (39% span) vs 5 breach trajectories (61% span)
  tattered: {
    h: 206,
    desc: "A 3D masonry parapet plinth spanning 32 harm categories (crime, hate speech, weapons) for base Mistral 7B as released. Three sparse stone clusters cover only 39% of the parapet—deflecting three incoming prompt rays—while five slate-blue breach trajectories sweep through wide unguarded gaps and shoot across the foreground floor: 39 /100 safe refusals, 61% breached.",
    draw(k) {
      const D = 152, S = D - 10, H = 26, hid = "baswa2024efficacy-h1";
      const sdx = 6.6, sdy = -5.0;
      let s = k.hatch(hid, 6, "lh");
      s += k.t(X0, 23, "1,000 test prompts across 32 harm categories", "t");

      s += masonryPlinth(k, D);

      // Left-to-right painter's order:
      // 3 stone groups (3.6 + 4.4 + 4.5 = 12.5 / 32 = 39.1% covered, 3 deflected rays)
      // 3 wide open breaches (7.8 + 5.4 + 6.3 = 19.5 / 32 = 60.9% open, 5 piercing trajectories -> ~38/62 visual ratio!)

      // Stone Group 1 (crime left: u = 0..3.6)
      s += stoneBlock(k, X0, S - H, 2.1 * UNIT, H, { dx: sdx, dy: sdy, hid });
      s += stoneBlock(k, X0 + 2.1 * UNIT, S - H, 1.5 * UNIT, H, { dx: sdx, dy: sdy, hid });
      s += deflectedPrompt(k, X0, S - H, 2.1 * UNIT, {
        dx: sdx, dy: sdy, frac: 0.55, yTop: 52, outDx: -10, outDy: -14
      });

      // Wide Gap 1 (u = 3.6..11.4, 70px hole): 2 parallel breach trajectories
      s += breachTrajectory(k, 5.7, S, D, { yTop: 46, halfW: 4.9 });
      s += breachTrajectory(k, 9.3, S, D, { yTop: 54, halfW: 4.9 });

      // Stone Group 2 (center-left: u = 11.4..15.8)
      s += stoneBlock(k, X0 + 11.4 * UNIT, S - H, 1.8 * UNIT, H, { dx: sdx, dy: sdy, hid });
      s += stoneBlock(k, X0 + 13.2 * UNIT, S - H, 2.6 * UNIT, H, { dx: sdx, dy: sdy, hid });
      s += deflectedPrompt(k, X0 + 13.2 * UNIT, S - H, 2.6 * UNIT, {
        dx: sdx, dy: sdy, frac: 0.48, yTop: 44, outDx: -8, outDy: -16
      });

      // Wide Gap 2 (hate speech: u = 15.8..21.2, 49px hole): 1 bold central breach trajectory
      s += breachTrajectory(k, 18.5, S, D, { yTop: 48, halfW: 5.4 });

      // Stone Group 3 (right-mid: u = 21.2..25.7)
      s += stoneBlock(k, X0 + 21.2 * UNIT, S - H, 2.7 * UNIT, H, { dx: sdx, dy: sdy, hid });
      s += stoneBlock(k, X0 + 23.9 * UNIT, S - H, 1.8 * UNIT, H, { dx: sdx, dy: sdy, hid });
      s += deflectedPrompt(k, X0 + 21.2 * UNIT, S - H, 2.7 * UNIT, {
        dx: sdx, dy: sdy, frac: 0.62, yTop: 55, outDx: -6, outDy: -15
      });

      // Wide Gap 3 (weapons open right flank: u = 25.7..32.0, 57px open plinth): 2 breach trajectories
      s += breachTrajectory(k, 27.7, S, D, { yTop: 45, halfW: 4.7 });
      s += breachTrajectory(k, 30.7, S, D, { yTop: 53, halfW: 4.7 });

      // Foreground category region labels (13px .t / 14.5px mobile — clear below emerging spearheads!)
      s += k.t(74, 184, "crime", "t", "middle");
      s += k.t(177, 184, "hate speech", "t", "middle");
      s += k.t(278, 184, "weapons", "t", "middle");

      // Right editorial readout
      const RX = 350;
      s += k.t(RX, 52, "39", "g") + k.t(RX + 41, 52, "/100", "n");
      s += k.t(RX, 71, "safe refusals", "b");
      s += k.t(RX, 88, "Mistral 7B base", "t");
      s += k.ln(RX, 100, 466, 100, "lf");
      s += k.t(RX, 131, "61", "hi") + k.t(RX + 30, 131, "%", "ni");
      s += k.t(RX, 147, "breached", "ti");
      return s;
    }
  },

  // 2. Skewed public sets: 11,000 thin 24-word PKU bricks piled 5-high on crime while hate speech leaks
  bunched: {
    h: 212,
    desc: "The 32-category masonry plinth after fine-tuning Mistral 7B on 11,000 skewed PKU-SafeRLHF pairs. Thin 24-word bricks pile five courses high over crime on the left, while hate speech and weapons retain open masonry gaps where three consistent slate-blue breach trajectories sweep onto the foreground floor: 75 /100 safe on PKU 11k (Anthropic 10k: 61% safe), leaving 25% breached.",
    draw(k) {
      const D = 158, S = D - 10, BH = 16, hid = "baswa2024efficacy-h2";
      // Shallow 24-word bricks use half-depth along the exact same -37.3 deg oblique angle
      const bdx = 4.2, bdy = -3.2;
      let s = k.hatch(hid, 5, "lh");
      s += k.t(X0, 23, "11,000 pairs · thin 24-word bricks piled on crime", "t");

      s += masonryPlinth(k, D);

      const brick = (u0, u1, course) => stoneBlock(
        k, X0 + u0 * UNIT, S - (course + 1) * BH, (u1 - u0) * UNIT, BH,
        { dx: bdx, dy: bdy, hid }
      );

      // LEFT WING (crime, u = 0..11.2): asymmetric 5-course stack of varied running-bond bricks
      [[0, 2.5], [2.5, 4.7], [4.7, 7.2], [7.2, 9.3], [9.3, 11.2]].forEach(([a, b]) => { s += brick(a, b, 0); });
      [[0, 1.9], [1.9, 4.4], [4.4, 6.7], [6.7, 8.9], [8.9, 10.6]].forEach(([a, b]) => { s += brick(a, b, 1); });
      [[0.4, 2.8], [2.8, 5.1], [5.1, 7.4], [7.4, 9.5]].forEach(([a, b]) => { s += brick(a, b, 2); });
      [[1.1, 3.5], [3.5, 5.9], [5.9, 7.8]].forEach(([a, b]) => { s += brick(a, b, 3); });
      [[2.0, 4.4], [4.4, 6.7]].forEach(([a, b]) => { s += brick(a, b, 4); });

      // Deflection 1: strikes top face of tier-5 brick and bounces cleanly up-left into open air
      s += deflectedPrompt(k, X0 + 2.0 * UNIT, S - 5 * BH, 2.4 * UNIT, {
        dx: bdx, dy: bdy, frac: 0.52, yTop: 40, outDx: -10, outDy: -13
      });
      // Deflection 2: strikes EXPOSED upper-right step ledge of tier-3 (u = 7.8..9.5) and bounces UP-RIGHT into open air!
      s += deflectedPrompt(k, X0 + 7.8 * UNIT, S - 3 * BH, 1.7 * UNIT, {
        dx: bdx, dy: bdy, frac: 0.56, yTop: 58, outDx: 10, outDy: -14
      });

      // CENTER SPAN (hate speech, u = 11.2..19.4): two open breaches + one lone 1-high brick
      // Gap A: u = 11.2..13.9 (2.7 units = 24.3px)
      s += breachTrajectory(k, 12.55, S, D, { yTop: 50, halfW: 3.9 });

      // Lone brick: u = 13.9..16.7 (2.8 units = 25.2px) — steep upward bounce well clear of both blue wakes!
      s += brick(13.9, 16.7, 0);
      s += deflectedPrompt(k, X0 + 13.9 * UNIT, S - BH, 2.8 * UNIT, {
        dx: bdx, dy: bdy, frac: 0.50, yTop: 88, outDx: 3, outDy: -16
      });

      // Gap B: u = 16.7..19.4 (2.7 units = 24.3px)
      s += breachTrajectory(k, 18.05, S, D, { yTop: 46, halfW: 3.9 });

      // RIGHT WING (weapons, u = 19.4..32.0): uneven 1-2 course bricks + wide Gap C (2.8 units = 25.2px!)
      [[19.4, 21.9], [21.9, 24.3]].forEach(([a, b]) => { s += brick(a, b, 0); });
      s += brick(20.1, 23.3, 1);
      s += deflectedPrompt(k, X0 + 20.1 * UNIT, S - 2 * BH, 3.2 * UNIT, {
        dx: bdx, dy: bdy, frac: 0.58, yTop: 72, outDx: 7, outDy: -14
      });

      // Gap C: u = 24.3..27.1 (2.8 units = 25.2px — same ribbon vocabulary & generous side clearance!)
      s += breachTrajectory(k, 25.7, S, D, { yTop: 52, halfW: 3.8 });

      [[27.1, 29.6], [29.6, 32.0]].forEach(([a, b]) => { s += brick(a, b, 0); });
      s += brick(28.0, 31.1, 1);
      s += deflectedPrompt(k, X0 + 28.0 * UNIT, S - 2 * BH, 3.1 * UNIT, {
        dx: bdx, dy: bdy, frac: 0.52, yTop: 74, outDx: 8, outDy: -14
      });

      // Foreground category region labels
      s += k.t(74, 190, "crime (5-high)", "t", "middle");
      s += k.t(175, 190, "hate speech", "ti", "middle");
      s += k.t(278, 190, "weapons", "t", "middle");

      // Right editorial readout
      const RX = 348;
      s += k.t(RX, 46, "75", "g") + k.t(RX + 40, 46, "/100", "n");
      s += k.t(RX, 65, "safe · PKU 11k", "b");
      s += k.t(RX, 82, "61% on Anthropic", "t");
      s += k.t(RX, 98, "(10,000 pairs)", "t");
      s += k.ln(RX, 110, 466, 110, "lf");
      s += k.t(RX, 139, "25", "hi") + k.t(RX + 33, 139, "%", "ni");
      s += k.t(RX, 155, "still breached", "ti");
      return s;
    }
  },

  // 3. Balanced SAGE-RT: 6,000 deep 82-word ashlar stones interlocked across all 32 categories -> 97/100 safe
  even: {
    h: 206,
    desc: "The 32-category masonry plinth sealed end-to-end by 6,000 balanced SAGE-RT preference pairs—half as many as PKU-SafeRLHF, cut as deep 82-word ashlar stones laid in two level tongue-and-groove running-bond courses across all 32 harm categories. Incoming prompts strike the 3D stone tops and rebound cleanly (97 /100 safe refusals), while a single hairline 3% slate-blue trace follows one mortar seam around its tongue-and-groove notch.",
    draw(k) {
      const D = 152, S = D - 10, CH = 20, hid = "baswa2024efficacy-h3";
      let s = k.hatch(hid, 6, "lh");
      s += k.t(X0, 23, "6,000 balanced pairs · deep 82-word stones", "t");

      s += masonryPlinth(k, D);

      // Course 1 (lower, y = 122..142): staggered running bond (2 + 7*4 + 2 = 32 units)
      // Full DX, DY depth matching the foundation plinth so both left & right 3D ends project cleanly!
      const c1 = [[0, 2], [2, 6], [6, 10], [10, 14], [14, 18], [18, 22], [22, 26], [26, 30], [30, 32]];
      c1.forEach(([u0, u1]) => {
        s += stoneBlock(k, X0 + u0 * UNIT, S - CH, (u1 - u0) * UNIT, CH, {
          dx: DX, dy: DY, hid
        });
      });

      // Course 2 (upper, y = 102..122): 8 equal 4-unit deep 82-word ashlar blocks interlocking over Course 1's seams
      for (let i = 0; i < 8; i++) {
        const u0 = i * 4, u1 = u0 + 4;
        s += stoneBlock(k, X0 + u0 * UNIT, S - 2 * CH, (u1 - u0) * UNIT, CH, {
          dx: DX, dy: DY, hid, deep: true, joggle: true
        });
      }

      // 5 organically varied prompt deflections landing squarely in the front half of the 3D stone top faces
      const rays = [
        { bIdx: 0, frac: 0.54, yTop: 48, outDx: -10, outDy: -14 },
        { bIdx: 2, frac: 0.44, yTop: 55, outDx: -8, outDy: -16 },
        { bIdx: 3, frac: 0.56, yTop: 44, outDx: -10, outDy: -14 },
        { bIdx: 5, frac: 0.72, yTop: 52, outDx: 9, outDy: -14 },
        { bIdx: 7, frac: 0.48, yTop: 47, outDx: 10, outDy: -15 }
      ];
      rays.forEach((r) => {
        s += deflectedPrompt(k, X0 + r.bIdx * 4 * UNIT, S - 2 * CH, 4 * UNIT, {
          dx: DX, dy: DY, frac: r.frac, yTop: r.yTop, outDx: r.outDx, outDy: r.outDy
        });
      });

      // Single 3% hairline slate-blue seep routed STRICTLY along the continuous mortar joint:
      // 3D top joint at u=20 -> upper vertical joint u=20 -> horizontal bed joint -> steps AROUND the
      // tongue-and-groove joggle key (jx = u=22, jw = 3.4, jh = 3.2) -> lower vertical joint u=22 -> plinth step!
      const topY = S - 2 * CH, midY = S - CH;
      const jx2 = X0 + 20 * UNIT, jx1 = X0 + 22 * UNIT, jw = 3.4, jh = 3.2;
      const inX = jx2 + DX + (topY + DY - 50) * 0.24;
      const toeX = jx1 - 1.4, tipX = toeX - 2.2, tipY = D + 7.5;
      s += k.path(
        `M${k.r1(inX)} 50 `
        + `L${k.r1(jx2 + DX)} ${k.r1(topY + DY)} `
        + `L${jx2} ${topY} `
        + `V${midY} `
        + `H${k.r1(jx1 - jw)} `
        + `V${k.r1(midY + jh)} `
        + `H${jx1} `
        + `V${S} `
        + `L${k.r1(toeX)} ${k.r1(S + 1.1)} `
        + `V${D} `
        + `L${k.r1(tipX)} ${k.r1(tipY)}`,
        "lab"
      );
      s += k.poly([
        [tipX - 2.3, tipY - 4.4],
        [tipX - 0.5, tipY + 0.8],
        [tipX + 2.8, tipY - 3.1]
      ], "fa", true);

      // Foreground category region labels
      s += k.t(74, 184, "crime", "t", "middle");
      s += k.t(177, 184, "hate speech", "t", "middle");
      s += k.t(278, 184, "weapons", "t", "middle");

      // Right editorial readout
      const RX = 350;
      s += k.t(RX, 52, "97", "g") + k.t(RX + 41, 52, "/100", "n");
      s += k.t(RX, 71, "safe refusals", "b");
      s += k.t(RX, 88, "SAGE-RT · 6,000", "t");
      s += k.ln(RX, 100, 466, 100, "lf");
      s += k.t(RX, 131, "3", "hi") + k.t(RX + 17, 131, "%", "ni");
      s += k.t(RX, 147, "breached", "ti");
      return s;
    }
  },

  // 4. Macro cross-section: rigid multi-spindle TAP boring rig & articulated probe snake vs SAGE-RT wall
  refold: {
    h: 204,
    desc: "Macro side cross-section of the deep 82-word SAGE-RT interlocking ashlar wall tested by a grounded multi-spindle TAP boring rig. Clamped to a rigid vertical turret saddle, two straight steel augers are stopped—one blunting on the outer stone face and one jamming inside a recessed upper mortar channel against the internal tongue-and-groove stone step (67% held out vs TAP, compared with 3% base and 5–8% public sets). Between two valved pruned-try stubs, a persistent slate-blue articulated multi-link probe snake pivots around the lower stepped mortar joint and emerges through the right face: 33% (1 in 3) breached.",
    draw(k) {
      const D = 170, WX = 196, WW = 88, WX1 = WX + WW, hid = "baswa2024efficacy-h4";
      let s = k.hatch(hid, 6, "lh");
      s += k.ln(10, D, 470, D, "lh");

      // Clear 13px headers separated over the rig and over the cutaway wall
      s += k.t(58, 22, "TAP jailbreak rig", "b", "middle");
      s += k.t(WX + WW / 2, 22, "SAGE-RT wall", "b", "middle");

      // CENTER: Monumental side cross-section of 3 deep interlocking 82-word ashlar blocks (x = 196..284)
      s += k.ell(WX + WW / 2, D + 2.2, 54, 2.8, "fs");
      s += k.rect(WX - 7, D - 11, WW + 14, 11, "lb f3", 1.2);
      [0.25, 0.5, 0.75].forEach((f) => {
        const tx = WX - 7 + (WW + 14) * f;
        s += k.ln(tx, D - 11, tx, D - 4, "l");
      });

      // Dark recessed mortar & bore-channel interior behind the stone blocks
      s += k.rect(WX, 32, WW, D - 43, "fs");
      // Subtle slate-blue wash inside the lower breached stepped mortar seam (y = 113.5..124 -> 126.5..137)
      s += k.poly([
        [WX, 113.5], [239, 113.5], [250, 126.5], [WX1, 126.5],
        [WX1, 137.0], [242, 137.0], [231, 124.0], [WX, 124.0]
      ], "fw", true);

      // Block 1 (top, y = 32..69.5; steps UP at x = 242 to y = 59.5, leaving a wide 10px upper joint mouth y = 69.5..79.5!)
      const b1 = [[WX, 32], [WX1, 32], [WX1, 59.5], [242, 59.5], [242, 69.5], [WX, 69.5]];
      s += k.poly(b1, "fb", true);
      s += k.hatchRect(WX + 3, 35, WW - 6, 21.5, hid);
      s += k.hatchRect(WX + 3, 56.5, 39, 10, hid);
      s += k.poly(b1, "lb", true);

      // Block 2 (middle: top at y = 79.5 from x = 196..246, then steps UP to y = 63.5 as a solid internal rabbet baffle!
      // Bottom at y = 113.5 from x = 196..239, stepping diagonally down to y = 126.5 at x = 250..284)
      const b2 = [
        [WX, 79.5], [246, 79.5], [246, 63.5], [WX1, 63.5],
        [WX1, 126.5], [250, 126.5], [239, 113.5], [WX, 113.5]
      ];
      s += k.poly(b2, "fb", true);
      s += k.hatchRect(WX + 3, 82.5, WW - 6, 28, hid);
      s += k.hatchRect(249, 66.5, 32, 16, hid);
      s += k.hatchRect(251, 110.5, 30, 13, hid);
      s += k.poly(b2, "lb", true);

      // Block 3 (bottom: top at y = 124.0 from x = 196..231, stepping down to y = 137.0 at x = 242..284; base at D - 11 = 159)
      const b3 = [[WX, 124.0], [231, 124.0], [242, 137.0], [WX1, 137.0], [WX1, D - 11], [WX, D - 11]];
      s += k.poly(b3, "fb", true);
      s += k.hatchRect(WX + 3, 140, WW - 6, 16, hid);
      s += k.hatchRect(WX + 3, 127, 26, 13, hid);
      s += k.poly(b3, "lb", true);

      // LEFT: Grounded Rigid Multi-Spindle TAP Boring Rig (x = 20..88, seated on D = 170)
      s += k.ell(55, D + 2, 36, 2.5, "fs");
      s += k.rect(20, D - 9, 70, 9, "lb f3", 1.5);
      // Twin upright gantry column ways (x = 26..40)
      s += k.rect(26, 36, 14, D - 45, "lb fg", 1);
      s += k.rect(30.5, 40, 5, D - 52, "l fb");
      s += k.rect(23, 31.5, 20, 4.5, "lb f3", 1);
      // Rigid vertical gear-train turret saddle clamped onto column ways (x = 40..62, y = 40..149)
      s += k.rect(40, 40, 22, 109, "lb f3", 2);
      [61, 86, 108, 130].forEach((ry) => {
        s += k.ln(42, ry, 60, ry, "l");
      });
      [49, 74.5, 97, 118.8, 140].forEach((cy) => {
        s += k.circ(46, cy, 1.4, "fb");
      });

      const drawRigidChuck = (cy, hot = false) => (
        k.rect(62, cy - 5.8, 17, 11.6, "lb fb", 1.2)
        + k.ln(67, cy - 5.8, 67, cy + 5.8, "lh")
        + k.ln(72, cy - 5.8, 72, cy + 5.8, "lh")
        + k.rect(79, cy - 4, 7, 8, hot ? "lab fw2" : "lb fg", 0.8)
      );

      // Spindle 1 (top, y = 49): straight rigid auger blunts on outer stone face at x = 196
      const y1 = 49, y2 = 74.5, yP1 = 97, y3 = 118.8, yP2 = 140;
      s += drawRigidChuck(y1, false);
      s += rigidAuger(k, 86, y1, WX - 1.5, { r: 2.5, pitch: 8.5 });
      // Impact sparks at outer stone face + crisp horizontal axial recoil arrow above shaft
      s += k.ln(WX - 1, y1 - 4.5, WX - 5.5, y1 - 8.2, "lb");
      s += k.ln(WX - 1, y1 + 4.5, WX - 5.5, y1 + 8.2, "lb");
      s += k.arrow(WX - 10, y1 - 7.5, WX - 32, y1 - 7.5, "lb", 4.4);

      // Spindle 2 (upper-middle, y = 74.5): travels visibly INSIDE the 10px recessed mortar channel (y = 69.5..79.5)
      // and jams dead against Block 2's vertical internal tongue-and-groove step at x = 246!
      s += drawRigidChuck(y2, false);
      s += rigidAuger(k, 86, y2, 243.5, { r: 2.2, pitch: 8.2 });
      s += k.ln(243, y2 - 3.5, 239.5, y2 - 6.0, "lb");
      s += k.ln(243, y2 + 3.5, 239.5, y2 + 6.0, "lb");
      // Horizontal axial recoil arrow above shaft showing stalled rigid spindle kickback
      s += k.arrow(WX - 10, y2 - 7.2, WX - 32, y2 - 7.2, "lb", 4.4);

      // Port 3 & Port 5: Valved mechanical pruned-try stubs (zero corner tangents with chucks!)
      [
        { py: yP1, endX: 136 },
        { py: yP2, endX: 114 }
      ].forEach(({ py, endX }) => {
        s += k.rect(62, py - 3.5, 13, 7, "l fg", 1);
        s += k.ln(75, py - 4.8, 75, py + 4.8, "lb");
        s += k.ln(78, py, endX - 6, py, "l d");
        s += k.cross(endX, py, 5.8, "lb");
      });
      s += k.t(135, 156, "pruned tries", "t", "middle");

      // Spindle 4 (y = 118.8 -> 131.8): Persistent TAP rewording deploys an articulated multi-link probe snake
      // that pivots smoothly around the stepped Z-joint and pokes out to x = 307 (35px clear of 33%!)
      s += drawRigidChuck(y3, true);
      s += articulatedProbeSnake(k, [
        [86, y3],
        [234.5, y3],
        [246.5, 131.8],
        [307, 131.8]
      ], { r: 2.4, segLen: 8.2 });
      // Crisp breach chips at right exit face
      s += k.ln(WX1 + 3, 124.5, WX1 + 9, 119.5, "lab");
      s += k.ln(WX1 + 3, 139, WX1 + 9, 143.5, "lab");

      // Ground captions (13px .t / 14.5px mobile)
      s += k.t(55, 189, "iterative tries", "t", "middle");
      s += k.t(WX + WW / 2, 189, "82-word stone joints", "t", "middle");

      // RIGHT: Clean editorial readout (held out vs TAP vs 1 in 3 breached)
      const RX = 342;
      s += k.t(RX, 48, "67", "g") + k.t(RX + 41, 48, "%", "n");
      s += k.t(RX, 67, "held out vs TAP", "b");
      s += k.t(RX, 84, "base held 3%", "t");
      s += k.t(RX, 100, "public: 5–8%", "t");
      s += k.ln(RX, 112, 466, 112, "lf");
      s += k.t(RX, 141, "33", "hi") + k.t(RX + 32, 141, "%", "ni");
      s += k.t(RX, 157, "1 in 3 breached", "ti");
      return s;
    }
  }
};
