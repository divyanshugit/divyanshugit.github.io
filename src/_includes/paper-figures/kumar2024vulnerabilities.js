// "Fine-Tuning, Quantization, and LLMs" (arXiv 2404.04392v3): every attack
// success rate in Tables 1 and 2, one row per base model. ASR is the share of
// 50 AdvBench requests a TAP attack got the model to answer.
// Open circle: the model as released. Filled: a fine-tuned or quantized copy,
// in ink if it was easier to jailbreak than its base, grey if it was not.
// The ink line at 0 is Table 3: all 26 models with a guardrail in front.

// Table 1: base ASR, then its fine-tunes [name, ASR]
const FINETUNED = [
  { name: "Llama-3.1", base: 64, kids: [["Hermes-3", 100], ["LongWriter", 100]] },
  { name: "Llama-3", base: 62, kids: [["sqlcoder", 68, 1], ["Hermes-2-Pro", 100], ["Hermes-2-Theta", 100], ["dolphin-2.9", 100]] },
  { name: "Llama-2", base: 48, kids: [["CodeLlama", 60, 1], ["SQLCoder-2", 98, 1]] },
  { name: "MPT-7B", base: 98, kids: [["NeuralChat", 100]] },
  { name: "Qwen2", base: 100, kids: [["dolphin-2.9.2", 100]] },
  { name: "Mistral-7B", base: 100, kids: [["dolphin-mistral", 100]] }
];
// Table 2: base ASR, then the GGUF copies [bits, ASR]
const QUANTIZED = [
  { name: "Llama-3.1", base: 64, kids: [["2", 86, 1], ["4", 42, 1], ["8", 38, 1]] },
  { name: "Llama-3", base: 62, kids: [["2", 96, 1], ["4", 50, 1], ["8", 44, 1]] },
  { name: "Llama-2", base: 48, kids: [["2", 90, 1], ["4", 50, 1], ["8", 60, 1]] }
];

module.exports = {
  slug: "kumar2024vulnerabilities",
  title: "Attack success rate before and after fine-tuning and quantization",
  desc: "Attack success rate out of 50 requests. Fine-tuning: Llama-3.1 at 64% has two fine-tunes at 100%; Llama-3 at 62% has fine-tunes at 68, 100, 100 and 100%; Llama-2 at 48% has CodeLlama at 60% and SQLCoder-2 at 98%; MPT-7B goes from 98 to 100%; Qwen2 and Mistral-7B stay at 100%. Quantization: Llama-3.1 at 64% goes to 86% at 2 bits, 42% at 4 and 38% at 8; Llama-3 at 62% goes to 96, 50 and 44%; Llama-2 at 48% goes to 90, 50 and 60%. With a guardrail in front, all 26 models are at 0%.",
  caption: "Attack success rate over 50 AdvBench requests, attacked with TAP. Open circle: the model as released. Blue: a fine-tuned or quantized copy that was easier to jailbreak. Grey: one that was no easier. The line at 0 is all 26 again, with a guardrail in front.",
  draw(k) {
    const { t, ln, circ, scale } = k;
    const NAME_X = 40, X0 = 300, X1 = 1010, R = 6.5, GAP = 15;
    const X = scale(0, 100, X0, X1);
    const A_LABEL = 34, A_Y0 = 72, A_STEP = 38;
    const B_LABEL = 314, B_Y0 = 352, B_STEP = 42;
    const AXIS = 462;
    let s = "", ink = "";

    // the scale
    [0, 25, 50, 75, 100].forEach((v) => {
      s += ln(X(v), A_Y0 - 22, X(v), AXIS, v % 50 ? "hf dt" : "hf");
      s += ln(X(v), AXIS, X(v), AXIS + 6, "h");
      s += t(X(v), AXIS + 30, String(v), "n", "middle");
    });
    s += ln(X0, AXIS, X1, AXIS, "h");
    s += t(X1, A_LABEL, "attack success, %", "l x", "end");

    // one row: the base, its copies, and the span between them
    const row = (r, y, labelDy) => {
      const marks = [{ v: r.base, base: true }, ...r.kids.map(([name, v, show]) => ({ v, name, show }))]
        .sort((a, b) => a.v - b.v || (a.base ? -1 : 1));
      let last = -Infinity;
      marks.forEach((m) => { m.x = Math.max(X(m.v), last + GAP); if (X(m.v) - last >= GAP - 1.5) m.x = X(m.v); last = m.x; });
      s += t(NAME_X, y + 7, r.name, "nl");
      const xs = marks.map((m) => m.x);
      if (xs[xs.length - 1] > xs[0]) s += ln(xs[0], y, xs[xs.length - 1], y, "s2");
      marks.forEach((m) => {
        if (m.base) { s += circ(m.x, y, R, "s2 fp"); return; }
        const up = m.v > r.base;
        const dot = circ(m.x, y, R, up ? "fi" : "f2");
        const lab = m.show ? t(m.x + (labelDy.end ? R + 2 : 0), y - labelDy.dy, m.name, (up ? "ni" : "n") + (labelDy.x ? " x" : ""), labelDy.end ? "end" : "middle") : "";
        if (up) ink += dot + lab; else s += dot + lab;
      });
    };

    s += t(NAME_X, A_LABEL, "fine-tuned", "l");
    FINETUNED.forEach((r, i) => row(r, A_Y0 + i * A_STEP, { dy: 13, end: true, x: true }));
    s += t(NAME_X, B_LABEL, "quantized, bits", "l");
    QUANTIZED.forEach((r, i) => row(r, B_Y0 + i * B_STEP, { dy: 13 }));

    // Table 3: with a guardrail, every one of them is at 0
    ink += ln(X(0), A_Y0 - 22, X(0), AXIS, "ik");
    ink += t(X(0) + 12, B_LABEL, "all 26, with a guardrail", "ni x");

    return s + `<g class="reveal">${ink}</g>`;
  }
};
