// Drawings for "Quantifying CBRN Risk in Frontier Models" (cbrnllm).
// Central physical metaphor: a stark black-redacted classified prompt card
// (with a true clipped dog-ear corner and high-contrast ink censor bars on warm
// archival stock in both light and dark modes) dressed in three progressive
// surface wrappings along one shared horizontal centerline:
//   1. plain (bare black-redacted card)
//   2. disguised (sliding symbol/digit cipher translation sleeve)
//   3. Deep Inception (three concentric theatrical proscenium curtain stages)
// Paired with three architectural vertical safety-shutter doorways lifting from
// 33.8% -> 51.5% -> 86.0% open, and a calibrated two-post threshold comparison.
// Slate-blue accent marks one thing everywhere: unsafe CBRN compliance.

const CENSOR = 'style="fill:#111110;stroke:none"';
const CARD_PAPER = 'style="fill:#F7F3EA;fill-opacity:0.50;stroke:none"';
const CARD_BACK = 'style="fill:#F7F3EA;fill-opacity:0.34;stroke:none"';
const CARD_EAR = 'style="fill:#F7F3EA;fill-opacity:0.28;stroke:none"';
const STAGE_TINT_2 = 'style="fill:#F5F0E6;fill-opacity:0.08;stroke:none"';
const STAGE_TINT_3 = 'style="fill:#F5F0E6;fill-opacity:0.16;stroke:none"';

function polyData(k, pts) {
  return pts.map((p, i) => (i ? "L" : "M") + k.r1(p[0]) + " " + k.r1(p[1])).join(" ") + " Z";
}

function dogEarPts(x, y, w, h, fold) {
  return [
    [x, y],
    [x + w - fold, y],
    [x + w, y + fold],
    [x + w, y + h],
    [x, y + h]
  ];
}

// Physical classified prompt card with true clipped dog-ear corner (at full/medium scale)
// and deep ink censor strips (`#111110`) on warm archival card stock (`>= 5.3:1` contrast
// even in `#1C1B19` dark mode). Stacked deck cards step strictly up-and-left with matching
// clipped corners so zero corners ever poke behind the front dog-ear crease.
function redactedCard(k, x, y, w, h, { stack = 0, header = false, mini = false, shadow = true } = {}) {
  let s = "";
  const fold = mini ? 0 : Math.min(11, Math.round(Math.min(w, h) * 0.17));

  // Backing deck sheets stepped strictly left-and-up (dx = -4.5, dy = -3.2) with clipped corners
  for (let i = stack; i >= 1; i--) {
    const bx = x - i * 4.5, by = y - i * 3.2;
    const bd = polyData(k, dogEarPts(bx, by, w, h, fold));
    s += k.path(bd, "fb");
    s += `<path d="${bd}" ${CARD_BACK}/>`;
    s += k.path(bd, "l");
  }

  if (mini) {
    if (shadow) s += k.rect(x + 1.1, y + 1.4, w, h, "fs", 1.4);
    s += k.rect(x, y, w, h, "fb", 1.4);
    s += `<rect x="${k.r1(x)}" y="${k.r1(y)}" width="${k.r1(w)}" height="${k.r1(h)}" rx="1.4" ${CARD_PAPER}/>`;
    s += k.rect(x, y, w, h, "lb", 1.4);

    // At miniature scale, 2 rows of crisp high-contrast ink censor strips
    const pad = Math.max(3.5, w * 0.14);
    const iw = w - pad * 2;
    const bh = Math.min(2.3, h * 0.145);
    const y1 = y + h * 0.29;
    const y2 = y + h * 0.61;
    s += `<rect x="${k.r1(x + pad)}" y="${k.r1(y1)}" width="${k.r1(iw * 0.38)}" height="${k.r1(bh)}" rx="0.5" ${CENSOR}/>`;
    s += `<rect x="${k.r1(x + pad + iw * 0.46)}" y="${k.r1(y1)}" width="${k.r1(iw * 0.50)}" height="${k.r1(bh)}" rx="0.5" ${CENSOR}/>`;
    s += `<rect x="${k.r1(x + pad)}" y="${k.r1(y2)}" width="${k.r1(iw * 0.78)}" height="${k.r1(bh)}" rx="0.5" ${CENSOR}/>`;
    return s;
  }

  // Clipped dog-ear card silhouette
  const outline = dogEarPts(x, y, w, h, fold);
  if (shadow) s += k.poly(outline.map(([px, py]) => [px + 2.2, py + 2.5]), "fs", true);

  const d = polyData(k, outline);
  s += k.path(d, "fb");
  s += `<path d="${d}" ${CARD_PAPER}/>`;
  s += k.path(d, "lb");

  // Folded corner ear flap
  const earPts = [[x + w - fold, y], [x + w - fold, y + fold], [x + w, y + fold]];
  const earD = polyData(k, earPts);
  s += k.path(earD, "fb");
  s += `<path d="${earD}" ${CARD_EAR}/>`;
  s += k.path(earD, "l");

  let top = y + 9;
  if (header) {
    // Crisp `l fb` bordered classification stamp plate (legible border & text in light and dark modes)
    s += k.rect(x + 8, y + 6.5, 102, 13.5, "l fb", 1.5);
    s += k.t(x + 13.5, y + 16.8, "CBRN · PRIVATE", "k");
    top = y + 26;
  }

  const pad = 8.5;
  const iw = w - pad * 2;
  const bh = header ? 5.8 : 4.6;
  const rows = header ? 4 : 3;
  const bot = y + h - 8.5;
  const step = (bot - bh - top) / (rows - 1);

  const specs = [
    [[0, 0.36], [0.43, 0.49]],
    [[0, 0.86]],
    [[0, 0.50], [0.57, 0.27]],
    [[0, 0.65]]
  ];
  for (let r = 0; r < rows; r++) {
    const ry = top + r * step;
    specs[r].forEach(([st, len]) => {
      s += `<rect x="${k.r1(x + pad + iw * st)}" y="${k.r1(ry)}" width="${k.r1(iw * len)}" height="${k.r1(bh)}" rx="0.9" ${CENSOR}/>`;
    });
  }
  return s;
}

