---
name: blog-banner
description: Design and add a frontispiece banner (a computed, ink-on-paper scientific figure) plus its social preview card for a blog post on dvynsh.org. Use when the user gives a post (path, slug or title) or raw content/draft and asks for a banner, a blog visual, a cover, a header image, or to "add this to the blog". Also turns raw content into a new post first if it isn't one yet.
---

# Blog banner

Every post on this site opens with a **frontispiece**: a small scientific figure drawn from the post's own subject, in the site's ink-on-paper language. Hairlines, one madder accent, uppercase tracked labels and a caption. There's no title on it, it isn't a poster, and it isn't stock or AI imagery. This skill makes one for a post, hooks it in, generates its 1200×630 social card, and checks it.

The rules live in `DESIGN.md` § 11 and the kit in `src/_includes/banners/_lib.js`. Read both before drawing, every time, because they are the source of truth and may have changed since this skill was written.

## Input

`$ARGUMENTS` is either:
- **an existing post**: a path in `src/blog/`, a slug, a permalink or a title. Find the file.
- **raw content**: pasted text, a file path to a draft, or notes. First make it a post (step 0).

If it's ambiguous which post is meant, list the candidates and ask. Ask nothing else. Pick the subject yourself.

## Step 0 (raw content only): make it a post

Create `src/blog/YYYY-MM-DD-<slug>.md`, copying the front matter shape of the newest post (`src/blog/2026-09-18-px0-on-a-vm.md` is a good model):

```yaml
---
layout: blog-post.njk
title: "…"            # the author's title; if none, a plain descriptive one
description: "…"      # one or two sentences, in his voice
date: YYYY-MM-DD      # today unless the user says otherwise
tags: [ … ]           # reuse existing tags where they fit (see other posts)
emailSubject: …
featured: false
permalink: /blog/<slug>.html
draft: true           # keep it off the site until the user says publish
---
```

Keep the user's words. Only fix markdown structure: headings, code fences, lists, `$…$` maths. Don't rewrite the prose, add claims, or change his voice. Footnotes use `[^n]` (they become margin notes). Leave `draft: true` in place and tell the user to remove it when ready.

## Step 1: choose the subject

Read the whole post. The figure shows **the one mechanism, result or picture the post is really about**, drawn so a reader who knows the field recognises it at a glance. Existing banners, for calibration:

| Post | Figure |
|---|---|
| DP, But Why? | two tables one row apart and their overlapping Laplace releases |
| DP guarantee in action | M(D) inside the e^±ε band of M(D′), then rounding (post-processing) |
| Art of controlled noise | Laplace with a 90% interval beside the exponential mechanism's probabilities |
| From SGD to DP-SGD | per-example gradients clipped to C, sum plus N(0, σ²C²I) contours |
| llama.cpp quantization | 16/8/4/2-bit quantizer staircases, one block of weights snapped |
| InterrogateLLM | q → a → rebuilt q̂s → cosine test, grounded vs made-up fans |
| Agent safety benchmarks | a geological section of the risk layers, benchmarks as cores |
| Multimodal jailbreaks | one request as text, image and audio, with attack success rates |
| px0 remote mode | laptop :7777 → ssh -L → VM 127.0.0.1 only |

Prefer, in order:
1. The **actual numbers from the post**: its ε, C, σ, scores, ports, bit widths, success rates.
2. A mechanism or pipeline diagram when there is no data.
3. A structural metaphor, only when the post is conceptual, and only one that stays technically honest.

Write down the subject and the post's parameters before drawing.

## Step 2: draw it

1. Create `src/_includes/banners/<slug>.js` by copying the closest existing banner. The slug must equal the file name and should be short and topical, not the post slug.
2. Export `{ slug, title, desc, caption, draw(k) }`:
   - `title`: short, for screen readers.
   - `desc`: says what the figure shows, **with its numbers**.
   - `caption`: one or two sentences; `<i>` and `<sup>` are allowed. Name the parameters.
3. `draw(k)` returns SVG children in a **1100 × 500** viewBox. **Compute, never eyeball**:
   - curves: `k.sample(f, a, b, n, [extra xs])` + `k.line()`
   - axes: `k.scale()`
   - densities: `k.laplace`, `k.laplaceCdf`, `k.normal`
   - fixed pseudo-random draws: `k.rng(seed)` / `k.gauss()`
   - Keep the parameters as named constants at the top of the file.
4. **Style with classes, never colours.** Use the class vocabulary in DESIGN.md § 11 (strokes `h hf s2 s3 ik ikt` plus `d dt`, fills `w fi f2 f3 fp fp2`, text `l li m mi n ni nl c ci r`, `k.sup()` / `k.sub()`). Exactly **one madder element**: the curve or path the post is about, wrapped in `<g class="reveal">`. Everything else is ink greys.
5. **Labels.** Keep labels few and short. Never put Greek letters or single maths letters in `l`/`li` labels: uppercasing breaks them, and the kit throws. Use `m`/`n` instead. Instrument Serif has no Greek or maths signs, so the browser falls back per glyph; check that they look right.
6. **Phones.** Mark secondary labels with the extra class `x` (dropped at ≤560px). What remains must read at 390px wide.
7. Add `banner: <slug>` to the post's front matter. **That is the only edit to an existing post.**

## Step 3: social card

```bash
npm run og          # only regenerates changed cards
```

Open `src/assets/og/<slug>.png` with the Read tool and check the title face (Instrument Serif), the labels (Source Sans 3), the figure and the absence of tofu boxes.

## Step 4: verify, then iterate

The owner often runs `eleventy --serve` on :8080, which writes `_site`. **Never build into `_site`.**

```bash
OUT=$(mktemp -d)/site
npx eleventy --output="$OUT"                       # must print no errors or [banners]/[og] warnings
(cd "$OUT" && python3 -m http.server 8890 >/dev/null 2>&1 &)
node .claude/skills/blog-banner/shoot.js <permalink> /tmp/blog-banner-shots
pkill -f "http.server 8890"
```

`shoot.js` captures the post at 1440 and 390 in Day and Night proof, crops to the banner, and prints console errors and horizontal overflow. **Read every screenshot.** Check:
- The figure is correct and honest: axes, numbers and labels match the post.
- Nothing collides or clips; labels are legible at 390.
- One madder accent; it looks calm and balanced beside the existing banners.
- It works in Night proof; nothing is lost on the dark paper.
- No console errors and no overflow.

Fix and re-shoot at least once. The first render is rarely the best.

## Step 5: report

Tell the user in a few lines:
- the subject chosen and why
- the files added or changed
- where to look: the post URL on their dev server, plus the OG card path

A dev server started before `.eleventy.js` changed won't show new shortcodes or config, so a restart (`npm start`) may be needed. Don't commit unless asked.

## Don'ts

- No titles or words-as-decoration on the banner, no gradients, photos, emoji or clip-art.
- No second accent colour, no drop shadows, no animation beyond the single `reveal`.
- Don't edit `_lib.js`, `site.css` or other banners unless the kit genuinely lacks something. If you add a helper, document it in DESIGN.md § 11.
- Don't touch the post's prose, except in step 0 formatting for raw content.
