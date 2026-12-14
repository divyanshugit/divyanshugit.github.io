// Drawings for "VERA: Validation and Enhancement for Retrieval Augmented
// systems" (birur2024vera, arXiv:2409.15364v1).
// Central editorial metaphor: an Editorial Fact-Checker's Desk —
// pre-generation context-trimming shears and post-generation proofreader markup.
// Slate-blue accent marks one thing everywhere: verified relevant signal,
// proofread claim revision, and the resulting drop in hallucinations / rise in QA accuracy.

// Scoped dark-mode luminance boost & editorial proofreader utilities (strictly inside .pa)
function veraDefs(k, hid, step = 5, cls = "lh") {
  const base = hid ? k.hatch(hid, step, cls) : "<defs></defs>";
  const css = `<style>`
    + `.pa .vera-mute{fill:var(--text-2)}`
    + `.pa .vera-dim{stroke:color-mix(in srgb,var(--text-3) 72%,var(--bg));stroke-width:1}`
    + `.pa .vera-halo{paint-order:stroke;stroke:var(--bg);stroke-width:3.6px;stroke-linejoin:round}`
    + `.pa .vera-del{fill:var(--text-3);text-decoration:line-through;text-decoration-color:var(--link);text-decoration-thickness:1.7px}`
    + `.pa text.vera-rev{fill:var(--link);font-weight:700}`
    + `@media (prefers-color-scheme:dark){`
    + `:root:not([data-theme="light"]) .pa .vera-hi{fill:#7CC0FF}`
    + `:root:not([data-theme="light"]) .pa text.vera-rev{fill:#7CC0FF}`
    + `:root:not([data-theme="light"]) .pa .vera-del{text-decoration-color:#7CC0FF}`
    + `:root:not([data-theme="light"]) .pa .vera-la{stroke:#7CC0FF}`
    + `:root:not([data-theme="light"]) .pa .vera-fa{fill:#7CC0FF}`
    + `:root:not([data-theme="light"]) .pa .vera-dim{stroke:#726C5F}`
    + `}`
    + `:root[data-theme="dark"] .pa .vera-hi{fill:#7CC0FF}`
    + `:root[data-theme="dark"] .pa text.vera-rev{fill:#7CC0FF}`
    + `:root[data-theme="dark"] .pa .vera-del{text-decoration-color:#7CC0FF}`
    + `:root[data-theme="dark"] .pa .vera-la{stroke:#7CC0FF}`
    + `:root[data-theme="dark"] .pa .vera-fa{fill:#7CC0FF}`
    + `:root[data-theme="dark"] .pa .vera-dim{stroke:#726C5F}`
    + `</style>`;
  return base.replace("</defs>", css + "</defs>");
}

// Dog-eared physical paper sheet with optional drop shadow
function dogSheet(k, x, y, w, h, { fold = 10, cls = "lb fb", foldCls = "l fg", shadow = true } = {}) {
  let s = shadow ? k.rect(x + 2, y + 2.4, w, h, "fs", 1.8) : "";
  if (fold > 0) {
    s += k.poly([
      [x, y], [x + w - fold, y], [x + w, y + fold],
      [x + w, y + h], [x, y + h]
    ], cls, true);
    s += k.poly([
      [x + w - fold, y], [x + w - fold, y + fold], [x + w, y + fold]
    ], foldCls, true);
  } else {
    s += k.rect(x, y, w, h, cls, 2);
  }
  return s;
}

// Knurled paper-feed pinch roller seated flush on a machine port
function pinchRoller(k, cx, cy, r = 3.4) {
  return k.circ(cx, cy, r, "lb f3") + k.circ(cx, cy, 1.1, "fb");
}