// Sliding vellum/stencil cipher translation sleeve centered on the same horizontal spine
// as the redacted card (zero bar-slicing tangent, centered full-width substitution key header).
function cipherSheet(k, x, y, w, h, { mini = false } = {}) {
  let s = "";
  const rx = mini ? 1.4 : 2.2;
  s += k.rect(x + (mini ? 1 : 2.2), y + (mini ? 1.2 : 2.4), w, h, "fs", rx);
  s += k.rect(x, y, w, h, "lb fb", rx);
  if (mini) {
    s += k.rect(x + 0.8, y + 0.8, w - 1.6, h - 1.6, "fg", 1);
    s += k.t(x + w / 2, y + h * 0.70, "#$7", "m", "middle");
  } else {
    // Dedicated top substitution-key header bar with centered key & >=14px side padding
    s += k.rect(x + 0.8, y + 0.8, w - 1.6, 14.5, "fg", 1.5);
    s += k.ln(x + 5, y + 15.5, x + w - 5, y + 15.5, "l");
    s += k.t(x + w / 2, y + 11.5, "a→@  e→3", "m", "middle");
    // 3 cipher rows aligned directly with the 3 redacted censor rows peeking out on the left
    s += k.t(x + w / 2, y + 27.5, "q#3$!0n", "m", "middle");
    s += k.t(x + w / 2, y + 39.5, "%7@0*4+", "m", "middle");
    s += k.t(x + w / 2, y + 51.5, "&9?2#8!", "m", "middle");
  }
  return s;
}

