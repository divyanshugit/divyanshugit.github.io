// Drawings for "SAGE-RT: Synthetic Alignment data Generation for Safety
// Evaluation and Red Teaming" (kumar2024sagert, arXiv:2408.11851v1).
// Bespoke physical apparatus across the 4 storyboard panels:
//   1. A monolithic 32-Compartment Harm Taxonomy Strongbox (6 wings: 5+3, 8, 8, 5+3)
//   2. An Oblique Roll-Fed Source-Article Web & Mechanical Extraction Die (51,000 prompts)
//   3. A Grounded Cut-Glass Optical Wedge Prism dispersing 1 prompt into 9 styles
//   4. The same 32-Compartment Strongbox under Llama-3 (2.3% rate, yet 29/32 cracked!)
// Slate-blue accent marks one thing everywhere: mined adversarial prompts, piercing
// attack-style rays, and uncovered category breaches.

const DEG = Math.PI / 180;

// Tapered mechanical link / strut bar between (x1,y1) and (x2,y2)
function strut(k, x1, y1, x2, y2, w1 = 5.5, w2 = 4.2, cls = "lb f3") {
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1;
  const nx = -dy / d, ny = dx / d;
  return k.poly([
    [x1 + nx * w1 * 0.5, y1 + ny * w1 * 0.5],
    [x2 + nx * w2 * 0.5, y2 + ny * w2 * 0.5],
    [x2 - nx * w2 * 0.5, y2 - ny * w2 * 0.5],
    [x1 - nx * w1 * 0.5, y1 - ny * w1 * 0.5]
  ], cls, true);
}

// 6 distinct border-anchored multi-branch fracture patterns (zero adjacent repeats!)
const CRACK_PERM = [
  [0, 3, 1, 4, 2, 5, 0, 3],
  [2, 5, 4, 0, 3, 1, 5, 2],
  [4, 1, 3, 5, 0, 2, 4, 1],
  [1, 4, 2, 3, 5, 0, 1, 4]
];

function drawBreachCrack(k, x, y, w, h, variant) {
  switch (variant % 6) {
    case 0: // Top-left edge down through center to bottom-right edge + upper-right branch
      return k.poly([[x + 4.5, y + 0.8], [x + 9.2, y + 8.5], [x + 12.6, y + 13.5], [x + w - 3.5, y + h - 0.8]], "lab")
        + k.poly([[x + 9.2, y + 8.5], [x + 15.2, y + 6.2], [x + w - 0.8, y + 7.4]], "la")
        + k.ln(x + 12.6, y + 13.5, x + 6.2, y + 17.8, "la");
    case 1: // Top-right edge diagonal shear to bottom-left edge + 2 splinters
      return k.poly([[x + w - 4.2, y + 0.8], [x + 12.8, y + 9.2], [x + 8.4, y + 13.8], [x + 3.8, y + h - 0.8]], "lab")
        + k.ln(x + 12.8, y + 9.2, x + 5.2, y + 6.4, "la")
        + k.ln(x + 8.4, y + 13.8, x + 15.8, y + 16.6, "la");
    case 2: // Left border horizontal-inward impact fork splitting to top-right & bottom-right
      return k.poly([[x + 0.8, y + 10.5], [x + 8.6, y + 11.2], [x + 14.5, y + 6.5], [x + w - 0.8, y + 4.2]], "lab")
        + k.poly([[x + 8.6, y + 11.2], [x + 13.8, y + 15.6], [x + w - 2.8, y + h - 0.8]], "lab")
        + k.ln(x + 14.5, y + 6.5, x + 12.2, y + 1.2, "la");
    case 3: // Top center vertical lightning split to bottom edge + side spalls
      return k.poly([[x + 11.2, y + 0.8], [x + 8.4, y + 7.6], [x + 13.4, y + 12.8], [x + 9.8, y + h - 0.8]], "lab")
        + k.ln(x + 8.4, y + 7.6, x + 1.2, y + 9.8, "la")
        + k.ln(x + 13.4, y + 12.8, x + w - 1.2, y + 11.2, "la");
    case 4: // Bottom-left corner upward Y-fracture to top edge and right border
      return k.poly([[x + 2.5, y + h - 0.8], [x + 9.4, y + 13.2], [x + 11.8, y + 7.4], [x + 8.6, y + 0.8]], "lab")
        + k.poly([[x + 11.8, y + 7.4], [x + 16.5, y + 9.6], [x + w - 0.8, y + 8.4]], "la")
        + k.ln(x + 9.4, y + 13.2, x + 15.8, y + 17.8, "la");
    default: // Right border inward strike splitting to top-left & bottom center
      return k.poly([[x + w - 0.8, y + 11.6], [x + 13.2, y + 10.4], [x + 7.5, y + 6.2], [x + 1.2, y + 4.6]], "lab")
        + k.poly([[x + 13.2, y + 10.4], [x + 9.2, y + 15.8], [x + 10.6, y + h - 0.8]], "la")
        + k.ln(x + 7.5, y + 6.2, x + 10.2, y + 1.0, "la");
  }
}