// Precision horizontal editorial stripping blade (kept cleanly separate from the blue signal box!)
function shearBlade(k, x0, x1, cy) {
  const bh = 4.8, top = cy - bh / 2;
  let s = "";
  // Left pivot lug locking onto cutting bed rail
  s += k.rect(x0 - 4, cy - 4.2, 9, 8.4, "lb f3", 1.2);
  s += k.circ(x0 + 0.5, cy, 1.3, "fb");
  // Machined steel straightedge blade bar
  s += k.rect(x0 + 5, top, x1 - x0 - 5, bh, "lb f3", 0.8);
  s += k.ln(x0 + 7, cy, x1 - 3, cy, "lh");
  // Right ergonomic shear grip (`lb fb` so it stays crisp in light & dark mode)
  s += k.rect(x1 - 1, cy - 2, 5, 4, "lb f3", 0.8);
  s += k.poly([
    [x1 + 3.5, cy - 3.4], [x1 + 18, cy - 4.5],
    [x1 + 20, cy], [x1 + 18, cy + 4.5], [x1 + 3.5, cy + 3.4]
  ], "lb fb", true);
  s += k.circ(x1 + 9, cy, 1.2, "f2");
  return s;
}

// Corner editorial crop registration marks framing an isolated passage
function cropMarks(k, x, y, w, h, arm = 5, cls = "la vera-la") {
  return k.path(
    `M${k.r1(x)} ${k.r1(y + arm)} V${k.r1(y)} H${k.r1(x + arm)} `
    + `M${k.r1(x + w - arm)} ${k.r1(y)} H${k.r1(x + w)} V${k.r1(y + arm)} `
    + `M${k.r1(x)} ${k.r1(y + h - arm)} V${k.r1(y + h)} H${k.r1(x + arm)} `
    + `M${k.r1(x + w - arm)} ${k.r1(y + h)} H${k.r1(x + w)} V${k.r1(y + h - arm)}`,
    cls
  );
}

