// "Custom Metal 4 Kernels for Search & RAG Rerankers" — Qwen3-Reranker-0.6B
// single-request latency scaling on Apple M5 Pro (B=1, S ∈ {32..512}), paired
// with variable-length batch throughput across all three reranker architectures.
// Every coordinate is computed verbatim from results_rerank/scenario{1,2}.json.
module.exports = {
  slug: "metal-rerankers",
  title: "Search & RAG reranker scaling on Apple M5 Pro: baselines vs custom Metal 4 kernels",
  desc: "Left: Qwen3-Reranker-0.6B p50 latency across sequence lengths 32 to 512 (B=1), comparing MLX FP16 (15.08 to 36.75 ms), PyTorch MPS FP16 (9.43 to 35.86 ms), and custom Metal 4 FP16 (6.82 to 25.13 ms) plus INT8 (4.40 ms at S=32). Right: variable-length batch throughput comparing padded PyTorch MPS FP16, MLX/ragged, and custom Metal 4 across gte-modernbert (61.5 to 417.4 req/s), bge-m3 (38.5 to 181.9 req/s), and Qwen3-0.6B shared prefix KV (22.0 to 101.9 req/s).",
  caption: "Apple M5 Pro. Left: Qwen3-Reranker-0.6B p50 latency (B=1, S=32→512): PyTorch MPS FP16 (9.43→35.86 ms), MLX FP16 (15.08→36.75 ms), Metal 4 FP16 (6.82→25.13 ms), and INT8 (4.40 ms at S=32, 2.14×). Right: variable-length batch throughput (req/s) across gte-modernbert (B=64, 6.8×), bge-m3 (B=64, 4.7×), and Qwen3-0.6B prefix KV (B=32, 4.6×).",
  draw(k) {
    const { t, p, ln, rect, circ, line } = k;
    let s = "";

    // ---------------- Left panel: Qwen3-Reranker-0.6B scaling (B=1) ----------------
    const LX = 60, LW = 360, LY = 74, LH = 336;
    const seqs = [32, 64, 128, 256, 512];
    const xOf = (seq) => LX + ((Math.log2(seq) - 5) / 4) * LW;
    const yMax = 42;
    const yOf = (ms) => LY + LH - (ms / yMax) * LH;

    s += t(LX, LY - 26, "qwen3-reranker-0.6b (b = 1)", "l");
    s += t(LX + LW, LY - 26, "p50 ms", "l x", "end");

    for (const ms of [0, 10, 20, 30, 40]) {
      const y = yOf(ms);
      s += ln(LX, y, LX + LW, y, ms === 0 ? "h" : "hf");
      s += t(LX - 10, y + 5, String(ms), "n", "end");
    }
    for (const seq of seqs) {
      const x = xOf(seq);
      s += ln(x, LY + LH, x, LY + LH + 6, "h");
      s += t(x, LY + LH + 28, `S=${seq}`, seq === 128 ? "c x" : "c", "middle");
    }

    const series = [
      { label: "MLX · 36.8",   cls: "s3 d",  dot: "f3", vals: [15.082, 16.027, 20.026, 22.981, 36.751], tcls: "n",  ly: -6 },
      { label: "MPS · 35.9",   cls: "s2",    dot: "f2", vals: [9.425,  10.586, 12.588, 18.767, 35.861], tcls: "n",  ly: 14 },
      { label: "INT8 · 28.2",  cls: "ikt d", dot: "fi", vals: [4.404,  5.524,  9.012,  14.037, 28.161], tcls: "n x", ly: 4  },
      { label: "Metal 4 · 25.1", cls: "ik",  dot: "fi", vals: [6.815,  7.540,  8.966,  13.010, 25.132], tcls: "ni", ly: 8  }
    ];

    // Shaded latency-saved envelope between PyTorch MPS FP16 and Metal 4 FP16
    const topPts = seqs.map((q, i) => [xOf(q), yOf(series[1].vals[i])]);
    const botPts = seqs.map((q, i) => [xOf(q), yOf(series[3].vals[i])]).reverse();
    s += p(line([...topPts, ...botPts]) + " Z", "w");

    for (const ser of series) {
      const pts = seqs.map((q, i) => [xOf(q), yOf(ser.vals[i])]);
      const lineStr = p(line(pts), ser.cls);
      s += ser.cls === "ik" ? `<g class="reveal">${lineStr}</g>` : lineStr;
      for (const [x, y] of pts) {
        s += circ(x, y, ser.cls === "ik" ? 3.8 : 2.6, ser.dot);
      }
    }

    // Callout for INT8 S=32 win in open space below the curve (hidden on tight OG card via class x)
    const x32 = xOf(32), y32 = yOf(4.404);
    s += ln(x32, y32 + 5, x32 + 12, y32 + 18, "ikt x");
    s += t(x32 + 16, y32 + 23, "INT8 4.40 ms (2.14×)", "ci x");

    // Collision-free direct end labels in [440, 620]
    const x512 = xOf(512);
    const lblX = x512 + 16;
    for (const ser of series) {
      const yEnd = yOf(ser.vals[4]);
      s += t(lblX, yEnd + ser.ly, ser.label, ser.tcls);
    }

    // Subtle divider between panels
    s += ln(646, LY, 646, LY + LH, "hf");

    // ---------------- Right panel: Variable-length batch throughput ----------------
    const RX = 684, RW = 382, RY = 74, RH = 336;
    s += t(RX, RY - 26, "batch throughput (req/s)", "l");

    const groups = [
      {
        label: "gte-modernbert", sub: "149M · B = 64",
        bars: [
          { k: "MPS",  v: 61.5,  cls: "fp2 h", tcls: "n",  lblCls: "c"  },
          { k: "MLX",  v: 94.2,  cls: "w ikt", tcls: "n x", lblCls: "c" },
          { k: "M4",   v: 417.4, cls: "fi",    tcls: "ni", lblCls: "ci", sp: "6.8×" }
        ]
      },
      {
        label: "bge-reranker-m3", sub: "568M · B = 64",
        bars: [
          { k: "MPS",  v: 38.5,  cls: "fp2 h", tcls: "n",  lblCls: "c"  },
          { k: "MLX",  v: 44.9,  cls: "w ikt", tcls: "n x", lblCls: "c" },
          { k: "M4",   v: 181.9, cls: "fi",    tcls: "ni", lblCls: "ci", sp: "4.7×" }
        ]
      },
      {
        label: "Qwen3-0.6B", sub: "596M · B = 32 prefix",
        bars: [
          { k: "MPS",  v: 22.0,  cls: "fp2 h", tcls: "n",  lblCls: "c"  },
          { k: "Rag",  v: 75.2,  cls: "w ikt", tcls: "n x", lblCls: "c" },
          { k: "Pref", v: 101.9, cls: "fi",    tcls: "ni", lblCls: "ci", sp: "4.6×" }
        ]
      }
    ];

    const maxRps = 430;
    const xBar0 = RX + 56;
    const maxBarW = 196;
    const bx = (v) => (v / maxRps) * maxBarW;
    const groupH = 112;
    const barH = 15;

    groups.forEach((g, gi) => {
      const gy = RY + 14 + gi * groupH;
      s += t(RX, gy, g.label, "nl");
      s += t(RX + RW, gy, g.sub, "c x", "end");

      g.bars.forEach((b, bi) => {
        const y = gy + 14 + bi * (barH + 7);
        const w = Math.max(4, bx(b.v));
        s += t(xBar0 - 10, y + 12, b.k, b.lblCls, "end");
        s += rect(xBar0, y, w, barH, b.cls, 2);
        const tail = b.sp ? ` (${b.sp})` : "";
        s += t(xBar0 + w + 8, y + 12, `${b.v.toFixed(1)}${tail}`, b.tcls);
      });
    });

    s += ln(RX, RY + RH, RX + RW, RY + RH, "hf");
    s += t(RX, RY + RH + 28, "MPS FP16 → MLX / Ragged → Metal 4 (req/s)", "n x");

    return s;
  }
};
