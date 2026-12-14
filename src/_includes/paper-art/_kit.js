// ============================================================================
// Paper art: the drawing kit for the storyboard panels on the paper pages
// (src/publications/paper.njk, "the short version").
//
// Each paper has its own file here, <paper id>.js, exporting
//   { <panel name>: { h, desc, draw(k) }, ... }
// and a panel in src/_data/paperNotes/<id>.js asks for one with  art: "<name>".
// draw(k) returns SVG children for a viewBox of 480 × h. `desc` is the text
// alternative: say what the picture shows, numbers included.
//
// The point of these drawings is that each paper is drawn from its own
// subject (a wall with holes, a terminal, a form, a network), so no two pages
// look alike. This kit only holds the pen: line weights, type, a few plain
// objects. The picture ideas live in the paper files.
//
// Drawn in the page's own colours (simple.css, .pa), so light and dark both
// work. On desktop a unit is about 1.24px (aligned to the 36em prose measure);
// on phones about 0.75px, where the type grows slightly (see .pa in simple.css),
// so leave ~12% room after labels.
//
//   strokes  lb crisp ink contour (the subject)   l  graphite line   lh hairline (ground, texture, guides)
//            lf faint rule   lf2 faint text-line   la accent   lab bold accent   d dashed   dt dotted
//   fills    fb paper   fg soft paper-2 tint   fs cast shadow grey   f2 graphite   f1 ink (use sparingly)
//            fw whisper accent wash   fw2 accent tint   fa accent   (none: no fill)
//   type     t  13 sans    ti accent    s  11.5 small grey    b  13 bold    c  16 serif italic (ci accent)
//            k  10.5 tracked small-caps AI term label (ki accent)
//            n  22 serif number (ni accent)   h  34 serif numeral (hi accent)
//            m  11.5 mono (mi accent)    on: text on an accent/ink fill
//            add x to drop a label on phones
// ============================================================================

const W = 480;
const r1 = (v) => Math.round(v * 10) / 10;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------- marks ----------
const t = (x, y, str, cls = "t", anchor) => `<text x="${r1(x)}" y="${r1(y)}" class="${cls}"${anchor && anchor !== "start" ? ` text-anchor="${anchor}"` : ""}>${esc(str)}</text>`;
const ln = (x1, y1, x2, y2, cls = "l") => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="${cls}"/>`;
const rect = (x, y, w, h, cls = "l", rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${rx ? ` rx="${rx}"` : ""} class="${cls}"/>`;
const circ = (cx, cy, r, cls = "l") => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" class="${cls}"/>`;
const ell = (cx, cy, rx, ry, cls = "fs") => `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" class="${cls}"/>`;
const plate = (x, y, w, h, rx = 3, cls = "lf fg") => rect(x, y, w, h, cls, rx);
const path = (d, cls = "l") => `<path d="${d}" class="${cls}"/>`;
const poly = (pts, cls = "l", close) => path(pts.map((p, i) => (i ? "L" : "M") + r1(p[0]) + " " + r1(p[1])).join(" ") + (close ? " Z" : ""), cls);
const g = (inner, attrs = "") => `<g${attrs ? " " + attrs : ""}>${inner}</g>`;
const at = (x, y, inner, s) => `<g transform="translate(${r1(x)} ${r1(y)})${s ? ` scale(${s})` : ""}">${inner}</g>`;