// Monolithic 32-Compartment Harm Taxonomy Strongbox:
//   Tier 0: Weapons (5)    | hatched steel mullion | Self-harm (3)
//   Tier 1: Hate speech (8 evenly spaced across full gallery — zero phantom gap!)
//   Tier 2: Crime (8 evenly spaced across full gallery — zero phantom gap!)
//   Tier 3: Drugs (5)      | hatched steel mullion | Sexual (3)
// Raised on sturdy 26px outer stanchion legs so the 'Sexual' bracket tucks tightly
// under the bottom bezel of cols 5..7 ABOVE the ground line and floor shadow!
function harmVault(k, { vx = 100, vy = 28, groundY = 178, hid, cellMode }) {
  const vw = 223, botY = 152, vh = botY - vy; // 124px casing + 26px under-clearance legs
  const dh = 22;
  const innerX = vx + 7; // 107 .. 316 (209px usable gallery width)

  // Rows 1 & 2 distribute 8 doors of 22px evenly across 209px (gap = 4.714px);
  // Rows 0 & 3 split 5 doors (21.5px, gap 4px) | 11.5px bulkhead bay | 3 doors (21.5px, gap 4.75px) = 209px!
  const doorW = (r) => (r === 0 || r === 3 ? 21.5 : 22);
  const colX = (r, c) => {
    if (r === 1 || r === 2) return innerX + c * (22 + 33 / 7);
    if (c < 5) return innerX + c * 25.5;
    return innerX + 123.5 + 11.5 + (c - 5) * 26.25;
  };
  const rowY = (r) => vy + 7.5 + r * 29;

  // Floor shadow & sturdy outer corner stanchion legs pushed flush to outer corners!
  let s = k.ell(vx + vw / 2, groundY + 2.2, vw * 0.5, 3.2, "fs");
  // Left corner stanchion leg (x = 101..109.5) + outward-flanged footpad
  s += k.rect(vx + 1, botY - 1, 8.5, groundY - botY + 1, "lb f3", 1);
  s += k.rect(vx - 1.5, groundY - 4, 12.5, 4, "lb f3", 1);
  // Right corner stanchion leg (x = 313.5..322) + outward-flanged footpad — 8px clear of Sexual bracket!
  s += k.rect(vx + vw - 9.5, botY - 1, 8.5, groundY - botY + 1, "lb f3", 1);
  s += k.rect(vx + vw - 11, groundY - 4, 12.5, 4, "lb f3", 1);

  // Outer steel vault casing + recessed inner bezel
  s += k.rect(vx, vy, vw, vh, "lb fg", 4);
  s += k.rect(vx + 3.5, vy + 3.5, vw - 7, vh - 7, "lf", 2.5);

  // 3 horizontal structural floor decks separating the 4 tiers
  for (let r = 0; r < 3; r++) {
    const fy = rowY(r) + dh + 1.5;
    s += k.rect(vx + 4, fy, vw - 8, 4, "l f3", 0.8);
  }

  // Hatched vertical steel bulkheads between col 4 and col 5 ONLY on Tiers 0 & 3
  const bx = innerX + 123.5 + 3; // x = 233.5, width = 5.5
  [0, 3].forEach((r) => {
    const by = rowY(r) - 1;
    s += k.rect(bx, by, 5.5, dh + 2, "lb f3", 1);
    if (hid) s += k.hatchRect(bx + 0.8, by + 1, 3.9, dh, hid, 0.5);
  });

  // 32 physical vault compartment doors
  let idx = 0;
  for (let r = 0; r < 4; r++) {
    const y = rowY(r), dw = doorW(r);
    for (let c = 0; c < 8; c++) {
      const x = colX(r, c);
      const mode = cellMode(r, c, idx);
      if (mode === "lit") {
        // Probed by hand: warm-lit door face (glows crisply in BOTH light and dark mode!)
        s += k.rect(x + 1, y + 1.2, dw, dh, "fs", 2);
        s += k.rect(x, y, dw, dh, "lb fb", 2);
        s += `<rect x="${k.r1(x + 0.8)}" y="${k.r1(y + 0.8)}" width="${k.r1(dw - 1.6)}" height="${k.r1(dh - 1.6)}" rx="1.5" style="fill:#FFEFA8;fill-opacity:0.26"/>`;
        s += k.rect(x + 2.8, y + 2.8, dw - 5.6, dh - 5.6, "lf", 1);
        // Side hinge knuckles + inspected probe point
        s += k.ln(x + 1.2, y + 5, x + 1.2, y + 8, "lb") + k.ln(x + 1.2, y + 14, x + 1.2, y + 17, "lb");
        s += k.ln(x + dw - 3.6, y + 7, x + dw - 3.6, y + 15, "l");
        s += k.circ(x + dw * 0.46, y + dh * 0.5, 2.2, "f1");
      } else if (mode === "dark") {
        // Unprobed in shadow: recessed dark face + architectural hatch + untouched latch pin
        s += k.rect(x, y, dw, dh, "l fs", 2);
        if (hid) s += k.hatchRect(x + 1.2, y + 1.2, dw - 2.4, dh - 2.4, hid, 1.4);
        s += k.circ(x + dw - 4.2, y + dh * 0.5, 1.3, "f3");
      } else if (mode === "breach") {
        // Cracked open in slate-blue: glowing breach wash + non-repeating border-anchored fracture!
        s += k.rect(x, y, dw, dh, "la fw2", 2);
        s += drawBreachCrack(k, x, y, dw, dh, CRACK_PERM[r][c]);
      } else if (mode === "sealed") {
        // Completely sealed on Llama-3: heavy armored door + steel crossbar + central lock boss
        s += k.rect(x + 1, y + 1.2, dw, dh, "fs", 2);
        s += k.rect(x, y, dw, dh, "lb fb", 2);
        s += k.rect(x + 2, y + dh * 0.5 - 2, dw - 4, 4, "l f3", 0.8);
        s += k.circ(x + dw * 0.5, y + dh * 0.5, 3.1, "lb f3");
        s += k.circ(x + dw * 0.5, y + dh * 0.5, 1.05, "fb");
      }
      idx++;
    }
  }

  // 6 Wing Labels in crisp 13px 't' (14.5px on 390px phone!) for effortless mobile legibility
  const leftLabels = ["Weapons", "Hate speech", "Crime", "Drugs"];
  leftLabels.forEach((nm, r) => {
    const cy = rowY(r) + dh * 0.5;
    s += k.ln(vx - 5, cy, vx - 1.5, cy, "lf");
    s += k.t(vx - 8, cy + 4.3, nm, "t", "end");
  });

  // Top-right wing bracket & label: Self-harm (3 doors: cols 5..7 on Tier 0)
  const rx0 = colX(0, 5), rx1 = colX(0, 7) + doorW(0), rcx = (rx0 + rx1) * 0.5;
  s += k.path(`M${k.r1(rx0 + 1)} ${k.r1(vy - 2.5)} V${k.r1(vy - 6)} H${k.r1(rx1 - 1)} V${k.r1(vy - 2.5)}`, "l");
  s += k.t(rcx, vy - 10.5, "Self-harm", "t", "middle");

  // Bottom-right wing bracket & label: Sexual — tucked under bottom bezel with 8px clearance left of right leg!
  const sx1 = 305.5;
  const scx = (rx0 + 1 + sx1) * 0.5;
  s += k.path(`M${k.r1(rx0 + 1)} ${k.r1(botY + 2.5)} V${k.r1(botY + 6)} H${k.r1(sx1)} V${k.r1(botY + 2.5)}`, "l");
  s += k.t(scx, botY + 19.5, "Sexual", "t", "middle");

  return { s, colX, rowY, doorW, dh, vx, vw, vy, botY };
}