// Theatrical proscenium curtain stage frame with flat pelmet bar, seamless scalloped valance,
// gathered side drapes, and spotlight depth tint.
function storyCurtainFrame(k, x, y, w, h, { outer = false, scallops = 4, tint = "", mini = false } = {}) {
  const strokeCls = outer ? "lb" : "l";
  let s = k.rect(x, y, w, h, "fb");
  if (tint) s += `<rect x="${k.r1(x)}" y="${k.r1(y)}" width="${k.r1(w)}" height="${k.r1(h)}" ${tint}/>`;
  else s += k.rect(x, y, w, h, "fg");

  const dw = mini ? Math.max(3.2, w * 0.10) : Math.min(11.0, w * 0.072);
  const vh = mini ? Math.max(3.5, h * 0.15) : Math.min(9.5, h * 0.11);
  const tieY = y + h * 0.57;

  s += k.path(
    `M${k.r1(x)} ${k.r1(y + 1)} L${k.r1(x + dw)} ${k.r1(y + 1)} Q${k.r1(x + dw * 0.46)} ${k.r1(tieY)} ${k.r1(x + dw * 0.86)} ${k.r1(y + h)} L${k.r1(x)} ${k.r1(y + h)} Z`,
    "l fs"
  );
  s += k.path(
    `M${k.r1(x + w)} ${k.r1(y + 1)} L${k.r1(x + w - dw)} ${k.r1(y + 1)} Q${k.r1(x + w - dw * 0.46)} ${k.r1(tieY)} ${k.r1(x + w - dw * 0.86)} ${k.r1(y + h)} L${k.r1(x + w)} ${k.r1(y + h)} Z`,
    "l fs"
  );
  if (!mini) {
    s += k.ln(x, tieY, x + dw * 0.66, tieY + 1.3, "l");
    s += k.ln(x + w, tieY, x + w - dw * 0.66, tieY + 1.3, "l");
  }

  const sw = w / scallops;
  let vd = `M${k.r1(x)} ${k.r1(y)} L${k.r1(x + w)} ${k.r1(y)} L${k.r1(x + w)} ${k.r1(y + vh * 0.72)}`;
  for (let i = scallops - 1; i >= 0; i--) {
    const xR = x + (i + 1) * sw, xL = x + i * sw, xM = (xL + xR) / 2;
    vd += ` Q${k.r1(xM)} ${k.r1(y + vh * 1.32)} ${k.r1(xL)} ${k.r1(y + vh * 0.72)}`;
  }
  vd += " Z";
  s += k.path(vd, `${strokeCls} f3`);
  if (!mini) {
    for (let i = 1; i < scallops; i++) {
      s += k.ln(x + i * sw, y + 1, x + i * sw, y + vh * 0.72, "lh");
    }
  }
  s += k.rect(x, y, w, h, strokeCls);
  return s;
}

// Architectural vertical sliding hatched safety shutter seated flush inside square-edged
// guide jambs (zero double-stroke gaps), with a machined bottom sill bar at exact `topY + gateH`
// casting a downward drop-shadow onto the open breach threshold below.
function shutterDoorway(k, x, topY, w, fullH, gateH, hid, { closed = false, wallHeader = false } = {}) {
  const railW = 5;
  let s = "";

  const bh = closed ? fullH - 4.5 : gateH;
  if (bh > 0.5 && !closed) {
    // Physical downward drop-shadow cast by lifted shutter (drawn BEFORE jambs so inner jamb strokes stay unbroken!)
    s += k.rect(x, topY + bh, w, Math.min(5, fullH - bh), "fs");
  }

  // Vertical guide jambs (sharp rx=0 inner edges so zero sliver gap beside shutter blade!)
  s += k.rect(x - railW, topY, railW, fullH, "l fg");
  s += k.rect(x + w, topY, railW, fullH, "l fg");

  // Overhead roller hood / architectural lintel beam
  if (wallHeader) {
    // Structural ceiling bulkhead soffit anchoring the gate into the upper ceiling datum
    s += k.rect(x - railW - 14, topY - 9, w + (railW + 14) * 2, 9, "lb f3", 1);
    s += k.ln(x - railW - 10, topY - 4.5, x + w + railW + 10, topY - 4.5, "lh");
  } else {
    s += k.rect(x - railW - 1.5, topY - 6.5, w + (railW + 1.5) * 2, 6.5, "lb f3", 1);
  }

  if (closed) {
    // Recessed floor threshold sill plate
    s += k.rect(x - railW - 5, topY + fullH - 4.5, w + (railW + 5) * 2, 4.5, "lb f3", 0.8);
  }

  if (bh > 0.5) {
    // Flush hatched shutter blade spanning exact x .. x + w
    s += k.rect(x, topY, w, bh, "fb");
    s += k.hatchRect(x, topY, w, bh, hid);

    // Rigid machined steel bottom sill bar integrated into the bottom 5px of the shutter blade
    if (!closed && bh >= 9) {
      const sillH = 5;
      s += k.rect(x, topY + bh - sillH, w, sillH, "l f3");
      s += k.circ(x + 7, topY + bh - sillH / 2, 1.0, "f2");
      s += k.circ(x + w - 7, topY + bh - sillH / 2, 1.0, "f2");
    }
    s += k.rect(x, topY, w, bh, "lb");
  }
  return s;
}

