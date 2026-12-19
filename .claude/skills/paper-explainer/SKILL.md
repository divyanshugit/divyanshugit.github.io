---
name: paper-explainer
description: Make (or redo) "the short version" of one of the owner's research papers on dvynsh.org - an illustrated explanation for someone who does not work in AI. Reads the paper's contributions, builds the knowledge from the PDF, works out the best lay explanation, designs visuals that do the explaining and look good, then draws them. Use when the user names a paper (id, title or arXiv link) and asks to explain it, make its one-pager, storyboard, short version, or to improve a paper page's visuals.
---

# Paper explainer

Each paper page (`/publications/<id>.html`) carries "the short version": a few panels, each a headline, a drawing and a short paragraph, with the mascot standing beside it. The reader is a curious person who does not work in AI, or knows a little.

The whole job is one sentence: **find the one picture that makes this paper's idea obvious, and draw it well.** Everything below is in service of that. Work the five stages in order. Do not start drawing before stage 4 is settled; the first attempt at this site failed exactly there (see "What went wrong before").

`$ARGUMENTS` is a paper id from `src/data/publications.js`, a title, or an arXiv link. If it is ambiguous, list candidates and ask. Do one paper at a time, start to finish.

## What went wrong before (read this first)

The first full set was rejected: "you lose the idea in the visuals… it's just okayish". The causes, so you can avoid them:

- The pictures were **the results table in costume**: 100 little envelopes, 100 little forms, rows of clipboards. Swapping a dot for an icon is still a dot grid. A count is rarely the idea.
- Each panel got a small, separate picture, so no single image carried the paper. Six okay pictures lose to one good one.
- The picture idea was chosen from the paper's **topic** ("it is about a library, draw a shelf"), not from its **insight** (what surprised us, and why it happens).
- Drawings were small, thin and label-heavy. They needed the paragraph to make sense.
- Earlier still: the same chat bubbles, flow strips, dot grids and bars on every page ("we're repeating visuals"), and a brick wall used for a guardrail, which is a checker that inspects things, so the metaphor taught the wrong thing.

## Stage 1: read the contributions

1. Find the paper in `src/data/publications.js` (title, links, abstract). Get the PDF:
   - arXiv: download `https://arxiv.org/pdf/<id>` into a new empty folder in the scratchpad. Never send the owner's name or other details in the request.
   - OpenReview blocks automated downloads. Do not work around it. Ask the user for a local copy.
   - Local manuscripts may differ from the accepted version; say so in `source`.
2. Read the PDF itself with the Read tool (`pages`), not only extracted text: you need the figures and tables as the authors drew them.
3. Find the **contribution statement**: the "our contributions" list, or the last paragraph of the introduction, plus the abstract. Write each contribution as one plain sentence. Usually there are two to four.

## Stage 2: build the knowledge

For each contribution, go to the part of the paper that backs it (method, the table, the figure, the limitations) and write a fact sheet in the scratchpad. This is working material, not a deliverable.

