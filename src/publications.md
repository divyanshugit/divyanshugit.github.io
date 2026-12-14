---
layout: simple.njk
title: Publications
description: "Papers by Divyanshu Kumar on making AI systems efficient, secure and private: quantization, red-teaming, guardrails, evaluation and graph reasoning."
permalink: /publications.html
mascot: true
---
<div class="g-head">{% guide { w: 72, wp: 64, cls: "g-h1", poses: ["look"], data: { look: ".pubs-item" } } %}<h1 class="title">Publications</h1></div>
<p class="small muted pub-intro">{{ collation.total }} papers since {{ collation.from }} · NeurIPS, AAAI, and ICML workshops, plus arXiv · * shared first authorship · <a href="https://scholar.google.com/citations?user=KdLbMkYAAAAJ&hl=en">Google Scholar ↗</a></p>

<div class="pub-ledger">
{%- for y in pubYears %}
  <section class="pub-sec" aria-labelledby="y-{{ y.year }}">
    <h2 class="pub-yr" id="y-{{ y.year }}">{{ y.year }}</h2>
    <ol class="pubs">
    {%- for p in y.items %}
      <li class="pubs-item" id="{{ p.id }}">
        <a class="pub-t" href="/publications/{{ p.id }}.html">{{ p.title }}</a>
        <div class="pub-a">{{ p.authors | authorList | safe }}</div>
        <div class="pub-m">
          <span class="pub-v">{{ p.venueShort }}{% if p.poster %} · poster{% endif %}</span>
          {%- if p.firstish %}<span class="tag">{{ "co-first" if p.coFirst else "first author" }}</span>{% endif %}
          {%- if paperNotes[p.id] or p.extra.length %}
          <span class="pub-links">{% if paperNotes[p.id] %}<a href="/publications/{{ p.id }}.html#short-version">short version →</a>{% endif %}{% for u in p.extra %}<a href="{{ u.url }}">{{ u.label }} ↗</a>{% endfor %}</span>
          {%- endif %}
        </div>
      </li>
    {%- endfor %}
    </ol>
  </section>
{%- endfor %}
</div>