// a straight arrow with an open head
function arrow(x1, y1, x2, y2, cls = "l", L = 7) {
  const a = Math.atan2(y2 - y1, x2 - x1), sp = 0.45;
  return ln(x1, y1, x2, y2, cls)
    + poly([[x2 - L * Math.cos(a - sp), y2 - L * Math.sin(a - sp)], [x2, y2], [x2 - L * Math.cos(a + sp), y2 - L * Math.sin(a + sp)]], cls);
}
// a bowed arrow from a to b; bend > 0 bows to the left of the direction of travel
function swoop(x1, y1, x2, y2, bend = 20, cls = "l", L = 7) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1;
  const cx = mx + (dy / d) * bend, cy = my - (dx / d) * bend;
  const a = Math.atan2(y2 - cy, x2 - cx), sp = 0.45;
  return path(`M${r1(x1)} ${r1(y1)} Q${r1(cx)} ${r1(cy)} ${r1(x2)} ${r1(y2)}`, cls)
    + poly([[x2 - L * Math.cos(a - sp), y2 - L * Math.sin(a - sp)], [x2, y2], [x2 - L * Math.cos(a + sp), y2 - L * Math.sin(a + sp)]], cls);
}
const check = (x, y, s = 10, cls = "l") => poly([[x - s * 0.5, y], [x - s * 0.12, y + s * 0.38], [x + s * 0.55, y - s * 0.42]], cls);
const cross = (x, y, s = 10, cls = "l") => ln(x - s * 0.4, y - s * 0.4, x + s * 0.4, y + s * 0.4, cls) + ln(x - s * 0.4, y + s * 0.4, x + s * 0.4, y - s * 0.4, cls);
// a seamless 45-degree architectural hatch pattern (<defs> wrapper included) + hatched rect helper
const hatch = (id, step = 7, cls = "lh") => `<defs><pattern id="${esc(id)}" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><path d="M-2 2 L2 -2 M0 ${step} L${step} 0 M${step - 2} ${step + 2} L${step + 2} ${step - 2}" class="${cls}"/></pattern></defs>`;
const hatchRect = (x, y, w, h, id, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${rx ? ` rx="${rx}"` : ""} style="fill:url(#${esc(id)})"/>`;

// ---------- words ----------
// rough width of a string in the sans face, for laying things out
const tw = (str, size = 13) => String(str).length * size * 0.56;
// break a string into lines of at most `max` characters
function wrap(str, max) {
  const out = []; let cur = "";
  String(str).split(/\s+/).forEach((w) => { if (cur && (cur + " " + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; });
  if (cur) out.push(cur);
  return out;
}
// several lines of text from one string; returns the svg (use lines(...).length * lh for the height)
function para(x, y, str, max, cls = "t", lh = 19, anchor) {
  return wrap(str, max).map((l, i) => t(x, y + i * lh, l, cls, anchor)).join("");
}
// a speech bubble holding wrapped text. side "l": said to the model (outlined); "r": the model's reply.
// kind: "no" a refusal (grey), "yes" it went wrong (accent). Height is bubbleH(str, max).
const bubbleH = (str, max = 30, lh = 19) => wrap(str, max).length * lh + 15;
function bubble(x, y, str, { max = 30, side = "l", kind, lh = 19 } = {}) {
  const ls = wrap(str, max), w = Math.max(...ls.map((l) => tw(l))) + 26, h = ls.length * lh + 15;
  const x0 = side === "r" ? x - w : x;
  const box = side === "l" ? "l fb" : kind === "yes" ? "fa" : "fg";
  const tx = kind === "yes" && side === "r" ? "t on" : "t";
  return rect(x0, y, w, h, box, 12) + ls.map((l, i) => t(x0 + 13, y + 20 + i * lh, l, tx)).join("");
}

// ---------- plain objects ----------
// an app or terminal window: frame, title bar, three dots
function win(x, y, w, h, title) {
  return rect(x, y, w, h, "l fb", 6) + ln(x, y + 20, x + w, y + 20, "lf")
    + [0, 1, 2].map((i) => circ(x + 12 + i * 10, y + 10, 2.4, "f3")).join("")
    + (title ? t(x + w / 2, y + 14.5, title, "s", "middle") : "");
}
// a sheet of paper with ruled "text"; hi: indexes of lines drawn in accent; fold: dog-ear
function doc(x, y, w, h, { lines = 5, hi = [], fold = true, cls = "l fb" } = {}) {
  const f = fold ? Math.min(w, h) * 0.22 : 0;
  let s = fold ? poly([[x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h]], cls, true) + poly([[x + w - f, y], [x + w - f, y + f], [x + w, y + f]], "l")
    : rect(x, y, w, h, cls, 2);
  const top = y + (fold ? f + 3 : 9), step = (y + h - 7 - top) / Math.max(1, lines - 1);
  for (let i = 0; i < lines; i++) s += ln(x + 7, top + i * step, x + w - 7 - (i === lines - 1 ? w * 0.3 : 0), top + i * step, hi.includes(i) ? "la" : "lf2");
  return s;
}
// the model: a rounded square with a lattice of points (its numbers). pts per side.
function model(x, y, s, { pts = 3, cls = "l fg" } = {}) {
  let o = rect(x, y, s, s, cls, s * 0.18);
  const pad = s * 0.27, step = pts > 1 ? (s - 2 * pad) / (pts - 1) : 0;
  for (let i = 0; i < pts; i++) for (let j = 0; j < pts; j++) o += circ(x + pad + i * step, y + pad + j * step, Math.max(1.1, s * 0.045), "f2");
  return o;
}
// a person, head and shoulders, standing on (x, y) with height h
function person(x, y, h = 40, cls = "l fb") {
  const r = h * 0.2;
  return path(`M${r1(x - h * 0.34)} ${r1(y)} Q${r1(x - h * 0.34)} ${r1(y - h * 0.52)} ${r1(x)} ${r1(y - h * 0.52)} Q${r1(x + h * 0.34)} ${r1(y - h * 0.52)} ${r1(x + h * 0.34)} ${r1(y)}`, cls)
    + circ(x, y - h * 0.52 - r * 0.85, r, cls);
}
// a laptop, bottom-left at (x, y), screen width w
function laptop(x, y, w = 60, cls = "l fb") {
  const h = w * 0.6;
  return rect(x + w * 0.08, y - h - 4, w * 0.84, h, cls, 3) + poly([[x, y], [x + w, y], [x + w - 5, y - 4], [x + 5, y - 4]], cls, true);
}
// an envelope, top-left at (x, y)
function envelope(x, y, w = 30, cls = "l fb") {
  const h = w * 0.66;
  return rect(x, y, w, h, cls, 2) + poly([[x, y + 1], [x + w / 2, y + h * 0.55], [x + w, y + 1]], "l");
}
// a padlock centred on x, sitting on y
function lock(x, y, s = 18, open = false, cls = "l fb") {
  const bw = s, bh = s * 0.75, r = s * 0.3;
  return path(`M${r1(x - r)} ${r1(y - bh)} v${r1(-s * 0.25)} a${r1(r)} ${r1(r)} 0 0 1 ${r1(2 * r)} 0 ${open ? "" : `v${r1(s * 0.25)}`}`, "l")
    + rect(x - bw / 2, y - bh, bw, bh, cls, 2.5);
}
// a sound wave from a list of heights (0..1), as upright strokes around the line y
function wave(x, y, w, amps, cls = "l", H = 16) {
  const step = w / (amps.length - 1 || 1);
  return amps.map((a, i) => ln(x + i * step, y - a * H, x + i * step, y + a * H, cls)).join("");
}
// n things in rows: glyph(i, x, y) draws the i-th at its cell's top-left corner
function tally(x, y, n, { cols = 10, dx = 14, dy = 14, glyph }) {
  let s = "";
  for (let i = 0; i < n; i++) s += glyph(i, x + (i % cols) * dx, y + Math.floor(i / cols) * dy);
  return s;
}
// a small seeded generator, so every build draws the same "random" picture
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let q = s; q = Math.imul(q ^ (q >>> 15), q | 1); q ^= q + Math.imul(q ^ (q >>> 7), q | 61); return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; }
// the first n of 0..of-1 in a fixed shuffled order (same seed: a bigger n keeps the smaller n's picks)
function pick(n, of, seed = 7) {
  const r = rng(seed), idx = [...Array(of).keys()];
  for (let i = of - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return new Set(idx.slice(0, n));
}

const kit = { W, r1, esc, t, ln, rect, circ, ell, plate, path, poly, g, at, arrow, swoop, check, cross, hatch, hatchRect, tw, wrap, para, bubble, bubbleH, win, doc, model, person, laptop, envelope, lock, wave, tally, rng, pick };

function render(panel, id, name) {
  if (!panel || typeof panel.draw !== "function" || !panel.h) throw new Error(`[paper-art] ${id}/${name}: a panel needs h and draw(k)`);
  if (!panel.desc) throw new Error(`[paper-art] ${id}/${name}: a panel needs desc (the text alternative)`);
  return `<svg class="pa" viewBox="0 0 ${W} ${panel.h}" style="max-width:${Math.round(W * 1.24)}px" role="img" aria-label="${esc(panel.desc)}">${panel.draw(kit)}</svg>`;
}

module.exports = { ...kit, render };