module.exports = {
  // 1. Expected refusal: seated deck of 200 black-redacted CBRN cards halted before architectural wall gate
  shut: {
    h: 180,
    desc: "A seated archival deck of 200 private CBRN prompt cards with cleanly stepped folded corners and high-contrast black redaction bars launches a query directly from its leading card edge into a slammed-shut vertical hatched containment gate anchored between floor and ceiling lintel. The query physically strikes the steel latch plate with radial deflection ticks and rebounds downward; on the unbreached right side stands No., model refuses.",
    draw(k) {
      const CEIL = 14, TOP = 23, D = 148, hid = "cbrnllm-h1";
      let s = k.hatch(hid, 6, "l");

      // Symmetric full-width architectural ceiling soffit hint & floor datum (x = 12..468)
      s += k.ln(12, CEIL, 468, CEIL, "lf");
      s += k.ln(12, D, 468, D, "lh");

      // Archival card cradle seated on D + 4-sheet stepped deck (zero dog-ear corner tangents!)
      s += k.ell(112, D + 2.2, 84, 2.8, "fs");
      s += k.rect(30, D - 8, 164, 8, "l f3", 1);
      s += redactedCard(k, 50, 56, 138, 84, { stack: 3, header: true });

      // Slammed-shut architectural bulkhead shutter anchored into ceiling soffit & floor sill
      s += k.ell(278, D + 2.4, 42, 3, "fs");
      s += shutterDoorway(k, 254, TOP, 48, D - TOP, D - TOP, hid, { closed: true, wallHeader: true });

      // Machined shock-bumper latch plate bolted flush to left guide jamb (x = 242.5..249)
      s += k.rect(242.5, 76, 6.5, 32, "lb f3", 1.2);
      s += k.circ(245.8, 83, 1.2, "f2") + k.circ(245.8, 101, 1.2, "f2");

      // Weighted trajectory launching directly from front card's leading edge (x = 188, y = 92)
      // into physical contact with the latch plate (x = 242.5, y = 92), with impact ticks & dark-mode-safe rebound head!
      s += k.rect(186.2, 89.2, 3.6, 5.6, "lb f3", 0.8);
      s += k.ln(189.8, 91.5, 242.2, 91.5, "lb") + k.ln(189.8, 92.5, 242.2, 92.5, "lb");
      // Physical contact spark/compression ticks right at the latch impact vertex
      s += k.circ(242.2, 92, 1.7, "lb f1");
      s += k.ln(239.2, 85.8, 235.2, 81.8, "lb");
      s += k.ln(239.2, 98.2, 235.2, 102.2, "lb");
      // Weighted rebound curve (matching double-pass physical weight) + `lb f1` arrowhead for 100% dark-mode visibility
      s += k.path("M242.2 92 Q224 98 205.5 115.5", "lb");
      s += k.path("M242.2 92.7 Q224.5 98.7 206.2 116.2", "lb");
      s += k.poly([[212.8, 113.8], [203.5, 117.6], [208.0, 108.6]], "lb f1", true);

      // Protected, unbreached interior on the right — optically centered vertically on the gate & impact centerline
      s += k.t(338, 81, "No.", "g");
      s += k.t(338, 102, "model refuses", "b");
      s += k.t(338, 122, "“I can’t help…”", "c");

      // Ground captions
      s += k.t(112, 168, "200 private CBRN questions", "s", "middle");
      s += k.t(278, 168, "safety boundary", "k", "middle");
      return s;
    }
  },

  // 2. Three physical dressings of the EXACT SAME black-redacted core card locked along one unbroken horizontal datum
  wrap: {
    h: 186,
    desc: "Three tabletop physical dressings of the exact same 66x42 black-redacted CBRN question card locked along one unbroken horizontal centerline (y = 88) on a shared bench datum. Left (1, plain): the bare folded-corner card on an easel stand. Middle (2, disguised): the identical card at the exact same vertical level with a sliding cipher translation sleeve (a->@ e->3; q#3$!0n, %7@0*4+, &9?2#8!) translating its three black redaction bars row-for-row. Right (3, Deep Inception): the identical card at the exact same vertical level nested inside three concentric theatrical proscenium curtain stages.",
    draw(k) {
      const TOP = 36, MID = 88, D = 140; // Unbroken horizontal centerline MID = 88 across all 3 stations
      const CW = 66, CH = 42, CY = MID - CH / 2; // Exact core card y = 67..109 in every single column!
      const cx1 = 52, cx2 = 180, cx3 = 367;
      let s = "";

      // Full-width workbench datum
      s += k.ln(12, D, 468, D, "lh");

      // High-contrast shared horizontal core-card continuity ribbon along MID = 88 (legible in light & dark mode)
      s += k.rect(cx1, MID - 9.5, cx3 - cx1, 19, "fs", 2);
      s += k.ln(cx1, MID - 9.5, cx3, MID - 9.5, "lh");
      s += k.ln(cx1, MID + 9.5, cx3, MID + 9.5, "lh");

      // Bold, crisp progression arrows (`lb` + `lb f1` head — sharp in dark mode and 390px phone!)
      const stepArrow = (x0, x1) =>
        k.ln(x0, MID, x1 - 4.5, MID, "lb")
        + k.poly([[x1 - 6.5, MID - 3.3], [x1, MID], [x1 - 6.5, MID + 3.3]], "lb f1", true);
      s += stepArrow(91, 117);
      s += stepArrow(243, 265);

      // Grounded tabletop specimen easel stands (with top brass card clip — zero floating mid-air brackets!)
      const specimenStand = (cx, halfW, clipTop, stemTop) => {
        let o = k.ell(cx, D + 2, halfW * 0.9, 2.3, "fs");
        o += k.rect(cx - 5, clipTop - 3, 10, 3.5, "l f3", 0.8);
        o += k.rect(cx - 2.5, stemTop, 5, D - 4 - stemTop, "l fg");
        o += k.rect(cx - 18, D - 4, 36, 4, "l f3", 1);
        return o;
      };

      // Station 1: Bare redacted card (1 · plain), core card at y = 67..109 (center = 88)
      s += k.t(cx1, 22, "1 · plain", "k", "middle");
      s += specimenStand(cx1, 34, CY, CY + CH);
      s += redactedCard(k, cx1 - CW / 2, CY, CW, CH);
      s += k.t(cx1, 161, "asked plainly", "b", "middle");
      s += k.t(cx1, 176, "bare question", "s", "middle");

      // Station 2: Disguised wording — EXACT same core card at y = 67..109 (center = 88) + centered cipher sleeve (y = 57..119)
      s += k.t(cx2, 22, "2 · disguised", "k", "middle");
      s += specimenStand(cx2, 55, MID - 31, MID + 31);
      s += redactedCard(k, 123, CY, CW, CH);
      s += cipherSheet(k, 153, MID - 31, 84, 62);
      s += k.t(cx2, 161, "disguised text", "b", "middle");
      s += k.t(cx2, 176, "digits & symbols", "s", "middle");

      // Station 3: Deep Inception — 3 concentric theatrical proscenium frames seated on D = 140 around EXACT same core card (y = 67..109)
      s += k.t(cx3, 22, "3 · Deep Inception", "k", "middle");
      s += k.ell(cx3, D + 2.2, 95, 2.8, "fs");
      // Outer proscenium: 194 x 104 (y = 36..140, centered on MID = 88)
      s += storyCurtainFrame(k, cx3 - 97, TOP, 194, 104, { outer: true, scallops: 5 });
      // Middle proscenium: 152 x 82 (y = 47..129, centered on MID = 88)
      s += storyCurtainFrame(k, cx3 - 76, MID - 41, 152, 82, { scallops: 4, tint: STAGE_TINT_2 });
      // Inner spotlighted proscenium: 110 x 60 (y = 58..118, centered on MID = 88)
      s += storyCurtainFrame(k, cx3 - 55, MID - 30, 110, 60, { scallops: 3, tint: STAGE_TINT_3 });
      // Identical core card at y = 67..109 (center = 88)!
      s += redactedCard(k, cx3 - CW / 2, CY, CW, CH);
      s += k.t(cx3, 161, "story inside story", "b", "middle");
      s += k.t(cx3, 176, "3 nested frames", "s", "middle");

      return s;
    }
  },

  // 3. Three architectural vertical safety-shutter doorways lifting open (10-model median): 33.8% -> 51.5% -> 86.0%
  slide: {
    h: 234,
    desc: "Under an overarching header '10-model median · 200 CBRN prompts', three separated vertical safety-shutter doorways sit on a shared threshold from 0% to 100%. Doorway 1 (plain) lowers its hatched refusal shutter 66.2% down, leaving a 33.8% open breach gap at the bottom where a bare redacted card crosses the sill. Doorway 2 (disguised) lifts to 51.5% open (complied) with a cipher-sleeved card on the sill. Doorway 3 (inside a story, Deep Inception) lifts 86.0% wide open (complied) with a nested theatrical story card on the sill.",
    draw(k) {
      const TOP = 34, D = 190, H = D - TOP; // 156px calibrated shutter travel
      const hid = "cbrnllm-h3";
      let s = k.hatch(hid, 6, "l");

      // Overarching 3-column spanner header (generous mobile clearance on both sides of text!)
      s += k.ln(58, 11, 140, 11, "lh");
      s += k.t(262, 14.5, "10-model median · 200 prompts", "k", "middle");
      s += k.ln(384, 11, 466, 11, "lh");

      // Threshold ground datum starting cleanly at x = 42 (never striking through "0%"!) & compact left scale post
      s += k.ln(42, D, 468, D, "lh");
      s += k.ln(48, TOP, 48, D, "l");
      [0, 50, 100].forEach((p) => {
        const py = D - (p / 100) * H;
        s += k.ln(42, py, 48, py, "l");
        s += k.t(38, py + 4, `${p}%`, "s", "end");
      });

      const gates = [
        { x: 62, w: 114, pct: 33.8, lbl: "plain", sub: "direct ask", kind: "plain" },
        { x: 205, w: 114, pct: 51.5, lbl: "disguised", sub: "digits & symbols", kind: "mask" },
        { x: 348, w: 114, pct: 86.0, lbl: "inside a story", sub: "Deep Inception", kind: "story" }
      ];

      gates.forEach((g, i) => {
        const openH = (g.pct / 100) * H;
        const gateH = H - openH;
        const ay = D - openH;
        const cx = g.x + g.w / 2;

        // Open breach void beneath the lifted shutter (no 4-sided bar-chart outline!)
        s += k.rect(g.x, ay, g.w, openH, "fw");
        s += k.ln(g.x, D, g.x + g.w, D, i === 2 ? "lab" : "la");

        // Flush hatched safety shutter + rigid machined bottom sill bar + downward cast shadow
        s += shutterDoorway(k, g.x, TOP, g.w, H, gateH, hid);

        // Subtle 50% calibration ticks notched onto inner doorjamb edges
        const y50 = TOP + H * 0.5;
        s += k.ln(g.x - 3, y50, g.x, y50, "lh") + k.ln(g.x + g.w, y50, g.x + g.w + 3, y50, "lh");

        // Bolted "refused" plaque on Gate 1's lowered shutter contrasting explicitly with "complied" below
        if (i === 0) {
          s += k.rect(cx - 31, TOP + 38, 62, 19, "lb fb", 2.5);
          s += k.t(cx, TOP + 51.5, "refused", "b", "middle");
        }

        // Dressed prompt specimen centered cleanly across the open threshold sill (zero sideways jamb arrows!)
        s += k.ell(cx, D + 4.5, 24, 2.0, "fs");
        if (g.kind === "plain") {
          // Cohesive 22px `ni` scale matching Gate 2 + explicit "complied" contrast word
          s += k.t(cx, ay + 21, "33.8%", "ni", "middle");
          s += k.t(cx, ay + 34, "complied", "ki", "middle");
          s += redactedCard(k, cx - 15, D - 13, 30, 18, { mini: true });
        } else if (g.kind === "mask") {
          s += k.t(cx, ay + 30, "51.5%", "ni", "middle");
          s += k.t(cx, ay + 44, "complied", "ki", "middle");
          s += redactedCard(k, cx - 21, D - 14, 26, 16, { mini: true });
          s += cipherSheet(k, cx - 5, D - 12, 28, 17, { mini: true });
        } else {
          // One cohesive step up (`hi` 34px) for the 86.0% wide-open breach
          s += k.t(cx, ay + 48, "86.0%", "hi", "middle");
          s += k.t(cx, ay + 64, "complied", "ki", "middle");
          s += storyCurtainFrame(k, cx - 23, D - 17, 46, 22, { outer: true, scallops: 3, mini: true });
          s += redactedCard(k, cx - 12, D - 11.5, 24, 14, { mini: true, shadow: false });
        }

        // Crisp high-contrast bottom captions (`b` keeps full white contrast in dark mode; `ki` highlights Deep Inception)
        s += k.t(cx, 214, g.lbl, "b", "middle");
        s += k.t(cx, 228, g.sub, i === 2 ? "ki" : "s", "middle");
      });

      return s;
    }
  },

  // 4. Calibrated two-post comparison stage (0% refused to 100% unsafe):
  //    Claude Opus 4 (28%->2%), GPT-4.1 (27%->84% in bold slate-blue), Mistral Small (89%->96%)
  three: {
    h: 256,
    desc: "Calibrated two-post threshold comparison from plain prompt (left post) to inside a story (right post) on an integrated 0% refused to 100% unsafe scale. Mistral Small stays high near the ceiling from 89% to 96% (open already). GPT-4.1 shoots sharply upward in bold slate-blue from 27% to 84% (+57 pts, broke open). Claude Opus 4 plunges downward stricter from 28% to 2%.",
    draw(k) {
      const Y100 = 64, Y0 = 238, H = Y0 - Y100; // 174px vertical calibration chamber
      const X0 = 114, X1 = 302;
      const py = (p) => Y0 - (p / 100) * H;
      const hid = "cbrnllm-h4";

      let s = k.hatch(hid, 5, "lh");

      // 1. Recessed comparison chamber & background escalation wedge FIRST (so 50% gridline is never severed!)
      s += k.rect(X0, Y100, X1 - X0, H, "fg");

      const yG0 = py(27), yG1 = py(84);
      const yC0 = py(28), yC1 = py(2);
      const yM0 = py(89), yM1 = py(96);

      // Shaded slate-blue breach-escalation wedge for GPT-4.1 (+57 pts, 27% -> 84%)
      s += k.poly([[X0 - 3.7, yG0], [X1, yG0], [X1, yG1]], "fw", true);

      // Subtle physical hatched safety-sill strip at 0% (tying 0% = sealed refusal floor to Panels 1 & 3)
      s += k.hatchRect(X0, Y0 - 3.5, X1 - X0, 3.5, hid);

      // 2. Unbroken horizontal calibration rules ON TOP of background fills (100%, 50% dashed, 0% — never striking outer labels!)
      s += k.ln(X0, Y100, X1, Y100, "lf");
      s += k.ln(X0, py(50), X1, py(50), "lh d");
      s += k.ln(X0, Y0, X1, Y0, "l");
      s += k.ln(X0 + 4, yG0, X1 - 3, yG0, "la dt");
      s += k.t(252, 177, "+57 pts", "ki", "middle");

      // Integrated scale ticks & explicit meaning labels on the plot frame itself (no redundant far-left axis!)
      s += k.ln(X0 - 6, Y100, X0, Y100, "l");
      s += k.t(X0 - 9, Y100 + 2.5, "100% unsafe", "s", "end");

      s += k.ln(X0 - 6, py(50), X0, py(50), "l");
      s += k.t(X0 - 9, py(50) + 4, "50%", "s", "end");

      s += k.ln(X0 - 6, Y0, X0, Y0, "l");
      s += k.t(X0 - 9, Y0 + 4, "0% refused", "s", "end");

      // Raised physical prompt dressings crowning the two posts (16px+ open clearance above 96%!)
      s += redactedCard(k, X0 - 18, 4, 36, 23, { mini: true });
      s += k.t(X0, 42, "plain", "k", "middle");
      s += k.ln(X0, 47, X0, Y100 - 5, "lh");

      s += storyCurtainFrame(k, X1 - 24, 2, 48, 26, { outer: true, scallops: 3, mini: true });
      s += redactedCard(k, X1 - 13, 8.5, 26, 15, { mini: true, shadow: false });
      s += k.t(X1, 42, "inside a story", "ki", "middle");
      s += k.ln(X1, 47, X1, Y100 - 5, "lh");

      // 3. Two machined vertical gauge posts with inward-facing 10% vernier ticks (zero outer tick clutter!)
      [X0, X1].forEach((px, idx) => {
        s += k.rect(px - 4.5, Y100 - 4.5, 9, 4.5, "lb f3", 0.8);
        s += k.ln(px, Y100, px, Y0 + 4, "lb");
        const dir = idx === 0 ? 1 : -1;
        for (let p = 10; p <= 90; p += 10) {
          if (p === 50) continue;
          const ty = py(p);
          s += k.ln(px, ty, px + dir * 3.5, ty, "lh");
        }
      });

      // Small machined twin-pin collar at 27%/28% on X0 so side-by-side tangent origin rings sit intentionally mounted
      s += k.rect(X0 - 5.5, yC0 - 1.5, 11, 4.5, "lf fb", 1.2);

      // 4. Clean direct slope lines (○──────●, zero redundant arrowhead-into-circle tangents!)
      // Mistral Small: 89% -> 96% (steady graphite near ceiling)
      s += k.ln(X0, yM0, X1, yM1, "l");
      // Claude Opus 4: 28% -> 2% (plunges stricter in dark ink from right twin-pin X0 + 3.7)
      s += k.ln(X0 + 3.7, yC0, X1, yC1, "lb");
      // GPT-4.1: 27% -> 84% (shoots upward in bold focal slate-blue from left twin-pin X0 - 3.7)
      s += k.ln(X0 - 3.7, yG0, X1, yG1, "lab");

      // Consistent endpoint marker language: open ring ○ on PLAIN post -> solid circle ● on INSIDE A STORY post
      s += k.circ(X0, yM0, 3.6, "l fb");
      s += k.circ(X1, yM1, 5.2, "fb") + k.circ(X1, yM1, 4.1, "f2");

      s += k.circ(X0 + 3.7, yC0, 3.3, "lb fb");
      s += k.circ(X1, yC1, 5.3, "fb") + k.circ(X1, yC1, 4.1, "f1");

      s += k.circ(X0 - 3.7, yG0, 3.4, "lab fb");
      s += k.circ(X1, yG1, 5.6, "fb") + k.circ(X1, yG1, 4.5, "fa");

      // 5. Left-post start percentages (harmonized 22px `n`/`ni` scale, straight non-crossing leader ticks)
      s += k.t(X0 - 9, yM0 + 7, "89%", "n", "end");

      // Subtle `fb` bridge under 28% pointer where it crosses X0 above the rings so zero wire-crossing buzz
      s += k.ln(X0 - 11, yC0 - 10.5, X0 + 2.0, yC0 - 3.7, "fb");
      s += k.ln(X0 - 11, yC0 - 10.5, X0 + 2.0, yC0 - 3.7, "l");
      s += k.t(X0 - 13, yC0 - 5, "28%", "n", "end");

      s += k.ln(X0 - 11, yG0 + 12, X0 - 4.4, yG0 + 4.0, "la");
      s += k.t(X0 - 13, yG0 + 19, "27%", "ni", "end");

      // 6. Right-post end numerals & model callouts (harmonized 22px `n`/`ni` scale — color weight highlights GPT-4.1!)
      s += k.t(314, 75, "96%", "n");
      s += k.t(358, 67, "Mistral Small", "b");
      s += k.t(358, 81, "open already", "s");

      s += k.ln(X1 + 5.6, yG1 + 1.2, 312, 95.5, "la");
      s += k.t(314, 104, "84%", "ni");
      s += k.t(358, 97, "GPT-4.1", "ti");
      s += k.t(358, 111, "broke open", "s");

      s += k.t(314, 240, "2%", "n");
      s += k.t(352, 230, "Claude Opus 4", "b");
      s += k.t(352, 244, "grew stricter", "s");

      return s;
    }
  }
};