- **Claim**: what was found, in one sentence.
- **Evidence**: the exact numbers, with page and table/figure. Only numbers printed in the paper. No new statistics beyond trivial conversions (62% of 50 = 31).
- **Mechanism**: why it happens, *as the paper says*. If the paper only guesses, mark it "the authors' guess". If it gives no reason, write "no reason given" and do not invent one.
- **Setup a reader needs**: what was tested, on what, judged by whom.
- **Limits**: sample size, one method only, who judged, conflicts of interest (for example the product tested belongs to the authors' employer), anything where the abstract and the tables disagree. When they disagree, follow the tables and note it.

Then rank: which ONE contribution would you tell a friend? That is the page. The others are supporting panels or get left out.

## Stage 3: work out the explanation

Write these before thinking about pictures:

1. **The one sentence.** What the paper found, said clearly to an intelligent friend over coffee. Use normal words people are broadly aware of (such as *agent framework*, *benchmark*, *guardrail*, *sandbox*, *fine-tuning*, *quantization*, *prompt injection*, or *RAG*) rather than awkward circumlocutions like "another program" or "look-it-up chatbot". If you cannot write it cleanly, go back to stage 2.
2. **What the reader already knows** that this is like. The explanation is a bridge from their world: a new hire who had safety training, a photocopy of a photocopy, a bouncer checking IDs, a recipe followed by someone who cannot taste. List five or more candidates.
3. **Test each candidate for honesty.** Write what the analogy gets right and where it breaks. Drop any that teaches something false. (A wall for a guardrail is false: a guardrail reads and judges each request. A wall just stands there.)
4. **The story spine**, three to six beats, each one sentence: the everyday situation → the thing that should happen → what we tried → what we found (the surprise) → why, if known → what to do about it. One idea per beat. Use natural, standard terminology directly when people know the words (*agent framework*, *benchmark*, *sandbox*, *guardrail*, *parameters*), and let the panel's `words` glossary define specialized terms plainly for newcomers—never dodge normal terms with clumsy baby-talk substitutes.
5. **One running example** (one model, one dataset) against one starting line. Never a tour of the table.

## Stage 4: design the visuals

Decide the **one central image** first: the picture someone would redraw on a napkin to explain this paper. Then decide how each beat uses it.

- Sketch at least **three different central images** in words (what is drawn, what moves or changes between panels, where the key number sits). Choose one and write why the others lost.
- The central image should **show the mechanism**, with the numbers arriving as a consequence. "New lessons written over the safety lesson on the same page" explains fine-tuning; "34 of 50" is then just how much.
- **Change one thing between panels.** The same scene, redrawn with one difference, is how a reader sees cause and effect. Prefer that to a new scene per panel.
- **Numbers**: show only the two or three that carry the story, big, inside the scene. A physical quantity for an amount (a level, a pile, a distance). Do not draw 100 small things to show a percentage, and never a grid of repeated icons.
- **Fewer, larger drawings** beat many small ones. A panel may have no drawing if its sentence is enough. Three to five panels is fine.
- It must **look good**: one clear focal point, generous empty space, a few confident shapes, at most three or four labels of two to four words, the accent colour on exactly the thing to notice (and meaning the same thing in every panel).
- It must be **this paper's**. Look at the other files in `src/_includes/paper-art/` and do not reuse another page's image.
- Safety papers: never draw or write operational harmful detail; trail off with "…". Never name a client or customer company. Bias papers: people are identical neutral figures.

**The cover test** (do it now, on the written sketch): cover the paragraph. Does the picture plus the headline still tell the beat? If the picture only decorates, redesign it.

**Checkpoint.** Unless the user said to run unattended, show them, in a short message: the one sentence, the chosen analogy and where it breaks, the central image, and the beats with one line per drawing. Get a yes before drawing. This is cheap; a wrong picture idea is not.

## Stage 5: draw

Files:
- `src/_includes/paper-art/<id>.js` exports `{ <name>: { h, desc, draw(k) } }`, one entry per drawing. Read the header of `src/_includes/paper-art/_kit.js` first: viewBox is 480 wide, you choose `h`; strokes, fills and type come from the kit's classes only (no colours, no `<style>`, no images, no emoji); `desc` is the text alternative, with the numbers.
- `src/_data/paperNotes/<id>.js` exports `{ lead, story, so, careful, figure: false, source }`. Each `story` item: `say` (headline, a plain full sentence), `pose` (mascot: talk, look, nod, shrug, thumbs, rest), `art: "<name>"`, `explain` (one `<p>`, two to four short sentences). The schema is in the header of `kumar2024vulnerabilities.js`. Do not use the generic `chat` / `flow` / `grids` / `bars` pictures.

Drawing:
- The kit is only a pen. Draw the actual thing with paths and shapes, and write helpers at the top of your file for anything used twice. If the kit truly lacks something general, add it to the kit.
- Compute geometry; use `k.rng` / `k.pick` for anything irregular, never `Math.random`.
- Draw large. Fill the 480 width. Shapes should read at phone size (the drawing is then about 350px wide).
- On phones the type is a tenth larger relative to the drawing: leave room after every label, mark secondary labels `x` (hidden on phones).
- Same thing, same scale, across panels that are meant to be compared.

Words (`say`, `explain`, `lead`, `so`, `careful`): first person ("we" for the work, "I" for opinions), natural clear words (use normal tech/AI terms people know—*agent framework*, *benchmark*, *guardrail*, *sandbox*, *fine-tuning*—directly instead of circumlocutions like "another program", and use `words` under each panel to define terms for newcomers), short sentences, typographic quotes, no em dashes, no "not X but Y", no hype words, no bold labels. `careful` is the honest limits from the fact sheet. `source` says which version the numbers are from. If an example is invented, say "(The example above is made up, to show the idea.)".

## Craft: it has to look designed

The owner's bar, in his words: the visuals "should feel like a world class designer has designed it", not handed off. A correct diagram is not enough. Before drawing, read `DESIGN.md` and look at two or three of the blog banners in `src/_includes/banners/` rendered on the site: that is the house standard for finish. Then hold every drawing to this:

- **Compose before you draw.** Decide the focal point, the reading path (where the eye lands, where it goes next) and the empty space. Sketch the layout as three or four big blocks on a grid before any detail. One thing is clearly the largest and darkest; everything else supports it.
- **Hierarchy in the line.** Three weights at most: a bold contour for the subject, a regular line for supporting objects, a hairline for ground, texture and guides. A drawing made entirely of one thin line looks like a wireframe. If the kit's classes cannot give you this, extend the kit and the `.pa` CSS (keep it to the page's colour tokens).
- **Mass, not only outline.** Use fills and tints so shapes have weight: the subject in a solid or tinted fill, shadows or a ground line to seat objects, overlap to give depth. A picture needs a few dark areas to anchor it.
- **Drawn objects, not symbols.** A document has a curl and a shadow; a desk has thickness; a person has a posture. Give each object one characteristic detail, drawn carefully, and leave out the rest. Clip-art icons in a row is the look to avoid.
- **One geometry.** Pick a corner radius, a stroke end, an angle for perspective and a spacing unit, and use them everywhere in the paper. Align edges and centres on purpose. Check optical alignment by eye in the screenshot, not by numbers.
- **Type is part of the picture.** Few labels, set with intent: a large serif numeral as a graphic element, a small label tucked against the thing it names. No label floating in the middle of nowhere, no label doing a picture's job.
- **Accent with restraint.** One accent, used once or twice per drawing, on the thing the panel is about. Everything else is the pencil greys.
- **Rhythm across the page.** Vary scale between panels: one wide establishing scene, one close-up, one comparison. Six panels of the same size and density read as a template.
- **Finish.** No stray gaps, near-misses or accidental touches. Equal spacing where it should be equal. Zoom into the 2x screenshot and fix what a designer would be embarrassed by.