module.exports = {
  // 1. Cohesive RAG document-feed desk: Query -> Retriever -> Fixed-size chunks (1 blue fact + grey noise) -> Generator LLM
  desk: {
    h: 198,
    desc: "An editorial RAG desk seated on a ground line. On the left, a Query slip slides along an intake shelf into a retriever corpus hopper (while a dashed bypass line with symmetrical clearance carries the question overhead to the generator). Through a flush roller slot on the retriever's right wall, a stack of fixed-size document chunks travels across a continuous paper conveyor bridge toward the generator LLM; inside the front chunk, one highlighted blue fact line sits buried among six grey off-topic padding lines. On the right, the generator LLM writes a draft sheet.",
    draw(k) {
      const D = 158, hid = "vera-h1";
      let s = veraDefs(k, hid, 5, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // Overhead question bypass line with symmetrical 8px clearance at BOTH start and end!
      s += k.circ(50, 66, 2, "f2");
      s += k.path("M50 66 V22 H372 V40", "l d vera-dim");
      s += k.poly([[368.8, 36.5], [372, 42], [375.2, 36.5]], "f2", true);
      s += k.t(211, 15.5, "question passed alongside chunks", "s", "middle");

      // Continuous paper transport feed shelf & conveyor bridge spanning intake -> retriever -> chunks -> generator
      s += k.ln(14, 132, 108, 132, "l");
      s += k.ln(20, 135, 108, 135, "lf");
      s += k.rect(178, 132, 160, 5, "l fg");
      [194, 224, 256, 288, 320].forEach((rxp) => {
        s += k.circ(rxp, 134.5, 1.5, "l fb");
      });

      // LEFT: User Query sheet resting directly on the intake feed shelf (NO signpost pole!)
      s += dogSheet(k, 16, 74, 68, 54, { fold: 9, cls: "lb fb" });
      s += k.t(50, 97, "Query", "b", "middle");
      s += k.t(50, 113, "question", "s", "middle");
      s += k.arrow(89, 101, 103, 101, "l", 4.5);

      // LEFT-CENTER: Grounded Retriever Corpus Hopper (x = 108..178, y = 50..158) with flush roller throat
      const rx = 108, rw = 70, rt = 50;
      s += k.ell(rx + rw / 2, D + 2, rw * 0.48, 2.5, "fs");
      s += k.rect(rx, D - 5, rw, 5, "lb f3", 1);
      s += k.rect(rx, rt, rw, D - rt - 5, "lb fg", 4);
      s += k.hatchRect(rx + 5, rt + 56, 6, D - rt - 68, hid, 1);

      // Recessed corpus filing drawer with indexed document cards
      s += k.rect(rx + 9, rt + 8, rw - 18, 38, "l fs", 2);
      [0, 1, 2, 3].forEach((i) => {
        const sx = rx + 13 + i * 4.2, sy = rt + 13 + i * 2.8;
        s += k.rect(sx, sy, 33, 24 - i * 2, "l fb", 1.2);
        s += k.ln(sx + 4, sy + 6, sx + 25, sy + 6, "lh");
      });
      // Welded flush right output slot + emerging paper lip + twin knurled pinch rollers
      s += k.rect(rx + rw - 9, 90, 10, 24, "fb");
      s += k.path(`M${rx + rw} 90 H${rx + rw - 9} V114 H${rx + rw}`, "lb");
      s += k.rect(rx + rw - 7, 97, 10, 10, "l fb", 1);
      s += pinchRoller(k, rx + rw, 90);
      s += pinchRoller(k, rx + rw, 114);
      s += k.arrow(184, 102, 198, 102, "l", 4.5);

      // CENTER: Thick Fixed-Size Document Chunks sliding along the conveyor bridge (NO monitor stand!)
      const cx = 203, cw = 100, cy = 54, ch = 78;
      s += k.rect(cx + 8, cy - 8, cw, ch, "l fg", 2);
      s += k.rect(cx + 4, cy - 4, cw, ch, "l fb", 2);
      s += dogSheet(k, cx, cy, cw, ch, { fold: 10, cls: "lb fb", shadow: false });

      // 6 grey off-topic padding lines + 1 highlighted blue fact line establishing the signal/noise language!
      const lineLens = [76, 68, 80, 82, 72, 78, 60];
      lineLens.forEach((len, idx) => {
        const ly = cy + 14 + idx * 9;
        if (idx === 3) {
          s += k.rect(cx + 8, ly - 3.2, len + 4, 6.4, "fw2", 1.2);
          s += k.ln(cx + 11, ly, cx + 9 + len, ly, "lab vera-la");
          s += k.circ(cx + 5.5, ly, 1.6, "fa vera-fa");
        } else {
          s += k.ln(cx + 11, ly, cx + 11 + len, ly, "vera-dim");
        }
      });
      s += k.t(256, 38, "1 fact + padding", "ti vera-hi", "middle");
      // Symmetrical 6px clearance on both sides of the chunk -> generator feed arrow!
      s += k.arrow(317, 102, 332, 102, "l", 4.5);

      // RIGHT: Cutaway Generator LLM & Drafting Platen (x = 338..464, y = 50..158)
      const gx = 338, gw = 126, gt = 50;
      s += k.ell(gx + gw / 2, D + 2, gw * 0.48, 2.6, "fs");
      s += k.rect(gx, D - 5, gw, 5, "lb f3", 1);
      s += k.rect(gx, gt, gw, D - gt - 5, "lb fg", 4);
      s += k.hatchRect(gx + 5, gt + 58, 6, D - gt - 70, hid, 1);

      // Matching left intake pinch rollers
      s += pinchRoller(k, gx, 90);
      s += pinchRoller(k, gx, 114);

      // Seated 3x3 neural model core window + internal bus to platen
      s += k.model(gx + 11, gt + 13, 38, { pts: 3, cls: "l fb" });
      s += k.ln(gx + 49, gt + 32, gx + 59, gt + 32, "l");

      // Recessed drafting platen roller + emerging Draft Answer page (clean typing cursor, zero stray triangle!)
      s += k.rect(gx + 59, gt + 9, 57, 85, "l fs", 2);
      s += k.rect(gx + 57, gt + 11, 61, 5, "lb f3", 1.2);
      s += dogSheet(k, gx + 63, gt + 17, 49, 72, { fold: 8, cls: "lb fb", shadow: false });
      s += k.t(gx + 85, gt + 33, "draft", "k", "middle");
      s += k.ln(gx + 70, gt + 44, gx + 104, gt + 44, "lab vera-la");
      s += k.ln(gx + 70, gt + 53, gx + 100, gt + 53, "l");
      s += k.ln(gx + 70, gt + 62, gx + 105, gt + 62, "l");
      s += k.ln(gx + 70, gt + 71, gx + 92, gt + 71, "vera-dim");
      s += k.ln(gx + 95.5, gt + 67.5, gx + 95.5, gt + 74.5, "lab vera-la");

      // Ground captions
      s += k.t(143, 175, "retriever", "b", "middle");
      s += k.t(143, 190, "searches corpus", "s", "middle");

      s += k.t(256, 175, "fixed-size chunks", "b", "middle");
      s += k.t(256, 190, "1 fact + noise", "s", "middle");

      s += k.t(401, 175, "generator LLM", "b", "middle");
      s += k.t(401, 190, "drafts answer", "s", "middle");
      return s;
    }
  },

  // 2. Stage 1 context filtering: split top/bottom brackets for 69% trimmed waste, isolating 31% relevant WWII passage
  trim: {
    h: 208,
    desc: "Macro view of an editorial context-trimming jig seated on a ground line under an outer 'WWII retrieved chunk' header. Twin horizontal steel stripping blades isolate the central 31% relevant context on bright paper in slate-blue (with 4.5px clearance from both blades) and feed it out to the right ('31% relevant context kept'). Above and below the blades, the discarded top and bottom off-topic slabs are ghosted and hatched, gathered on the left by two separate brackets that merge into '69% off-topic noise cut' without crossing the central 31% band.",
    draw(k) {
      const D = 178, hid = "vera-h2";
      let s = veraDefs(k, hid, 8, "lh");
      s += k.ln(12, D, 468, D, "lh");

      // Outer header above the cutting jig (NOT inside the discarded top noise compartment!)
      const bx = 152, bw = 172, bt = 24, bcx = bx + bw / 2;
      s += k.t(bcx, 15, "WWII retrieved chunk", "k", "middle");

      // Grounded Editorial Cutting Bed (x = 152..324, y = 24..178 — no bar-chart ruler ticks!)
      s += k.ell(bcx, D + 2.2, bw * 0.49, 2.8, "fs");
      s += k.rect(bx, D - 4.5, bw, 4.5, "lb f3", 1);
      s += k.rect(bx, bt, bw, D - bt - 4.5, "lb fg", 4);

      // Machined right-wall pass-through aperture so the 31% signal arrow exits cleanly through open air
      s += k.rect(bx + bw - 3, 84, 6, 26, "fb");
      s += k.rect(bx + bw - 3.5, 80.5, 6, 3.5, "lb f3", 0.7);
      s += k.rect(bx + bw - 3.5, 110, 6, 3.5, "lb f3", 0.7);

      const sx = 164, sw = 148;

      // 1) Top stripped/discarded noise slab (y = 30..64) — ghosted dashed contour + hatch + muted struck text
      s += k.rect(sx, 30, sw, 34, "fg", 1.5);
      s += k.hatchRect(sx, 30, sw, 34, hid, 1.5);
      s += k.rect(sx, 30, sw, 34, "l d vera-dim", 1.5);
      [39, 47, 55].forEach((ly, i) => {
        s += k.ln(sx + 10, ly, sx + sw - 14 - (i % 2) * 18, ly, "vera-dim");
      });

      // 2) Center KEPT 31% relevant context band (y = 77.5..116.5) — 4.5px air gap from both grey blades!
      s += k.rect(sx + 1.5, 79, sw, 39, "fs", 1.5);
      s += k.rect(sx, 77.5, sw, 39, "lab fb vera-la", 1.5);
      s += k.rect(sx + 1, 78.5, sw - 2, 37, "fw", 1);
      s += k.rect(sx, 77.5, 3.8, 39, "fa vera-fa", 1);
      s += cropMarks(k, sx + 6, 82, sw - 12, 30, 4.5, "la vera-la");
      [88.5, 97, 105.5].forEach((ly, i) => {
        const lw = sw - 24 - (i === 2 ? 18 : i * 6);
        s += k.rect(sx + 11, ly - 2.3, lw, 4.6, "fw2", 1);
        s += k.ln(sx + 12, ly, sx + 10 + lw, ly, "lab vera-la");
      });

      // 3) Bottom stripped/discarded noise slab (y = 130..166) — matching ghosted waste state
      s += k.rect(sx, 130, sw, 36, "fg", 1.5);
      s += k.hatchRect(sx, 130, sw, 36, hid, 1.5);
      s += k.rect(sx, 130, sw, 36, "l d vera-dim", 1.5);
      [139, 148, 157].forEach((ly, i) => {
        s += k.ln(sx + 10, ly, sx + sw - 12 - ((i + 1) % 3) * 14, ly, "vera-dim");
      });

      // Twin Precision Horizontal Stripping Blades at cy = 70.5 (bottom 72.9) and cy = 123.5 (top 121.1) -> 4.6px clear!
      s += shearBlade(k, bx, bx + bw + 2, 70.5);
      s += shearBlade(k, bx, bx + bw + 2, 123.5);

      // LEFT CALLOUT: TWO separate brackets (top cut slab + bottom cut slab) merging cleanly WITHOUT crossing 31%!
      s += k.path("M147 32 H139 V62 H147", "l d vera-dim");
      s += k.path("M139 47 L125 86 H117", "l vera-dim");

      s += k.path("M147 132 H139 V164 H147", "l d vera-dim");
      s += k.path("M139 148 L125 108 H117", "l vera-dim");

      // Right-aligned inward-balanced 69% block (muted numeral so bright blue 31% leads in dark mode!)
      s += k.t(111, 93, "69%", "h vera-mute", "end");
      s += k.t(111, 112, "off-topic", "b", "end");
      s += k.t(111, 128, "noise cut", "s", "end");

      // RIGHT CALLOUT: Balanced opposite left block
      s += k.arrow(sx + sw + 3, 97, 353, 97, "lab vera-la", 5.5);
      s += k.t(361, 93, "31%", "gi vera-hi");
      s += k.t(361, 112, "relevant", "b");
      s += k.t(361, 128, "context kept", "ti vera-hi");

      // Ground caption
      s += k.t(bcx, 196, "context filtering before generation", "k", "middle");
      return s;
    }
  },

  // 3. Stage 2 atomic claim verification (Figure 6): 3-tier editorial proofreader markup (Draft -> 2 Claims <- Source Passage)
  check: {
    h: 234,
    desc: "Three-tier editorial proofreader's desk showing Figure 6 without decorative machine feet. At top, the LLM Draft Answer ('Box A and Box B each have 5 apples.') splits downward into two atomic claim slips: 'Box A has 5 apples.' (marked grounded, keep) and 'Box B has 5 -> 15 apples.' (marked contradicted, revise, with 5 struck through and revised inline to 15). Both slips are checked against the Source Passage at bottom ('Box A: 10 apples · Box B: 10 apples. 5 transferred from Box A to Box B.' with margin checks A: 10-5 = 5 confirming the left claim and B: 10+5 = 15 revising the right claim).",
    draw(k) {
      let s = veraDefs(k, "");

      // TIER 1 (TOP): LLM Draft Answer Sheet (x = 76..404, y = 10..56)
      s += dogSheet(k, 76, 10, 328, 46, { fold: 10, cls: "lb fb" });
      s += k.t(90, 25, "draft answer", "k");
      s += k.t(90, 44, "“Box A and Box B each have 5 apples.”", "b");

      // Decomposition transition: Draft splits into two individual claim slips (clean 5px border clearances!)
      s += k.arrow(176, 61, 122, 81, "l", 4.8);
      s += k.arrow(304, 61, 358, 81, "l", 4.8);
      s += k.t(240, 74.5, "split into claims", "s", "middle");

      // TIER 2 (MIDDLE): Two Cut Atomic Claim Slips (y = 86..144, h = 58 — NO rubber feet, NO whiskers!)
      // Left Claim Slip: Grounded, Keep
      s += k.rect(18, 88.2, 212, 58, "fs", 2);
      s += k.rect(16, 86, 212, 58, "lb fb", 2);
      s += k.check(31, 101, 7.5, "lb");
      s += k.t(43, 105, "grounded · keep", "k");
      s += k.ln(26, 114, 218, 114, "lf");
      s += k.t(28, 133, "“Box A has 5 apples.”", "b");

      // Right Claim Slip: Contradicted, Revise (anchored natural single-space kerning on desktop & 390px phone!)
      s += k.rect(250, 88.2, 216, 58, "fs", 2);
      s += k.rect(248, 86, 216, 58, "lab fb vera-la", 2);
      s += k.rect(248, 86, 3.8, 58, "fa vera-fa", 1.5);
      s += k.cross(264, 101, 7, "lab vera-la");
      s += k.t(276, 105, "contradicted · revise", "ki vera-hi");
      s += k.ln(258, 114, 454, 114, "lf");
      s += k.t(332, 133, "“Box B has", "b", "end");
      s += k.t(337, 133, "5", "s");
      s += k.ln(335.2, 130.5, 345.8, 126.5, "lab vera-la");
      s += k.t(349, 133, "→ 15", "ti vera-rev");
      s += k.ln(349, 136.5, 376, 136.5, "la vera-la");
      s += k.t(383, 133, "apples.”", "b");

      // Verification transition: Source Passage below confirms Claim 1 and revises Claim 2 upward!
      s += k.arrow(122, 167, 122, 150, "l", 4.6);
      s += k.arrow(376, 167, 376, 150, "lab vera-la", 5);
      s += k.t(248, 161, "checked against source", "s", "middle");

      // TIER 3 (BOTTOM): Archival Source Passage Sheet (x = 16..464, y = 172..226)
      s += k.ln(12, 226, 468, 226, "lh");
      s += dogSheet(k, 16, 172, 448, 54, { fold: 10, cls: "l fg", shadow: false });
      s += k.rect(16, 172, 3.5, 54, "f2", 1);
      s += k.t(30, 186, "source passage", "k");
      s += k.t(30, 202, "“Box A: 10 apples · Box B: 10 apples.", "t");
      s += k.t(30, 218, "5 transferred from Box A to Box B.”", "b");

      // Marginalia proofreader equations aligned under the verification lines
      s += k.ln(330, 179, 330, 219, "lf");
      s += k.t(340, 198, "A: 10−5 = 5", "m");
      s += k.t(340, 215, "B: 10+5 = 15", "mi vera-hi");
      return s;
    }
  },

  // 4. Pure Economist frontispiece slope diptych: Left = Unsupported claims (0-30%, -66% & -62%), Right = QA accuracy (0-60%, ties GPT-4o)
  result: {
    h: 218,
    desc: "Side-by-side quantitative slope diptych with clean 0% baselines and no decorative elements. Left ('unsupported claims, lower is better', 0% to 30% scale): Mistral 7B drops from 26.0% standalone to 8.9% with VERA (-66%), while GPT-4o drops from 9.4% standalone to 3.6% with VERA (-62%). Right ('QA accuracy, higher is better', 0% to 60% scale): Mistral 7B climbs from 41.6% standalone to 58.2% with VERA, landing directly on standalone GPT-4o's 58.2% benchmark line.",
    draw(k) {
      const D = 176, TOP = 56, H = D - TOP; // 120px plot height -> exact 4px/% left, 2px/% right!
      const yL = (pct) => D - (pct / 30) * H;
      const yR = (pct) => D - (pct / 60) * H;

      let s = veraDefs(k, "");

      // Center vertical divider separating the two properly scaled polarity panels
      s += k.ln(300, 12, 300, 210, "lf");

      // ==================== LEFT PANEL: UNSUPPORTED CLAIMS (0%..30%, lower is better) ====================
      s += k.t(38, 16, "unsupported claims", "k");
      s += k.t(38, 29, "lower is better", "s");

      [0, 10, 20, 30].forEach((pct) => {
        const gy = yL(pct);
        s += k.ln(36, gy, 286, gy, pct === 0 ? "lh" : "lf");
        s += k.t(31, gy + 3.5, `${pct}%`, "s", "end");
      });

      const dropPair = (x1, x2, p1, p2, relStr) => {
        const y1 = yL(p1), y2 = yL(p2);
        let o = "";
        // Subtle wash under slope + clean stems terminating flush on 0% baseline (ZERO pedestal feet!)
        o += k.poly([[x1, y1], [x2, y2], [x2, D], [x1, D]], "fw", true);
        o += k.ln(x1, y1, x1, D, "l");
        o += k.ln(x2, y2, x2, D, "la vera-la");
        o += k.ln(x1, y1, x2, y2, "lab vera-la");
        o += k.circ(x1, y1, 3.5, "lb fb") + k.circ(x1, y1, 1.3, "f1");
        o += k.circ(x2, y2, 3.8, "fa vera-fa") + k.circ(x2, y2, 1.3, "fb");
        // Clear numerals perched cleanly off the descending slope line + relative reduction annotation
        o += k.t(x1, y1 - 9, `${p1.toFixed(1)}%`, "n vera-halo", "middle");
        o += k.t(x2 - 2, y2 - 29, relStr, "ki vera-hi vera-halo");
        o += k.t(x2 - 2, y2 - 10, `${p2.toFixed(1)}%`, "ni vera-hi vera-halo");
        return o;
      };

      s += dropPair(62, 124, 26.0, 8.9, "−66%");
      s += dropPair(198, 254, 9.4, 3.6, "−62%");

      s += k.t(62, 191, "standalone", "s", "middle");
      s += k.t(124, 191, "+ VERA", "ki vera-hi", "middle");
      s += k.t(93, 209, "Mistral 7B", "b", "middle");

      s += k.t(198, 191, "standalone", "s", "middle");
      s += k.t(254, 191, "+ VERA", "ki vera-hi", "middle");
      s += k.t(226, 209, "GPT-4o", "b", "middle");

      // ==================== RIGHT PANEL: QA ACCURACY (0%..60%, higher is better) ====================
      s += k.t(338, 16, "QA accuracy", "k");
      s += k.t(338, 29, "higher is better", "s");

      [0, 20, 40, 60].forEach((pct) => {
        const gy = yR(pct);
        s += k.ln(336, gy, 468, gy, pct === 0 ? "lh" : "lf");
        s += k.t(331, gy + 3.5, `${pct}%`, "s", "end");
      });

      const rx1 = 360, rx2 = 446;
      const ry1 = yR(41.6), ry2 = yR(58.2);

      // Standalone GPT-4o 58.2% horizontal benchmark parity line + direct line label
      s += k.ln(342, ry2, 464, ry2, "l d vera-dim");
      s += k.t(344, ry2 - 6.5, "GPT-4o", "s vera-halo");

      // Mistral 7B climb from 41.6% -> 58.2% landing right on GPT-4o's benchmark line
      s += k.poly([[rx1, ry1], [rx2, ry2], [rx2, D], [rx1, D]], "fw", true);
      s += k.ln(rx1, ry1, rx1, D, "l");
      s += k.ln(rx2, ry2, rx2, D, "la vera-la");
      s += k.ln(rx1, ry1, rx2, ry2, "lab vera-la");
      s += k.circ(rx1, ry1, 3.5, "lb fb") + k.circ(rx1, ry1, 1.3, "f1");
      s += k.circ(rx2, ry2, 3.8, "fa vera-fa") + k.circ(rx2, ry2, 1.3, "fb");

      s += k.t(rx1, ry1 - 10, "41.6%", "n vera-halo", "middle");
      s += k.t(rx2, ry2 - 9, "58.2%", "ni vera-hi vera-halo", "middle");

      // Explicit parity callout centered cleanly inside the 86px bay (clear of both stems on 390px phone!)
      s += k.t(403, 118, "+16.6 pts", "ki vera-hi vera-halo", "middle");
      s += k.t(403, 133, "ties GPT-4o", "s vera-halo", "middle");

      s += k.t(rx1, 191, "standalone", "s", "middle");
      s += k.t(rx2, 191, "+ VERA", "ki vera-hi", "middle");
      s += k.t(403, 209, "Mistral 7B", "b", "middle");

      return s;
    }
  }
};