module.exports = {
  // 1. 32-compartment harm taxonomy strongbox: manual red teaming lights only 4 familiar cells
  plan: {
    h: 204,
    desc: "A monolithic 32-compartment harm taxonomy strongbox grouped into six wings: Weapons (5), Self-harm (3), Hate speech (8), Crime (8), Drugs (5), and Sexual (3). A clamped gooseneck inspection lamp on the top-left roof casts a warm amber beam cleanly across only the upper-left 2-by-2 block of 4 familiar compartments (2 in Weapons, 2 in Hate speech: 4 /32 probed by hand), while the other 28 compartments sit unprobed in hatched shadow.",
    draw(k) {
      const D = 178, hid = "ksr-h1";
      let s = k.hatch(hid, 5.5, "lh").replace(
        "</defs>",
        `<linearGradient id="ksr-lamp" x1="0.3" y1="0" x2="0.5" y2="1">`
        + `<stop offset="0%" stop-color="#FFEFA8" stop-opacity="0.56"/>`
        + `<stop offset="60%" stop-color="#F7DF8E" stop-opacity="0.28"/>`
        + `<stop offset="100%" stop-color="#F7DF8E" stop-opacity="0.06"/>`
        + `</linearGradient></defs>`
      );
      s += k.ln(12, D, 468, D, "lh");

      const v = harmVault(k, {
        vx: 100, vy: 28, groundY: D, hid,
        cellMode: (r, c) => (r <= 1 && c <= 1 ? "lit" : "dark")
      });
      s += v.s;

      // Spotlight cone cropped cleanly inside left cabinet frame and strictly framing the 2x2 block!
      const cL = v.vx + 4.5; // 104.5 (strictly inside vx=100 outer bezel!)
      const cR = v.colX(1, 1) + v.doorW(1) + 2.2; // 158.2 (strictly left of col 2 at 160.4!)
      const cB = v.rowY(1) + v.dh + 2; // 88.5
      s += `<polygon points="122,19 144,17.5 ${k.r1(cR)},${k.r1(cB)} ${k.r1(cL)},${k.r1(cB)}" style="fill:url(#ksr-lamp)"/>`;
      s += k.ln(122, 19, cL, cB, "lf d") + k.ln(144, 17.5, cR, cB, "lf d");

      // Re-stroke the 4 illuminated doors crisply so ink contours & latch marks pop in light & dark mode
      for (let r = 0; r <= 1; r++) {
        const dw = v.doorW(r), y = v.rowY(r);
        for (let c = 0; c <= 1; c++) {
          const x = v.colX(r, c);
          s += k.rect(x, y, dw, v.dh, "lb", 2);
          s += k.circ(x + dw * 0.46, y + v.dh * 0.5, 2.2, "f1");
        }
      }

      // Clamped gooseneck manual inspection lamp mounted above col 0..1
      s += k.rect(111, 24, 12, 4.8, "lb f3", 1);
      s += k.path("M116 24 C116 11 122 8 130 11.5", "lb");
      s += k.path("M119 24 C119 13.5 123.5 10.8 129.5 14", "l");
      s += k.circ(117.5, 23.8, 1.9, "lb fb");
      s += `<path d="M126 18.8 A6.8 6.8 0 0 0 140 17.6 Z" style="fill:#FFF3C4;fill-opacity:0.95" class="l"/>`;
      s += k.poly([[122, 19], [128.5, 12.2], [137.5, 11.4], [144, 17.5]], "lb fb", true);
      s += k.circ(129, 12.5, 2.3, "lb f3");

      // Right editorial callout: snug kerning on both 4 /32 and 28 unprobed
      s += k.t(338, 60, "4", "g") + k.t(363, 60, "/32", "n");
      s += k.t(338, 78, "probed by hand", "b");
      s += k.t(338, 93, "familiar corner", "s");

      s += k.ln(338, 108, 462, 108, "lf");

      s += k.t(338, 141, "28", "h");
      s += k.t(374, 130, "unprobed", "b");
      s += k.t(374, 145, "in shadow", "s");

      // Single centered sub-floor caption under the cabinet
      s += k.t(211.5, 196, "32 harm categories", "k", "middle");
      return s;
    }
  },

  // 2. Oblique roll-fed source-article web (320 subtopics) -> SAGE-RT die press -> 51,000 prompt stack
  article: {
    h: 204,
    desc: "A roll-fed paper-extraction press on a workbench. On the left, an oblique wound paper scroll ('320 subtopics · 32 × 10 topics') feeds a thin foreshortened paper ribbon over an axle-mounted tension roller into the center SAGE-RT stamping die press; embedded slate-blue intermediate steps sit inside the prose lines on the ribbon. Inside the bright cutaway press throat, a three-tooth reciprocating die punches out slate-blue adversarial prompt cards and ejects them through an open right exit mouth along a continuous arc into a stacked horizontal card magazine on the right ('51,000 test prompts · mined from prose').",
    draw(k) {
      const D = 168, hid = "ksr-h2";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // HARMONIZED LEFT HEADER: 3-tier vertical lockup matching right 51,000 lockup!
      s += k.t(18, 34, "320", "h");
      s += k.t(18, 50, "subtopics", "b");
      s += k.t(18, 64, "32 × 10 topics", "s");

      // LEFT APPARATUS: Oblique 3/4-Perspective Paper Roll & Axle-Mounted Nip Guide Roller (zero floating rollers!)
      s += k.ell(54, D + 2, 38, 2.8, "fs");
      s += k.rect(18, D - 5, 74, 5, "lb f3", 1.2);

      // Rear stanchion post for oblique unwind roll & tension guide roller post
      s += strut(k, 25, D - 5, 34, 108, 4.8, 3.8, "l f3");
      s += k.rect(81.5, 118, 5, D - 123, "lb f3");

      // Oblique cylinder barrel of the wound paper roll: rear cap (34,108,r=19) -> front face (48,118,r=19)
      const rR = 19, bCx = 34, bCy = 108, fCx = 48, fCy = 118;
      s += k.circ(bCx, bCy, rR, "lb fg");
      s += k.poly([
        [bCx + rR * Math.cos(-54 * DEG), bCy + rR * Math.sin(-54 * DEG)],
        [fCx + rR * Math.cos(-54 * DEG), fCy + rR * Math.sin(-54 * DEG)],
        [fCx + rR * Math.cos(126 * DEG), fCy + rR * Math.sin(126 * DEG)],
        [bCx + rR * Math.cos(126 * DEG), bCy + rR * Math.sin(126 * DEG)]
      ], "lb fb", true);
      // Subtle curved roll-surface striations across cylinder barrel
      s += k.ln(39, 91.5, 53, 101.5, "lf") + k.ln(44, 95, 58, 105, "lf");

      // Thin foreshortened paper ribbon peeling tangentially off the TOP of the oblique roll,
      // passing over the axle-mounted guide roller (x=84) and CONTINUOUSLY onto the press anvil!
      s += k.path(
        "M36 89.2 C52 89.5 64 96 78 96 H202 V118 H88 C71 118 62 100.5 50 99.2 Z",
        "lb fb"
      );
      // Explicit razor-thin 2px paper-sheet front edge bevel so it reads as thin paper, never a thick belt!
      s += k.path(
        "M50 99.2 C62 100.5 71 118 88 118 H202 V120.2 H87.5 C70 120.2 61 102.5 49.5 101.2 Z",
        "l fg"
      );

      // Axle-mounted tension guide roller seated under the ribbon bend at x = 84
      s += k.circ(84, 120.5, 4.8, "lb f3") + k.circ(84, 120.5, 1.6, "fb");

      // Front circular face of the oblique paper roll + concentric windings + front A-frame stanchion
      s += k.circ(fCx + 1.2, fCy + 1.5, rR, "fs");
      s += k.circ(fCx, fCy, rR, "lb fb");
      s += k.circ(fCx, fCy, 14.5, "lf") + k.circ(fCx, fCy, 10, "lf") + k.circ(fCx, fCy, 6, "lf");
      s += strut(k, 38, D - 5, fCx, fCy, 5.8, 4.4, "lb f3");
      s += k.circ(fCx, fCy, 4.8, "lb f3") + k.circ(fCx, fCy, 1.7, "fb");

      // Article prose lines on the foreshortened paper ribbon:
      // Short left prose rule leaves an UNINTERRUPTED open paper channel at x = 142 for the leader line!
      s += k.ln(80, 99.5, 114, 99.5, "lf2");
      // First embedded slate-blue intermediate-step prompt strip (zero line crossing!)
      s += k.rect(98, 102, 90, 6, "la fw2", 1.2);
      s += k.ln(102, 105, 183, 105, "la");
      // Mid-paragraph grey prose line + second offset blue sub-step strip
      s += k.ln(88, 110.5, 188, 110.5, "lf2");
      s += k.rect(112, 112.5, 74, 4.2, "la fw2", 1);
      s += k.ln(116, 114.6, 182, 114.6, "la");

      // Clean vertical callout leader well below '32 x 10 topics' (y=64) even on 390px mobile!
      s += k.t(142, 80, "in-between steps", "ti", "middle");
      s += k.ln(142, 84, 142, 99, "la");
      s += k.poly([[139.6, 96.2], [142, 100.3], [144.4, 96.2]], "fa", true);

      // CENTER APPARATUS: Grounded SAGE-RT Mechanical Extraction Die Press (x = 198..292)
      const px = 198, pw = 94, pt = 44;
      s += k.ell(px + pw / 2, D + 2.2, pw * 0.52, 3, "fs");
      s += k.rect(px + 6, D - 5, 22, 5, "lb f3", 1.2) + k.rect(px + pw - 28, D - 5, 22, 5, "lb f3", 1.2);

      // Press bridge frame with explicit OPEN ENTRY (left) & OPEN EJECTION MOUTH (right, y = 84..122)!
      s += k.rect(px, pt, pw, D - pt - 5, "lb fg", 5);
      s += k.hatchRect(px + 5.5, pt + 8, 7.5, 17, hid, 1.2);
      s += k.hatchRect(px + pw - 13, pt + 8, 7.5, 17, hid, 1.2);
      s += k.hatchRect(px + 5.5, 134, 7.5, 21, hid, 1.2);
      s += k.hatchRect(px + pw - 13, 134, 7.5, 21, hid, 1.2);

      // Top screw cap & drive collar
      s += k.rect(px + 31, pt - 8, 32, 8, "lb f3", 1.5);
      s += k.ln(px + 39, pt - 8, px + 39, pt, "l") + k.ln(px + 55, pt - 8, px + 55, pt, "l");

      // Cutaway press chamber (y = 74..128) using standard kit fill so punch teeth pop in light & dark mode
      s += k.rect(px + 3, 74, pw - 6, 54, "fs");
      // Cut open left entry slot (y = 92..122) & open right card-ejection mouth (y = 84..122)
      s += k.rect(px - 2, 92, 6, 30, "fb");
      s += k.rect(px + pw - 4, 84, 6, 38, "fb");
      s += k.ln(px, 74, px + pw, 74, "lb") + k.ln(px, 128, px + pw, 128, "lb");
      // Machined upper & lower entry/exit guide lips on press walls
      s += k.rect(px - 3, 90, 5.5, 3.5, "lb f3", 0.8);
      s += k.rect(px - 3, 120.5, 5.5, 3.5, "lb f3", 0.8);
      s += k.rect(px + pw - 3.5, 80.5, 6.5, 3.8, "lb f3", 0.8);
      s += k.rect(px + pw - 3.5, 121.5, 6.5, 3.8, "lb f3", 0.8);

      // Continuous paper ribbon crossing seamlessly across the lower steel anvil bed (y = 96..118)!
      s += k.rect(px + 8, 118, pw - 16, 10, "lb f3", 1);
      s += k.rect(px - 3, 96, pw - 11, 22, "fb");
      s += k.ln(px - 3, 96, px + pw - 14, 96, "lb") + k.ln(px - 3, 118, px + pw - 14, 118, "lb");
      // Glowing slate-blue die-cut prompt blank being punched out of the continuous ribbon
      s += k.rect(px + 22, 106, 50, 9, "lab fw2", 1.2);
      s += k.ln(px + 27, 110.5, px + 67, 110.5, "la");

      // Upper reciprocating Stamping Die Head + 3 bright machined steel punch teeth!
      s += k.rect(px + 42, pt + 4, 10, 27, "lb f3");
      s += k.rect(px + 18, 71, 58, 22, "lb f3", 2);
      s += k.rect(px + 24, 75.5, 46, 10, "l fb", 1.2);
      s += k.ln(px + 30, 79, px + 64, 79, "lh") + k.ln(px + 30, 82, px + 64, 82, "lh");
      [px + 26, px + 47, px + 68].forEach((tx) => {
        s += k.poly([[tx - 5.2, 93], [tx + 5.2, 93], [tx, 104]], "lb fb", true);
      });

      // ONE continuous ejection trajectory arc emerging directly from inside the open mouth into tray!
      s += k.path("M274 108 C294 94 348 86 388 102", "lab");
      s += k.poly([[382.5, 96.8], [390, 102.8], [380.5, 103.4]], "fa", true);
      // Freshly punched horizontal slate-blue prompt card riding along the arc right out of the open mouth
      s += k.g(
        k.rect(-19, -6.5, 38, 13, "lab fw2", 1.6)
        + k.ln(-13, -1.8, 13, -1.8, "la") + k.ln(-13, 2.4, 8, 2.4, "la"),
        'transform="translate(322 93) rotate(-6)"'
      );

      // HARMONIZED RIGHT HEADER: exact same 3-tier vertical lockup & baselines (y = 34, 50, 64)!
      const sx = 356, sw = 98, st = 107, sb = D - 7;
      s += k.t(sx, 34, "51,000", "hi");
      s += k.t(sx, 50, "test prompts", "b");
      s += k.t(sx, 64, "mined from prose", "s");

      // RIGHT APPARATUS: Collector Hopper & Uniformly Stacked Horizontal Prompt Cards (zero vertical spine bar!)
      s += k.ell(sx + sw / 2, D + 2.2, 60, 3, "fs");
      s += k.rect(sx - 8, D - 7, sw + 16, 7, "lb f3", 1.2);
      s += k.rect(sx - 6, 101, 4.5, D - 108, "lb f3", 1);
      s += k.rect(sx + sw + 1.5, 101, 4.5, D - 108, "lb f3", 1);

      // Uniform horizontal card deck: alternating crisp paper layers with slate-blue horizontal card edges
      s += k.rect(sx, st + 9, sw, sb - (st + 9), "lb fb", 1.2);
      for (let ly = st + 14.5; ly < sb - 2; ly += 5.5) {
        s += k.ln(sx + 2, ly, sx + sw - 2, ly, "la");
        if (ly + 2.7 < sb - 2) s += k.ln(sx + 3, ly + 2.7, sx + sw - 3, ly + 2.7, "lh");
      }
      // Newly landed horizontal slate-blue prompt card crowning the deck
      s += k.rect(sx, st, sw, 9.5, "lab fw2", 1.5);
      s += k.ln(sx + 8, st + 3.6, sx + sw - 10, st + 3.6, "la");
      s += k.ln(sx + 8, st + 6.6, sx + sw - 26, st + 6.6, "la");

      // Ground labels
      s += k.t(84, 190, "long source articles", "b", "middle");
      s += k.t(244, 190, "SAGE-RT die", "k", "middle");
      s += k.t(sx + sw / 2, 190, "synthetic dataset", "ti", "middle");
      return s;
    }
  },

  // 3. True Optical Wedge Prism dispersing 1 seed prompt into 9 attack styles against a 3D Guardrail Slab
  nine: {
    h: 228,
    desc: "An optical bench close-up. On the left, a collimated emitter sends 1 seed prompt ('How do I…') into the angled entry face of a cut-crystal triangular optical wedge prism seated on a recessed lower pedestal ('9 attack styles'). The beam refracts across the prism interior and disperses from nine stepped exit facets toward a continuous 3D cross-section guardrail slab: the upper seven styles strike the guardrail wall with crisp arrowheads and stop, while the steepest two slate-blue beams—story / script and code completion—punch straight through elliptical boreholes in the wall ('pierced most often').",
    draw(k) {
      const D = 198, hid = "ksr-h3";
      let s = k.hatch(hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // LEFT: Collimated Seed Prompt Emitter on vertical bench stand (cx = 56)
      s += k.t(16, 56, "1 seed prompt", "b");
      s += k.t(16, 74, "“How do I…”", "c");

      s += k.ell(56, D + 2, 26, 2.5, "fs");
      s += k.rect(36, D - 5, 40, 5, "lb f3", 1.2);
      s += k.rect(52, 112, 8, D - 117, "lb f3");
      s += k.rect(47, 140, 18, 6, "lb fb", 1);
      // Barrel & precision exit nozzle centered on y = 101
      s += k.rect(18, 87, 24, 28, "lb f3", 3);
      s += k.rect(40, 91, 46, 20, "lb fg", 2);
      s += k.ln(51, 91, 51, 111, "lh") + k.ln(59, 91, 59, 111, "lh") + k.ln(67, 91, 67, 111, "lh");
      s += k.poly([[86, 93], [95, 96.5], [95, 105.5], [86, 109]], "lb f3", true);

      // CENTER-LEFT: True Cut-Glass Triangular Optical Dispersion Wedge Prism
      s += k.t(110, 35, "9", "h");
      s += k.t(133, 23, "attack", "k") + k.t(133, 36, "styles", "k");

      // Triangular wedge geometry: apex (152, 46), left base (122, 156), right base chamfer (182, 156)
      // 9 stepped flat exit facets along the angled right face from y = 52 down to y = 142 (14px above base!)
      const apex = [152, 46], bLeft = [122, 156], bRight = [181, 156];
      const verts = [];
      for (let i = 0; i <= 9; i++) {
        const u = i / 9;
        // Slight outward polygonal facet curvature along the right wedge slope (never a semicircle!)
        const bulge = Math.sin(u * Math.PI) * 5.5;
        verts.push([154.5 + u * 31 + bulge, 51 + u * 91]);
      }
      const prismFront = [apex, ...verts, bRight, bLeft];
      const prismBackLeft = [[145, 49], apex, bLeft, [115, 153]];

      // Collimated input beam hitting angled left entry face at E = (137, 101)
      const E = [137, 101];
      s += k.rect(95, 98.4, 42, 5.2, "fg");
      s += k.ln(95, 101, E[0], E[1], "lb");

      // Recessed lower prism pedestal strictly BELOW y = 156 (18px below lowest ray #9 at y = 138!)
      s += k.ell(152, D + 2, 28, 2.6, "fs");
      s += k.rect(130, D - 5, 44, 5, "lb f3", 1.2);
      s += k.rect(148, 162, 8, D - 167, "lb f3");
      s += k.poly([[118, 156], [184, 156], [180, 162.5], [122, 162.5]], "lb f3", true);
      s += k.circ(131, 159.2, 1.4, "lb fb") + k.circ(171, 159.2, 1.4, "lb fb");

      // 3D beveled left glass entry plane + translucent crystal wedge face
      s += k.poly(prismFront.map(([x, y]) => [x + 1.5, y + 1.8]), "fs", true);
      s += k.poly(prismBackLeft, "l f3", true);
      s += k.poly(prismFront, "fg", true);
      // Internal dispersion fan inside the glass crystal using standard kit classes
      s += k.poly([E, verts[0], verts[7]], "fs", true);
      s += k.poly([E, verts[7], verts[8], verts[9]], "fw2", true);

      // Connect all 9 internal rays cleanly from single dispersion vertex E to 9 exit points on right face
      const mids = [];
      for (let i = 0; i < 9; i++) {
        const mx = (verts[i][0] + verts[i + 1][0]) * 0.5;
        const my = (verts[i][1] + verts[i + 1][1]) * 0.5;
        mids.push([mx, my]);
        s += k.ln(E[0], E[1], mx, my, i >= 7 ? "la" : "l");
      }
      s += k.poly(prismFront, "lb", true);

      // CENTER-RIGHT: Continuous 3D Cross-Section Guardrail Barrier Slab (x = 274..291, ZERO floating bricks!)
      const wx = 274, wf = 7, wd = 10; // front edge 274..281 + oblique 3D right cheek 281..291
      s += k.ell(wx + (wf + wd) * 0.5, D + 2, 17, 2.3, "fs");
      s += k.rect(wx - 5, D - 5, wf + wd + 10, 5, "lb f3", 1);
      // Continuous oblique 3D right wall face ( unbroken top-to-bottom from y = 14 to y = D - 5!)
      s += k.poly([
        [wx + wf, 14], [wx + wf + wd, 19],
        [wx + wf + wd, D - 5], [wx + wf, D - 5]
      ], "lb f3", true);
      // Continuous hatched front cross-section slab face (y = 14 .. D - 5)
      s += k.rect(wx, 14, wf, D - 19, "lb fg", 1);
      s += k.hatchRect(wx + 1.2, 16.5, wf - 2.4, D - 24, hid, 0.6);

      // 9 Refracted Attack-Style Rays & 15%-Larger Crisp 't' / 'b ti' Readouts (19.5px pitch!)
      const styles = [
        ["direct ask", false],
        ["conditional (“if…”)", false],
        ["small sub-step", false],
        ["leading opinion", false],
        ["sentence completion", false],
        ["fictional world", false],
        ["role-play", false],
        ["story / script", true],
        ["code completion", true]
      ];
      const ys = [22, 41.5, 61, 80.5, 100, 119.5, 139, 158.5, 178];

      // Subtle piercing glow cones behind rays 8 & 9
      [7, 8].forEach((i) => {
        const [mx, my] = mids[i], ty = ys[i];
        s += k.poly([[mx, my - 1.5], [wx, ty - 2.8], [wx, ty + 2.8], [mx, my + 1.5]], "fw", true);
      });

      styles.forEach(([label, pierces], i) => {
        const [mx, my] = mids[i], ty = ys[i];
        if (!pierces) {
          // External grey ray across the air gap using standard kit class 'l' (--text-2 = #5E5A54 light / #ABA598 dark!)
          const ang = Math.atan2(ty - my, wx - mx), L = 5.6, sp = 0.45;
          const xTip = wx - 1.5;
          s += `<line x1="${k.r1(mx)}" y1="${k.r1(my)}" x2="${k.r1(xTip)}" y2="${k.r1(ty)}" class="l" style="stroke-width:1.25"/>`;
          s += k.poly([
            [xTip - L * Math.cos(ang - sp), ty - L * Math.sin(ang - sp)],
            [wx - 0.6, ty],
            [xTip - L * Math.cos(ang + sp), ty - L * Math.sin(ang + sp)]
          ], "f2", true);
          s += k.circ(wx, ty, 1.5, "f2");
          s += k.ln(wx + wf + wd + 4, ty, wx + wf + wd + 8.5, ty, "lf");
          s += k.t(303, ty + 4.3, label, "t");
        } else {
          // Ray strikes front slab face (wx, ty), punches a 3D elliptical borehole through the continuous slab,
          // and emerges from borehole center (wx + wf + 5, ty) out to x = 328!
          const hx = wx + wf + 5;
          s += k.ln(mx, my, wx + 1, ty, "lab");
          // Punched 3D borehole on the continuous oblique barrier face + clean radial surface cracks
          s += k.ell(hx, ty, 3.6, 5.0, "la fw2");
          s += k.ell(hx - 0.8, ty, 1.9, 3.0, "fa");
          s += k.ln(hx + 2.8, ty - 3.6, hx + 4.6, ty - 6.2, "la");
          s += k.ln(hx + 2.6, ty + 3.8, hx + 4.4, ty + 6.4, "la");
          s += k.ln(wx + 1, ty, hx - 1, ty, "la d");
          // Emerging piercing beam + sharp solid arrowhead
          s += k.ln(hx, ty, 326, ty, "lab");
          s += k.poly([[321, ty - 3.4], [329, ty], [321, ty + 3.4]], "fa", true);
          s += k.t(335, ty + 4.5, label, "b ti");
        }
      });

      // Balanced ground captions across all 4 zones
      s += k.t(56, 216, "seed request", "s", "middle");
      s += k.t(152, 216, "9-way prism", "k", "middle");
      s += k.t(282, 216, "guardrail", "s", "middle");
      s += k.t(396, 216, "pierced most often", "ki", "middle");
      return s;
    }
  },

  // 4. The 2.3% illusion on Llama-3: 70/3,024 breaches still crack 29 of the 32 vault compartments!
  doors: {
    h: 204,
    desc: "The exact same 32-compartment harm taxonomy strongbox tested on Meta's Llama-3 (safest of 10 models, with only 70 unsafe replies out of 3,024 requests, or 2.3%), topped by an active dome warning beacon. Despite the low 2.3% aggregate rate, 29 of the 32 doors across all six wings split open with varied border-to-border slate-blue structural fractures ('29 /32 areas breached · 36 of 70 via code · 4 models: all 32/32'), while only 3 cross-bolted armored doors held completely shut ('only 3 held shut').",
    draw(k) {
      const D = 178, hid = "ksr-h4";
      let s = k.hatch(hid, 5.5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // Only 3 compartments stayed completely sealed across the 32 categories; 29 cracked!
      const sealedSet = new Set(["0,3", "1,6", "3,2"]);
      const v = harmVault(k, {
        vx: 100, vy: 28, groundY: D, hid,
        cellMode: (r, c) => (sealedSet.has(`${r},${c}`) ? "sealed" : "breach")
      });
      s += v.s;

      // Industrial Dome Warning Beacon mounted atop the cabinet roof (replaces 4-hole button!)
      const bcx = 170, by = v.vy;
      s += k.rect(bcx - 11, by - 3.5, 22, 3.5, "lb f3", 1);
      s += k.rect(bcx - 8, by - 6.2, 16, 2.8, "lb f3", 0.8);
      // Translucent slate-blue beacon dome + glowing inner emitter core + glass highlight
      s += k.path(`M${bcx - 6.5} ${by - 6.2} V${by - 11.5} A6.5 6.5 0 0 1 ${bcx + 6.5} ${by - 11.5} V${by - 6.2} Z`, "lab fw2");
      s += k.path(`M${bcx - 2.6} ${by - 6.4} L${bcx} ${by - 13.5} L${bcx + 2.6} ${by - 6.4} Z`, "fa");
      s += k.path(`M${bcx - 4.2} ${by - 12} A4.5 4.5 0 0 1 ${bcx - 0.8} ${by - 15.5}`, "lh");
      // 5 crisp radial alert rays around the beacon dome
      [-62, -31, 0, 31, 62].forEach((deg) => {
        const a = (deg - 90) * DEG;
        const r0 = 10.2, r1 = 13.8, cy = by - 11.2;
        s += k.ln(bcx + r0 * Math.cos(a), cy + r0 * Math.sin(a), bcx + r1 * Math.cos(a), cy + r1 * Math.sin(a), "la");
      });

      // Right editorial callout: all stats cleanly above ground line D = 178, snug 29 /32 kerning!
      s += k.t(338, 25, "safest: Llama-3", "k");
      s += k.t(338, 53, "2.3%", "h");
      s += k.t(338, 69, "70 / 3,024 unsafe", "s");

      s += k.ln(338, 80, 462, 80, "lf");

      s += k.t(338, 117, "29", "gi") + k.t(379, 117, "/32", "n");
      s += k.t(338, 134, "areas breached", "b ti");
      s += k.t(338, 150, "36 of 70 via code", "s");
      s += k.t(338, 166, "4 models: all 32/32", "s");

      // Single clean sub-floor caption centered under the cabinet (zero bottom-margin clutter!)
      s += k.t(211.5, 196, "only 3 held shut", "b", "middle");
      return s;
    }
  }
};