Budget for it: expect at least three full rounds of draw, look, redraw per drawing. The first render is a sketch.

## Look, judge, redo

Build into the scratchpad, never into `_site`, and never run `npm start` (the owner often has it running):

    S=<scratchpad>
    npx eleventy --output="$S/site" 2>&1 | grep -iE "error|Wrote"
    (cd "$S/site" && python3 -m http.server 8893 >/dev/null 2>&1 &)      # once
    PORT=8893 OUT="$S/shots" node .claude/skills/paper-explainer/shoot.js <id>

Read the PNGs: desktop, phone, dark, and each `<id>-art-<n>.png` (a drawing on its own, no words).

Then get a judgment that is not yours. Give a fresh agent ONLY the `art` PNGs and the headlines, not the paragraphs and not your plan, and ask: "For each picture, say in one sentence what it is telling you. Then say what the paper found." Compare with your one sentence from stage 3. Where the reader's version differs, the picture is wrong, not the reader. Also ask it to name the weakest drawing and anything that looks like a chart in costume.

Then an art-director pass, separate from the reader test. Give another fresh agent the full desktop and phone screenshots and this instruction: "You are a senior editorial illustrator and art director reviewing a junior's work for a top publication. Score each drawing 1 to 10 for composition, hierarchy, craft and originality. For anything under 8, say exactly what is wrong and how you would redraw it. Say which drawings look like a diagram or a template rather than an illustration. Be hard to please." Do what it says, re-render, and send it back. Loop until every drawing scores 8 or more, or you have done four rounds; if a drawing is still under 8 after four rounds, its idea is wrong, so go back to stage 4. Do not settle for "good enough" (the owner's standing rule: iterate with a critic until it is the best you can make).

Fix and repeat until all of these hold:
- A stranger gets the one sentence from the pictures and headlines alone.
- No drawing is a grid of repeated icons or a bar chart in costume.
- Nothing appears before it has been introduced.
- Every number is in the paper, at the place the fact sheet says.
- It would not be mistaken for another paper's page.
- `shoot.js` prints `ok` three times; nothing clipped or overlapping at 390px; it holds up in dark.
- The art director scores every drawing 8 or more, and you would put it in a portfolio.
- Honestly: is it good, or just okay? If just okay, the central image is the problem. Go back to stage 4, not to the pen.

## Finish

Do not commit unless asked. Tell the user: the one sentence, the central image, where the analogy breaks, anything in the paper that disagreed with itself, any made-up example, and what you think is still the weakest part. Remind them to restart `npm start` if `.eleventy.js` or the kit changed.
