/* Minimal two-tone interactive plots for Search/RAG Cross-Encoder Rerankers on Metal 4.
   Data verbatim from results_rerank/{scenario1,scenario2,scenario3,beir_eval,scenario4_soak}.json.
   Colors bind exclusively to simple.css neutrals + var(--link) (Day / Night native). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';

  function S(tag, attrs, text) {
    var n = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null) n.setAttribute(k, String(attrs[k])); });
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function h(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'cls') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
      else if (attrs[k] != null) n.setAttribute(k, String(attrs[k]));
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function fmtN(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function createTip(root) {
    var tip = h('div', { cls: 'mr-tip', role: 'status', 'aria-live': 'polite' });
    root.appendChild(tip);
    function pos(e) {
      if (!e || e.clientX === undefined) return;
      var r = root.getBoundingClientRect(), tw = tip.offsetWidth || 200, th = tip.offsetHeight || 88;
      var x = e.clientX - r.left + 14, y = e.clientY - r.top - th - 10;
      if (x + tw + 8 > r.width) x = e.clientX - r.left - tw - 14;
      if (x < 8) x = 8;
      if (y < 8) y = e.clientY - r.top + 14;
      if (y + th + 8 > r.height) y = Math.max(8, r.height - th - 8);
      tip.style.left = Math.round(x) + 'px';
      tip.style.top = Math.round(y) + 'px';
    }
    return {
      show: function (title, rows, note, e) {
        tip.innerHTML = '';
        tip.appendChild(h('div', { cls: 'mr-tip__t', text: title }));
        (rows || []).forEach(function (row) {
          tip.appendChild(h('div', { cls: 'mr-tip__r' }, [
            h('span', { text: row[0] }), h('b', { cls: row[2] ? 'is-link' : '', text: row[1] })
          ]));
        });
        if (note) tip.appendChild(h('div', { cls: 'mr-tip__n', text: note }));
        tip.classList.add('is-on'); pos(e);
      },
      move: function (e) { if (tip.classList.contains('is-on')) pos(e); },
      hide: function () { tip.classList.remove('is-on'); }
    };
  }

  function bindHover(el, open, tip) {
    el.setAttribute('tabindex', '0');
    el.addEventListener('mouseenter', open);
    el.addEventListener('mousemove', function (e) { tip.move(e); });
    el.addEventListener('mouseleave', tip.hide);
    el.addEventListener('focus', open);
    el.addEventListener('blur', tip.hide);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(e); } });
  }
  function figHead(k, t, s) {
    return h('div', { cls: 'mr-head' }, [
      h('span', { cls: 'mr-kicker', text: k }),
      h('h4', { cls: 'mr-title', text: t }),
      s ? h('p', { cls: 'mr-sub', text: s }) : null
    ]);
  }
  function tabs(items, active, onPick, label) {
    var wrap = h('div', { cls: 'mr-tabs', role: 'group', 'aria-label': label });
    items.forEach(function (it, i) {
      if (i) wrap.appendChild(h('span', { cls: 'mr-sep', 'aria-hidden': 'true', text: '·' }));
      wrap.appendChild(h('button', {
        type: 'button', cls: 'mr-tab', 'aria-pressed': String(it[0] === active),
        text: it[1], onClick: function () { onPick(it[0]); }
      }));
    });
    return wrap;
  }
  function spreadY(items, gap, lo, hi) {
    items.sort(function (a, b) { return a.ly - b.ly; });
    for (var i = 1; i < items.length; i++) if (items[i].ly - items[i - 1].ly < gap) items[i].ly = items[i - 1].ly + gap;
    if (items.length && items[items.length - 1].ly > hi) {
      items[items.length - 1].ly = hi;
      for (i = items.length - 2; i >= 0; i--) if (items[i + 1].ly - items[i].ly < gap) items[i].ly = items[i + 1].ly - gap;
    }
    if (items.length && items[0].ly < lo) items[0].ly = lo;
    return items;
  }
  function bindSnap(svg, hit, count, xAt, onIdx, onLeave) {
    var move = function (e) {
      var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      var sx = pt.matrixTransform(svg.getScreenCTM().inverse()).x, bi = 0, bd = 1e9;
      for (var i = 0; i < count; i++) { var d = Math.abs(sx - xAt(i)); if (d < bd) { bd = d; bi = i; } }
      onIdx(bi, e);
    };
    hit.addEventListener('mouseenter', move);
    hit.addEventListener('mousemove', move);
    hit.addEventListener('mouseleave', onLeave);
  }

  /* Prism C++ highlighting patch for Metal Shading Language keywords */
  var metalPatched = false;
  function patchPrismMetal() {
    if (metalPatched) return true;
    if (!window.Prism || !Prism.languages || !Prism.languages.cpp) return false;
    metalPatched = true;
    Prism.languages.insertBefore('cpp', 'keyword', {
      'metal-qualifier': {
        pattern: /\b(?:device|threadgroup|constant|kernel|half|half2|half4|bfloat|int8_t|uint|uint2|uint3|ushort|tensor|tensor_inline|tensor_ops|cooperative_tensor|dextents|matmul2d|matmul2d_descriptor|execution_simdgroups|dynamic_extent|mem_flags|simd_max|simd_sum|simd_shuffle_xor|threadgroup_barrier)\b/,
        alias: 'class-name'
      }
    });
    document.querySelectorAll('pre code.language-cpp').forEach(function (b) { Prism.highlightElement(b); });
    return true;
  }
  var pt = 0, pTimer = setInterval(function () { if (patchPrismMetal() || ++pt > 40) clearInterval(pTimer); }, 120);

  /* 1. #mr-pipeline — IMPLEMENTATION: Single Metal 4 Command Buffer */
  var STAGES = [
    { t: 'Ragged Pack', sub: 'flat_ids + cu_seq', f: 0,
      opt: 'Packs variable-length query–doc pairs contiguously using flat_ids + cu_seqlens with zero padding tokens.',
      win: '0.0% pad waste vs 59.6%–72.8% on padded MPS batches (B=64)',
      cap: 'Eliminates rectangular padding entirely: gte-modernbert at B=64 drops from 72.8% wasted FLOPs to 0.0%.' },
    { t: 'Embed + Norm', sub: 'half4 · 1 sg', f: 0,
      opt: 'Fuses token/position/type embedding lookup with barrier-free 1-simdgroup LayerNorm / RMSNorm using half4 loads.',
      win: '0 threadgroup barriers · single global read/write pass',
      cap: 'One simdgroup owns each packed token row across ModernBERT, XLM-RoBERTa (BGE-M3), and Qwen3.' },
    { t: 'MPP QKV + RoPE', sub: 'QK-Norm fused', f: 1,
      opt: 'Neural Accelerator matmul2d computes Q, K, and V tiles, applying RoPE and QK-Norm (Qwen3) in registers before head-major stores.',
      win: 'Removes intermediate buf_qkv and separate RoPE/Norm launches',
      cap: 'Tile width aligns with head_dim so Q/K rotation and QK-Norm stay in fast cooperative_tensor registers.' },
    { t: 'Ragged FA + KV', sub: 'shared prefix', f: 1,
      opt: 'Block-sparse ragged FlashAttention respects cu_seqlens boundaries; Qwen3 shares one prefilled query KV prefix across all docs.',
      win: '1.36× over ragged Qwen3 at B=32 (101.9 vs 75.2 req/s)',
      cap: 'Never attends across pair boundaries. Query-grouped prefix KV reuses the prompt + query across every candidate doc.' },
    { t: 'GeGLU / SwiGLU', sub: 'in-reg act', f: 1,
      opt: 'Pairs gate and up matmul2d tiles sharing the L1 input tile, applies GeGLU (GTE) or SwiGLU (Qwen3) in registers, and fuses residual add.',
      win: 'Deletes [T, 2I] activation buffer & extra elementwise passes',
      cap: 'Down-projection folds the residual addition into its final store inside the same Metal 4 command buffer.' },
    { t: 'CLS / Last-Tok', sub: '2-row lm_head', f: 1,
      opt: 'Skips non-pooled rows in the final layer and evaluates Qwen3 lm_head only on the ["no", "yes"] logits at the last token.',
      win: 'Lossless parity: 0.0073–0.0335 max diff vs FP32',
      cap: 'Exact MS MARCO NDCG@10 parity: GTE 0.7166 (vs 0.7166 FP32), BGE-M3 0.7358, Qwen3 0.6686 (vs 0.6687 FP32).' }
  ];

  function mountPipeline(root) {
    root.innerHTML = '';
    root.appendChild(figHead(
      'IMPLEMENTATION',
      'Fused ragged reranker pipeline',
      'Outlined boxes are memory-bound transforms; tinted blue boxes are fused Metal 4 MPP kernels. Hover or focus any stage.'
    ));
    var tip = createTip(root);
    var W = 720, H = 104, pad = 12, gap = 12, bw = (W - pad * 2 - gap * (STAGES.length - 1)) / STAGES.length;
    var svg = S('svg', { class: 'mr-svg', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Single Metal 4 command buffer execution pipeline' });
    var defs = S('defs', {}), mk = S('marker', { id: 'mr-arr', viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 5, markerHeight: 5, orient: 'auto' });
    mk.appendChild(S('path', { d: 'M0,1 L7,4 L0,7 z', fill: 'var(--text-3)' }));
    defs.appendChild(mk); svg.appendChild(defs);

    // Outer Single Metal 4 Command Buffer bracket
    svg.appendChild(S('rect', { x: 2, y: 18, width: W - 4, height: 78, rx: 6, fill: 'none', stroke: 'var(--rule-2)', 'stroke-width': 1, 'stroke-dasharray': '4 3' }));
    svg.appendChild(S('rect', { x: W / 2 - 118, y: 8, width: 236, height: 18, fill: 'var(--bg)' }));
    svg.appendChild(S('text', { x: W / 2, y: 20, 'text-anchor': 'middle', fill: 'var(--link)', 'font-size': 10, 'font-weight': 700, 'letter-spacing': '0.08em' }, 'SINGLE METAL 4 COMMAND BUFFER'));

    var cap = h('p', { cls: 'mr-cap' }), els = [];
    function setCap(i) {
      els.forEach(function (g, gi) { g.classList.toggle('is-hi', gi === i); });
      cap.innerHTML = '';
      cap.appendChild(h('strong', { text: STAGES[i].t + ' (' + STAGES[i].sub + '): ' }));
      cap.appendChild(document.createTextNode(STAGES[i].cap));
    }

    STAGES.forEach(function (st, i) {
      var x = pad + i * (bw + gap), g = S('g', { class: 'mr-node', role: 'button', 'aria-label': st.t + ' — ' + st.sub });
      g.appendChild(S('rect', {
        class: 'mr-box', x: x, y: 34, width: bw, height: 50, rx: 4,
        fill: st.f ? 'var(--ink-wash)' : 'transparent',
        stroke: st.f ? 'var(--link)' : 'var(--rule-2)', 'stroke-width': st.f ? 1.2 : 1
      }));
      g.appendChild(S('text', {
        x: x + bw / 2, y: 55, 'text-anchor': 'middle',
        fill: st.f ? 'var(--link)' : 'var(--text-2)', 'font-size': 10.6, 'font-weight': 700
      }, st.t));
      g.appendChild(S('text', {
        x: x + bw / 2, y: 71, 'text-anchor': 'middle',
        fill: 'var(--text-3)', 'font-size': 8.9, class: 'mr-mono'
      }, st.sub));
      bindHover(g, function (e) {
        setCap(i);
        tip.show('Stage ' + (i + 1) + ' · ' + st.t, [
          ['Measured win', st.win, true]
        ], st.opt, e);
      }, tip);
      els.push(g); svg.appendChild(g);
      if (i + 1 < STAGES.length) {
        svg.appendChild(S('line', { x1: x + bw + 1, y1: 59, x2: x + bw + gap - 1, y2: 59, stroke: 'var(--text-3)', 'stroke-width': 1, 'marker-end': 'url(#mr-arr)' }));
      }
    });
    root.appendChild(svg); root.appendChild(cap); setCap(3);
  }

  /* 2. #mr-s1 — SCENARIO 1: Gain / Loss vs PyTorch MPS FP16 (B = 1, S = 32 → 512) */
  var SEQS = [32, 64, 128, 256, 512];
  var S1 = {
    gte: {
      name: 'GTE-ModernBERT', short: 'GTE', params: '149M',
      mps:  [3.054, 3.442, 4.306, 6.506, 11.773],
      mlx:  [4.132, 4.397, 6.141, 6.879, 10.073],
      fp16: [2.457, 2.671, 3.150, 4.187, 7.779],
      int8: [1.891, 2.335, 3.110, 4.330, 8.085],
      msFp: 0.7166, msI8: 0.7137, msMps: 0.7174, beirFp: 0.469, beirI8: 0.4695
    },
    bge: {
      name: 'BGE-M3', short: 'BGE-M3', params: '568M',
      mps:  [4.643, 4.908, 5.396, 8.425, 16.978],
      mlx:  [9.467, 9.943, 12.590, 15.302, 23.756],
      fp16: [4.731, 5.189, 6.011, 8.913, 17.531],
      int8: [3.117, 3.926, 5.495, 8.750, 18.341],
      msFp: 0.7358, msI8: 0.7380, msMps: 0.7358, beirFp: 0.4569, beirI8: 0.4571
    },
    qwen3: {
      name: 'Qwen3-0.6B', short: 'Qwen3', params: '596M',
      mps:  [9.425, 10.586, 12.588, 18.767, 35.861],
      mlx:  [15.082, 16.027, 20.026, 22.981, 36.751],
      fp16: [6.815, 7.540, 8.966, 13.010, 25.132],
      int8: [4.404, 5.524, 9.012, 14.037, 28.161],
      msFp: 0.6686, msI8: 0.6701, msMps: 0.6685, beirFp: 0.4661, beirI8: 0.4652
    }
  };

  function mountS1(root) {
    var st = { mode: 'speedup', model: 'qwen3' };
    function render() {
      root.innerHTML = '';
      root.appendChild(figHead(
        'SCENARIO 1',
        'Gain / loss vs PyTorch MPS FP16 (B = 1, S = 32 → 512)',
        st.mode === 'speedup'
          ? 'Above 1.0× dashed parity is faster than PyTorch MPS FP16; below is slower. Solid = FP16, dotted = INT8.'
          : 'Raw p50 latency (ms) across sequence lengths. Lower is better.'
      ));
      var controls = [tabs([['speedup', 'Speedup vs MPS'], ['raw', 'Raw latency (ms)']], st.mode, function (v) { st.mode = v; render(); }, 'View')];
      if (st.mode === 'raw') controls.push(tabs([['qwen3', 'Qwen3-0.6B'], ['gte', 'GTE-ModernBERT'], ['bge', 'BGE-M3']], st.model, function (v) { st.model = v; render(); }, 'Model'));
      root.appendChild(h('div', { cls: 'mr-bar' }, controls));
      var tip = createTip(root);

      if (st.mode === 'speedup') {
        var W = 720, H = 248, L = 48, R = 178, T = 18, B = 30, pW = W - L - R, pH = H - T - B;
        var yLo = 0.75, yHi = 2.30;
        var xAt = function (i) { return L + (i / (SEQS.length - 1)) * pW; };
        var yAt = function (v) { return T + pH - ((v - yLo) / (yHi - yLo)) * pH; };
        var svg = S('svg', { class: 'mr-svg', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Speedup vs PyTorch MPS FP16 across sequence lengths' });

        // Subtle wash below 1.0× parity to highlight honest regression zone
        svg.appendChild(S('rect', { x: L, y: yAt(1.0), width: pW, height: T + pH - yAt(1.0), fill: 'var(--paper-2)' }));
        [0.8, 1.0, 1.25, 1.5, 1.75, 2.0, 2.25].forEach(function (v) {
          var gy = yAt(v), base = Math.abs(v - 1.0) < 0.001;
          svg.appendChild(S('line', { x1: L, y1: gy, x2: L + pW, y2: gy, stroke: base ? 'var(--text-3)' : 'var(--rule)', 'stroke-width': base ? 1.2 : 1, 'stroke-dasharray': base ? '4 3' : '' }));
          svg.appendChild(S('text', { x: L - 8, y: gy + 4, 'text-anchor': 'end', fill: base ? 'var(--text)' : 'var(--text-3)', 'font-size': 10.6, 'font-weight': base ? 700 : 400, class: 'mr-mono' }, v.toFixed(v % 0.5 === 0 ? 1 : 2) + '×'));
        });
        SEQS.forEach(function (q, i) { svg.appendChild(S('text', { x: xAt(i), y: H - 9, 'text-anchor': 'middle', fill: 'var(--text-3)', 'font-size': 10.8, class: 'mr-mono' }, 'S=' + q)); });

        var lines = [
          { m: 'qwen3', k: 'int8', lbl: 'Qwen3 INT8', col: 'var(--link)',   sw: 1.5, dash: '2 3', op: 0.85 },
          { m: 'qwen3', k: 'fp16', lbl: 'Qwen3 FP16', col: 'var(--link)',   sw: 2.3, dash: '',    op: 1 },
          { m: 'gte',   k: 'int8', lbl: 'GTE INT8',   col: 'var(--text-2)', sw: 1.5, dash: '2 3', op: 0.85 },
          { m: 'gte',   k: 'fp16', lbl: 'GTE FP16',   col: 'var(--text)',   sw: 2.0, dash: '',    op: 0.9 },
          { m: 'bge',   k: 'fp16', lbl: 'BGE FP16',   col: 'var(--text-3)', sw: 1.8, dash: '6 3', op: 1 },
          { m: 'bge',   k: 'int8', lbl: 'BGE INT8',   col: 'var(--text-3)', sw: 1.4, dash: '2 3', op: 0.85 }
        ];
        lines.forEach(function (ln) {
          var M = S1[ln.m], pts = SEQS.map(function (q, i) { return M.mps[i] / M[ln.k][i]; });
          ln.pts = pts;
          svg.appendChild(S('path', {
            d: pts.map(function (v, i) { return (i ? 'L' : 'M') + xAt(i).toFixed(1) + ',' + yAt(v).toFixed(1); }).join(' '),
            fill: 'none', stroke: ln.col, 'stroke-width': ln.sw, 'stroke-dasharray': ln.dash, opacity: ln.op
          }));
          pts.forEach(function (v, i) {
            svg.appendChild(S('circle', { cx: xAt(i), cy: yAt(v), r: ln.k === 'fp16' ? 2.8 : 2.3, fill: ln.k === 'int8' ? 'var(--bg)' : ln.col, stroke: ln.col, 'stroke-width': 1.4 }));
          });
        });

        // Callout peak S=32 wins without overlapping lines
        svg.appendChild(S('text', { x: xAt(0) + 7, y: yAt(9.425 / 4.404) + 3, fill: 'var(--link)', 'font-size': 10, 'font-weight': 700, class: 'mr-mono' }, '2.14×'));

        spreadY(lines.map(function (ln) {
          var endV = ln.pts[4];
          return { ln: ln, y: yAt(endV), ly: yAt(endV), v: endV };
        }), 16, T + 8, T + pH - 4).forEach(function (it) {
          if (Math.abs(it.ly - it.y) > 2) svg.appendChild(S('line', { x1: xAt(4) + 5, y1: it.y, x2: xAt(4) + 11, y2: it.ly, stroke: 'var(--rule-2)', 'stroke-width': 0.9 }));
          svg.appendChild(S('text', {
            x: xAt(4) + 14, y: it.ly + 4, fill: it.ln.col, 'font-size': 10.6,
            'font-weight': it.ln.k === 'fp16' && it.ln.m !== 'bge' ? 700 : 400
          }, it.ln.lbl + ' · ' + it.v.toFixed(2) + '×'));
        });

        var snap = S('g', {}), hit = S('rect', { x: L, y: T, width: pW, height: pH + 10, fill: 'transparent', style: 'cursor:crosshair' });
        bindSnap(svg, hit, SEQS.length, xAt, function (bi, e) {
          snap.innerHTML = '';
          snap.appendChild(S('line', { x1: xAt(bi), y1: T, x2: xAt(bi), y2: T + pH, stroke: 'var(--rule-2)', 'stroke-width': 1 }));
          lines.forEach(function (ln) {
            snap.appendChild(S('circle', { cx: xAt(bi), cy: yAt(ln.pts[bi]), r: 4.3, fill: 'var(--bg)', stroke: ln.col, 'stroke-width': 1.8 }));
          });
          var rows = [];
          ['qwen3', 'gte', 'bge'].forEach(function (mk) {
            var M = S1[mk], rf = M.mps[bi] / M.fp16[bi], ri = M.mps[bi] / M.int8[bi];
            rows.push([M.short + ' FP16', M.fp16[bi].toFixed(2) + ' ms · ' + rf.toFixed(2) + '× (MPS ' + M.mps[bi].toFixed(2) + ')', rf >= 1.0]);
            rows.push([M.short + ' INT8', M.int8[bi].toFixed(2) + ' ms · ' + ri.toFixed(2) + '× (MLX ' + M.mlx[bi].toFixed(2) + ')', ri >= 1.0]);
          });
          tip.show(
            'Scenario 1 · B = 1, S = ' + SEQS[bi], rows,
            'MS MARCO NDCG@10 (FP16/MPS): GTE 0.7166/0.7174 · BGE 0.7358/0.7358 · Qwen3 0.6686/0.6685. BEIR avg: 0.4690 / 0.4569 / 0.4661.',
            e
          );
        }, function () { snap.innerHTML = ''; tip.hide(); });
        svg.appendChild(snap); svg.appendChild(hit);
        root.appendChild(svg);
        root.appendChild(h('p', { cls: 'mr-cap', text: 'INT8 leads short sequences (Qwen3 2.14×, GTE 1.62×, BGE 1.49× at S=32). BGE-M3 FP16 honestly trails MPS FP16 at B=1 (0.90×–0.98×) until batching kicks in.' }));
      } else {
        var M = S1[st.model];
        var W2 = 720, H2 = 228, L2 = 48, R2 = 196, T2 = 16, B2 = 28, pW2 = W2 - L2 - R2, pH2 = H2 - T2 - B2;
        var maxY = Math.max.apply(null, M.mps.concat(M.mlx)) * 1.08;
        var xAt2 = function (i) { return L2 + (i / (SEQS.length - 1)) * pW2; };
        var yAt2 = function (v) { return T2 + pH2 - (v / maxY) * pH2; };
        var svg2 = S('svg', { class: 'mr-svg', viewBox: '0 0 ' + W2 + ' ' + H2, role: 'img', 'aria-label': M.name + ' raw p50 latency' });
        [0, 0.25, 0.5, 0.75, 1].forEach(function (f) {
          var v = maxY * f, gy = yAt2(v);
          svg2.appendChild(S('line', { x1: L2, y1: gy, x2: L2 + pW2, y2: gy, stroke: 'var(--rule)', 'stroke-width': 1 }));
          svg2.appendChild(S('text', { x: L2 - 8, y: gy + 4, 'text-anchor': 'end', fill: 'var(--text-3)', 'font-size': 10.6, class: 'mr-mono' }, v.toFixed(v >= 10 ? 0 : 1)));
        });
        SEQS.forEach(function (q, i) { svg2.appendChild(S('text', { x: xAt2(i), y: H2 - 8, 'text-anchor': 'middle', fill: 'var(--text-3)', 'font-size': 10.8, class: 'mr-mono' }, 'S=' + q)); });
        var rawSer = [
          { k: 'mlx',  name: 'MLX FP16',     col: 'var(--text-3)', sw: 1.6, dash: '3 3' },
          { k: 'mps',  name: 'MPS FP16',     col: 'var(--text-2)', sw: 1.8, dash: '6 3' },
          { k: 'int8', name: 'Metal 4 INT8', col: 'var(--link)',   sw: 1.6, dash: '2 3' },
          { k: 'fp16', name: 'Metal 4 FP16', col: 'var(--link)',   sw: 2.3, dash: '' }
        ];
        rawSer.forEach(function (s) {
          svg2.appendChild(S('path', {
            d: M[s.k].map(function (v, i) { return (i ? 'L' : 'M') + xAt2(i).toFixed(1) + ',' + yAt2(v).toFixed(1); }).join(' '),
            fill: 'none', stroke: s.col, 'stroke-width': s.sw, 'stroke-dasharray': s.dash
          }));
          svg2.appendChild(S('circle', { cx: xAt2(4), cy: yAt2(M[s.k][4]), r: 2.8, fill: s.col }));
        });
        spreadY(rawSer.map(function (s) {
          var v = M[s.k][4]; return { s: s, y: yAt2(v), ly: yAt2(v), v: v };
        }), 16, T2 + 8, T2 + pH2 - 4).forEach(function (it) {
          if (Math.abs(it.ly - it.y) > 2) svg2.appendChild(S('line', { x1: xAt2(4) + 5, y1: it.y, x2: xAt2(4) + 11, y2: it.ly, stroke: 'var(--rule-2)', 'stroke-width': 0.9 }));
          var r = M.mps[4] / it.v, tag = it.s.k === 'mps' ? '1.00×' : r.toFixed(2) + '×';
          svg2.appendChild(S('text', { x: xAt2(4) + 14, y: it.ly + 4, fill: it.s.col, 'font-size': 10.6, 'font-weight': it.s.k === 'fp16' ? 700 : 400 }, it.s.name + ' · ' + it.v.toFixed(2) + ' (' + tag + ')'));
        });
        var snap2 = S('g', {}), hit2 = S('rect', { x: L2, y: T2, width: pW2, height: pH2 + 10, fill: 'transparent', style: 'cursor:crosshair' });
        bindSnap(svg2, hit2, SEQS.length, xAt2, function (bi, e) {
          snap2.innerHTML = '';
          snap2.appendChild(S('line', { x1: xAt2(bi), y1: T2, x2: xAt2(bi), y2: T2 + pH2, stroke: 'var(--rule-2)', 'stroke-width': 1 }));
          rawSer.forEach(function (s) { snap2.appendChild(S('circle', { cx: xAt2(bi), cy: yAt2(M[s.k][bi]), r: 4.3, fill: 'var(--bg)', stroke: s.col, 'stroke-width': 1.8 })); });
          tip.show(M.name + ' (' + M.params + ') · S = ' + SEQS[bi], rawSer.map(function (s) {
            var v = M[s.k][bi], r = M.mps[bi] / v;
            return [s.name, v.toFixed(2) + ' ms · ' + (s.k === 'mps' ? 'base' : r.toFixed(2) + '×'), s.k === 'fp16' || s.k === 'int8'];
          }), 'MS MARCO NDCG@10: FP16 ' + M.msFp.toFixed(4) + ' · INT8 ' + M.msI8.toFixed(4) + ' · MPS ' + M.msMps.toFixed(4) + ' | BEIR avg FP16 ' + M.beirFp.toFixed(4) + ' · INT8 ' + M.beirI8.toFixed(4), e);
        }, function () { snap2.innerHTML = ''; tip.hide(); });
        svg2.appendChild(snap2); svg2.appendChild(hit2);
        root.appendChild(svg2);
        root.appendChild(h('p', { cls: 'mr-cap', text: M.name + ' raw p50 latency across S=32→512 (B=1). Hover to compare Metal 4 vs PyTorch MPS FP16 and MLX FP16 with NDCG@10 parity.' }));
      }
    }
    render();
  }

  /* 3. #mr-s2 — SCENARIO 2: Variable-Length Batch Scaling & Shared Prefix KV (B = 1 → 64) */
  var BS = [1, 4, 8, 16, 32, 64];
  var S2 = {
    gte: {
      name: 'GTE-ModernBERT', short: 'GTE',
      pad:  [0.0, 34.4, 46.4, 57.8, 65.7, 72.8],
      mps:  [[173.7,4.838],[162.4,18.642],[139.3,50.932],[102.1,152.517],[80.2,381.385],[61.5,1089.47]],
      fp16: [[253.1,3.448],[416.5,9.191],[495.6,15.962],[493.3,31.626],[447.1,71.107],[417.4,149.488]]
    },
    bge: {
      name: 'BGE-M3', short: 'BGE-M3',
      pad:  [0.0, 36.5, 53.7, 65.1, 68.4, 70.8],
      mps:  [[150.2,5.906],[102.9,27.414],[55.3,168.558],[45.2,398.107],[42.2,839.881],[38.5,1694.141]],
      fp16: [[119.2,7.654],[173.3,20.573],[160.2,50.343],[173.0,91.985],[188.0,162.230],[181.9,335.410]]
    },
    qwen3Pre: {
      name: 'Qwen3-0.6B Prefix KV', short: 'Qwen3 Prefix',
      pad:  [0.0, 31.6, 38.4, 47.6, 47.6],
      mps:  [[49.0,18.739],[32.9,112.087],[27.9,300.122],[23.2,746.836],[22.0,1551.978]],
      rag:  [[61.4,15.186],[71.1,53.882],[73.4,105.192],[74.4,209.537],[75.2,432.521]],
      pre:  [[42.6,21.643],[77.3,48.515],[89.3,82.690],[98.0,157.316],[101.9,320.264]],
      vsRag:[0.694, 1.087, 1.217, 1.317, 1.355]
    }
  };

  function mountS2(root) {
    var st = { view: 'speedup' };
    function render() {
      root.innerHTML = '';
      root.appendChild(figHead(
        'SCENARIO 2',
        'Variable-length batch scaling & shared prefix KV (B = 1 → 64)',
        st.view === 'speedup'
          ? 'Throughput speedup vs padded PyTorch MPS FP16 (dashed 1.0×). Qwen3 query-grouped prefix KV measured through B = 32.'
          : 'Measured throughput (req/s) across batch sizes. Higher is better.'
      ));
      root.appendChild(h('div', { cls: 'mr-bar' }, [
        tabs([['speedup', 'Speedup vs MPS'], ['rps', 'Throughput (req/s)']], st.view, function (v) { st.view = v; render(); }, 'View')
      ]));
      var tip = createTip(root);
      var W = 720, H = 248, L = 48, R = 194, T = 18, B = 30, pW = W - L - R, pH = H - T - B;
      var xAt = function (i) { return L + (i / (BS.length - 1)) * pW; };
      var isSp = st.view === 'speedup';
      var yLo = isSp ? 0.5 : 0, yHi = isSp ? 7.3 : 540;
      var yAt = function (v) { return T + pH - ((v - yLo) / (yHi - yLo)) * pH; };
      var svg = S('svg', { class: 'mr-svg', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Variable-length batch scaling chart' });

      if (isSp) svg.appendChild(S('rect', { x: L, y: yAt(1.0), width: pW, height: T + pH - yAt(1.0), fill: 'var(--paper-2)' }));
      var ticks = isSp ? [1, 2, 3, 4, 5, 6, 7] : [0, 100, 200, 300, 400, 500];
      ticks.forEach(function (v) {
        var gy = yAt(v), base = isSp && v === 1;
        svg.appendChild(S('line', { x1: L, y1: gy, x2: L + pW, y2: gy, stroke: base ? 'var(--text-3)' : 'var(--rule)', 'stroke-width': base ? 1.2 : 1, 'stroke-dasharray': base ? '4 3' : '' }));
        svg.appendChild(S('text', { x: L - 8, y: gy + 4, 'text-anchor': 'end', fill: base ? 'var(--text)' : 'var(--text-3)', 'font-size': 10.6, 'font-weight': base ? 700 : 400, class: 'mr-mono' }, isSp ? v + '×' : String(v)));
      });
      BS.forEach(function (b, i) { svg.appendChild(S('text', { x: xAt(i), y: H - 9, 'text-anchor': 'middle', fill: 'var(--text-3)', 'font-size': 10.8, class: 'mr-mono' }, 'B=' + b)); });

      var series = [
        { lbl: 'GTE ragged',   col: 'var(--link)',   sw: 2.3, dash: '',    vals: BS.map(function (_, i) { return isSp ? S2.gte.fp16[i][0] / S2.gte.mps[i][0] : S2.gte.fp16[i][0]; }) },
        { lbl: 'BGE-M3 ragged',col: 'var(--text)',   sw: 2.0, dash: '6 3', vals: BS.map(function (_, i) { return isSp ? S2.bge.fp16[i][0] / S2.bge.mps[i][0] : S2.bge.fp16[i][0]; }) },
        { lbl: 'Qwen3 prefix', col: 'var(--link)',   sw: 2.0, dash: '2 3', vals: [0,1,2,3,4].map(function (i) { return isSp ? S2.qwen3Pre.pre[i][0] / S2.qwen3Pre.mps[i][0] : S2.qwen3Pre.pre[i][0]; }) },
        { lbl: 'Qwen3 ragged', col: 'var(--text-3)', sw: 1.5, dash: '4 3', vals: [0,1,2,3,4].map(function (i) { return isSp ? S2.qwen3Pre.rag[i][0] / S2.qwen3Pre.mps[i][0] : S2.qwen3Pre.rag[i][0]; }) }
      ];
      series.forEach(function (s) {
        svg.appendChild(S('path', {
          d: s.vals.map(function (v, i) { return (i ? 'L' : 'M') + xAt(i).toFixed(1) + ',' + yAt(v).toFixed(1); }).join(' '),
          fill: 'none', stroke: s.col, 'stroke-width': s.sw, 'stroke-dasharray': s.dash
        }));
        s.vals.forEach(function (v, i) { svg.appendChild(S('circle', { cx: xAt(i), cy: yAt(v), r: 2.7, fill: s.col })); });
      });

      if (isSp) {
        svg.appendChild(S('text', { x: xAt(0) + 6, y: yAt(0.79) + 12, fill: 'var(--text-2)', 'font-size': 9.8, class: 'mr-mono' }, 'BGE 0.79× · Qwen3 0.87×'));
      }

      var endItems = series.map(function (s) {
        var li = s.vals.length - 1, v = s.vals[li];
        return { s: s, x: xAt(li), y: yAt(v), ly: yAt(v), v: v, li: li };
      });
      // Offset Qwen3 labels slightly left if at B=32, or route cleanly to right margin
      spreadY(endItems, 18, T + 10, T + pH - 8).forEach(function (it) {
        var lx = xAt(5) + 12;
        svg.appendChild(S('line', { x1: it.x + 5, y1: it.y, x2: lx - 4, y2: it.ly, stroke: 'var(--rule-2)', 'stroke-width': 0.85, 'stroke-dasharray': it.li < 5 ? '2 2' : '' }));
        var txt = it.s.lbl + ' · ' + (isSp ? it.v.toFixed(2) + '×' : it.v.toFixed(1) + ' rps');
        if (it.li < 5) txt += ' (B=32)';
        svg.appendChild(S('text', { x: lx, y: it.ly + 4, fill: it.s.col, 'font-size': 10.4, 'font-weight': it.s.lbl === 'GTE ragged' || it.s.lbl === 'Qwen3 prefix' ? 700 : 400 }, txt));
      });

      var snap = S('g', {}), hit = S('rect', { x: L, y: T, width: pW, height: pH + 10, fill: 'transparent', style: 'cursor:crosshair' });
      bindSnap(svg, hit, BS.length, xAt, function (bi, e) {
        snap.innerHTML = '';
        snap.appendChild(S('line', { x1: xAt(bi), y1: T, x2: xAt(bi), y2: T + pH, stroke: 'var(--rule-2)', 'stroke-width': 1 }));
        series.forEach(function (s) {
          if (bi < s.vals.length) snap.appendChild(S('circle', { cx: xAt(bi), cy: yAt(s.vals[bi]), r: 4.3, fill: 'var(--bg)', stroke: s.col, 'stroke-width': 1.8 }));
        });
        var rows = [
          ['GTE Metal 4', S2.gte.fp16[bi][0].toFixed(1) + ' rps · ' + S2.gte.fp16[bi][1].toFixed(1) + ' ms · ' + (S2.gte.fp16[bi][0] / S2.gte.mps[bi][0]).toFixed(2) + '×', true],
          ['GTE MPS pad', S2.gte.mps[bi][0].toFixed(1) + ' rps · pad ' + S2.gte.pad[bi].toFixed(1) + '%'],
          ['BGE Metal 4', S2.bge.fp16[bi][0].toFixed(1) + ' rps · ' + S2.bge.fp16[bi][1].toFixed(1) + ' ms · ' + (S2.bge.fp16[bi][0] / S2.bge.mps[bi][0]).toFixed(2) + '×', S2.bge.fp16[bi][0] >= S2.bge.mps[bi][0]],
          ['BGE MPS pad', S2.bge.mps[bi][0].toFixed(1) + ' rps · pad ' + S2.bge.pad[bi].toFixed(1) + '%']
        ];
        var note = 'Ragged Metal 4 pad waste: 0.0% across all batch sizes.';
        if (bi < 5) {
          var q = S2.qwen3Pre;
          rows.push(['Qwen3 Prefix', q.pre[bi][0].toFixed(1) + ' rps · ' + q.pre[bi][1].toFixed(1) + ' ms · ' + (q.pre[bi][0] / q.mps[bi][0]).toFixed(2) + '×', q.pre[bi][0] >= q.mps[bi][0]]);
          rows.push(['Qwen3 Ragged', q.rag[bi][0].toFixed(1) + ' rps · ' + (q.rag[bi][0] / q.mps[bi][0]).toFixed(2) + '×']);
          note = 'Qwen3 prefix vs ragged: ' + q.vsRag[bi].toFixed(3) + '× · MPS pad waste: ' + q.pad[bi].toFixed(1) + '%.';
        }
        tip.show('Scenario 2 · B = ' + BS[bi], rows, note, e);
      }, function () { snap.innerHTML = ''; tip.hide(); });
      svg.appendChild(snap); svg.appendChild(hit);
      root.appendChild(svg);
      root.appendChild(h('p', { cls: 'mr-cap', text: 'As batch size grows, padded MPS loses 47.6%–72.8% of compute to padding. BGE-M3 crosses from 0.79× (B=1) to 4.72× (B=64); Qwen3 prefix KV crosses from 0.87× vs MPS (0.69× vs ragged) to 4.63× vs MPS (1.36× vs ragged) at B=32.' }));
    }
    render();
  }

  /* 4. #mr-s3 — SCENARIO 3: 50,000-Request Simultaneous Burst (B = 32) */
  var S3_ROWS = [
    { g: 'gte',   name: 'GTE · MPS FIFO',         base: 629.39,  drain: 629.39,  rps: 79.4,  meas: 10000, pad: 68.3, bms: '415.8 / 495.8 / 514.2', ours: 0 },
    { g: 'gte',   name: 'GTE · MPS Sorted',       base: 629.39,  drain: 182.34,  rps: 274.2, meas: 50000, pad: 0.1,  bms: '95.2 / 314.7 / 491.8',  ours: 0 },
    { g: 'gte',   name: 'GTE · Metal 4 Cold',     base: 629.39,  drain: 106.54,  rps: 469.3, meas: 50000, pad: 0.0,  bms: '67.1 / 84.9 / 93.3',    ours: 1 },
    { g: 'gte',   name: 'GTE · Metal 4 LRU',      base: 629.39,  drain: 69.19,   rps: 722.7, meas: 50000, pad: null, hit: 32.8, gpu: 33579, bms: '65.4 / 79.9 / 85.2', ours: 2 },
    { g: 'bge',   name: 'BGE · MPS FIFO',         base: 1174.26, drain: 1174.26, rps: 42.6,  meas: 6400,  pad: 67.6, bms: '796.2 / 872.1 / 986.0', ours: 0 },
    { g: 'bge',   name: 'BGE · Metal 4 Cold',     base: 1174.26, drain: 259.62,  rps: 192.6, meas: 16000, pad: 0.0,  bms: '164.3 / 203.0 / 221.6', ours: 1 },
    { g: 'qwen3', name: 'Qwen3 · MPS FIFO',       base: 1941.09, drain: 1941.09, rps: 25.8,  meas: 4800,  pad: 57.0, bms: '1294.3 / 1366.3 / 1389.9', ours: 0 },
    { g: 'qwen3', name: 'Qwen3 · Metal 4 Ragged', base: 1941.09, drain: 464.93,  rps: 107.5, meas: 12800, pad: 0.0,  bms: '296.1 / 333.5 / 355.6', ours: 1 },
    { g: 'qwen3', name: 'Qwen3 · Prefix KV',      base: 1941.09, drain: 373.42,  rps: 133.9, meas: 12805, pad: null, qms: '57.3 / 170.3 / 269.4', avgDocs: 9.25, ours: 2 },
    { g: 'qwen3', name: 'Cascade · GTE → Qwen3',  base: 1941.09, drain: 248.87,  rps: 200.9, meas: 50006, pad: null, esc: 32.9, escPairs: 16449, ours: 2 }
  ];

  function mountS3(root) {
    var st = { filter: 'all' };
    function render() {
      root.innerHTML = '';
      var rows = S3_ROWS.filter(function (r) { return st.filter === 'all' || r.g === st.filter; });
      root.appendChild(figHead(
        'SCENARIO 3',
        '50,000-request simultaneous burst (B = 32)',
        'Speedup vs each model\'s FIFO PyTorch MPS FP16 baseline (1.00× dashed). Labels show speedup · 50k drain seconds.'
      ));
      root.appendChild(h('div', { cls: 'mr-bar' }, [
        tabs([['all', 'All models'], ['gte', 'GTE-ModernBERT'], ['bge', 'BGE-M3'], ['qwen3', 'Qwen3 + Cascade']], st.filter, function (v) { st.filter = v; render(); }, 'Model group')
      ]));
      var tip = createTip(root);
      var W = 720, L = 162, R = 148, T = 10, rH = 29, H = T + rows.length * rH + 8, pW = W - L - R;
      var maxSp = Math.max.apply(null, rows.map(function (r) { return r.base / r.drain; })) * 1.06;
      var svg = S('svg', { class: 'mr-svg', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': '50,000-request burst speedup comparison' });

      var x1 = L + (1.0 / maxSp) * pW;
      svg.appendChild(S('line', { x1: x1, y1: T, x2: x1, y2: H - 6, stroke: 'var(--rule-2)', 'stroke-width': 1, 'stroke-dasharray': '3 3' }));

      rows.forEach(function (r, i) {
        var sp = r.base / r.drain, y = T + i * rH, w = Math.max(4, (sp / maxSp) * pW);
        var txt = sp.toFixed(2) + '× · ' + r.drain.toFixed(1) + ' s';
        var col = r.ours === 2 ? 'var(--link)' : (r.ours === 1 ? 'var(--ink-2)' : 'var(--rule-2)');
        var g = S('g', { class: 'mr-row', role: 'img', 'aria-label': r.name + ' ' + txt });
        g.appendChild(S('rect', { class: 'mr-row-bg', x: 0, y: y + 1, width: W, height: rH - 2, rx: 3 }));
        g.appendChild(S('text', { x: L - 10, y: y + 19, 'text-anchor': 'end', fill: r.ours ? 'var(--text)' : 'var(--text-2)', 'font-size': 11.4, 'font-weight': r.ours === 2 ? 700 : 400 }, r.name));
        g.appendChild(S('rect', { x: L, y: y + 8, width: w, height: 13, rx: 2, fill: col }));
        g.appendChild(S('text', { x: W - 4, y: y + 19, 'text-anchor': 'end', fill: r.ours === 2 ? 'var(--link)' : 'var(--text-2)', 'font-size': 11, 'font-weight': r.ours === 2 ? 700 : 400, class: 'mr-mono' }, txt));
        bindHover(g, function (e) {
          var trows = [
            ['Throughput', r.rps.toFixed(1) + ' req/s', r.ours === 2],
            ['50k drain', r.drain.toFixed(2) + ' s'],
            ['vs FIFO MPS', sp.toFixed(2) + '×', r.ours > 0],
            ['Measured reqs', fmtN(r.meas)]
          ];
          if (r.pad !== null) trows.push(['Pad waste', r.pad.toFixed(1) + '%']);
          if (r.hit !== undefined) trows.push(['LRU cache hit', r.hit.toFixed(1) + '% (' + fmtN(r.gpu) + ' GPU evals)', true]);
          if (r.esc !== undefined) trows.push(['Escalated', r.esc.toFixed(1) + '% (' + fmtN(r.escPairs) + ' pairs)', true]);
          if (r.avgDocs !== undefined) trows.push(['Avg docs / query', r.avgDocs.toFixed(2)]);
          if (r.bms) trows.push(['Batch p50/95/99', r.bms + ' ms']);
          if (r.qms) trows.push(['Query p50/95/99', r.qms + ' ms']);
          tip.show(r.name, trows, 'Cascade pairs GTE Stage 1 with top-3 Qwen3 Prefix KV Stage 2.', e);
        }, tip);
        svg.appendChild(g);
      });
      root.appendChild(svg);
      root.appendChild(h('p', { cls: 'mr-cap', text: 'GTE Zipfian LRU hits 32.8% (722.7 req/s, 9.10×). 2-stage Cascade drains 50k requests in 248.9 s (7.80× vs Qwen3 FIFO).' }));
    }
    render();
  }

  /* 5. #mr-s4 — SCENARIO 4: 1,000,000-Request Sustained Soak (30.5 min) */
  function mountS4(root) {
    // [requests, elapsed_sec, window_rps, batch_p50_ms, batch_p99_ms, rss_mb, metal_alloc_mb]
    var pts = [
      [50016,85.45,585.4,53.979,75.503,414.6,511.7],
      [100032,174.81,559.8,56.108,81.843,416.2,511.7],
      [150048,265.44,552.0,57.166,76.393,416.1,511.7],
      [200064,357.02,546.2,57.422,80.261,416.2,511.7],
      [250080,451.41,529.9,59.367,86.194,416.2,511.7],
      [300096,544.85,535.4,59.237,79.15,416.3,511.7],
      [350112,638.27,535.5,59.204,80.733,416.3,511.7],
      [400128,730.87,540.2,58.537,80.098,416.3,511.7],
      [450144,822.59,545.4,58.153,76.204,416.4,511.7],
      [500160,912.51,556.3,56.861,76.846,416.4,511.7],
      [550176,1000.79,566.6,56.099,75.156,416.5,511.7],
      [600192,1089.4,564.5,56.393,73.618,416.5,511.7],
      [650208,1187.22,511.3,61.779,83.59,416.6,511.7],
      [700224,1289.21,490.5,64.808,87.066,416.6,511.7],
      [750240,1385.49,519.5,60.969,83.662,416.7,511.7],
      [800256,1474.09,564.6,56.217,74.617,416.8,511.7],
      [850272,1562.55,565.5,56.239,75.686,416.8,511.7],
      [900288,1651.48,562.5,56.468,74.945,416.9,511.7],
      [950304,1740.08,564.6,56.167,74.9,416.9,511.7],
      [1000000,1828.42,562.6,56.512,76.075,417.0,511.7]
    ];
    var avg = 546.9, first = pts[0][2], yLo = 460, yHi = 610;
    root.appendChild(figHead(
      'SCENARIO 4',
      '1,000,000-request sustained soak (30.5 min)',
      'gte-modernbert FP16 ragged (B = 32), 20 checkpoints over 1,828.4 s. Throughput (zoomed 460–610 req/s) above flat Metal memory band.'
    ));
    var tip = createTip(root);
    var W = 720, H = 256, L = 52, R = 24, T = 18, pW = W - L - R, pH = 152;
    var memTop = T + pH + 22, memH = 30;
    var xAt = function (i) { return L + (i / (pts.length - 1)) * pW; };
    var yAt = function (v) { return T + pH - ((v - yLo) / (yHi - yLo)) * pH; };
    var svg = S('svg', { class: 'mr-svg', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': '1M request soak throughput and memory stability' });

    // Throughput gridlines & avg
    [470, 500, 530, 560, 590].forEach(function (v) {
      svg.appendChild(S('line', { x1: L, y1: yAt(v), x2: W - R, y2: yAt(v), stroke: 'var(--rule)', 'stroke-width': 1 }));
      svg.appendChild(S('text', { x: L - 8, y: yAt(v) + 4, 'text-anchor': 'end', fill: 'var(--text-3)', 'font-size': 10.6, class: 'mr-mono' }, String(v)));
    });
    svg.appendChild(S('line', { x1: L, y1: yAt(avg), x2: W - R, y2: yAt(avg), stroke: 'var(--rule-2)', 'stroke-width': 1, 'stroke-dasharray': '4 3' }));
    svg.appendChild(S('text', { x: W - R, y: yAt(avg) - 5, 'text-anchor': 'end', fill: 'var(--text-3)', 'font-size': 10, class: 'mr-mono' }, 'avg 546.9 req/s'));

    // Throughput polyline & points
    svg.appendChild(S('path', {
      d: pts.map(function (d, i) { return (i ? 'L' : 'M') + xAt(i).toFixed(1) + ',' + yAt(d[2]).toFixed(1); }).join(' '),
      fill: 'none', stroke: 'var(--link)', 'stroke-width': 2.2
    }));
    pts.forEach(function (d, i) {
      svg.appendChild(S('circle', { cx: xAt(i), cy: yAt(d[2]), r: (i === 0 || i === 13 || i === 19) ? 3.5 : 2.1, fill: 'var(--link)' }));
    });
    svg.appendChild(S('text', { x: xAt(0), y: yAt(pts[0][2]) - 8, 'text-anchor': 'start', fill: 'var(--link)', 'font-size': 10.2, 'font-weight': 700, class: 'mr-mono' }, '585.4 (50k)'));
    svg.appendChild(S('text', { x: xAt(13), y: yAt(pts[13][2]) + 15, 'text-anchor': 'middle', fill: 'var(--text-2)', 'font-size': 10, class: 'mr-mono' }, '490.5 dip (700k)'));
    svg.appendChild(S('text', { x: xAt(19), y: yAt(pts[19][2]) - 9, 'text-anchor': 'end', fill: 'var(--link)', 'font-size': 10.2, 'font-weight': 700, class: 'mr-mono' }, '562.6 (−3.89%)'));

    // Flat Metal GPU memory band
    svg.appendChild(S('rect', { x: L, y: memTop, width: pW, height: memH, fill: 'var(--paper-2)', stroke: 'var(--rule)', 'stroke-width': 1 }));
    svg.appendChild(S('line', { x1: L, y1: memTop + 21, x2: W - R, y2: memTop + 21, stroke: 'var(--text-2)', 'stroke-width': 1.8 }));
    svg.appendChild(S('text', { x: L - 8, y: memTop + 24, 'text-anchor': 'end', fill: 'var(--text-3)', 'font-size': 10, class: 'mr-mono' }, 'MB'));
    svg.appendChild(S('text', { x: L + 8, y: memTop + 13, fill: 'var(--text-2)', 'font-size': 9.8, class: 'mr-mono' }, 'Metal GPU alloc: 511.7 MB flat (0.0 MB leak)'));
    svg.appendChild(S('text', { x: W - R - 8, y: memTop + 13, 'text-anchor': 'end', fill: 'var(--text-3)', 'font-size': 9.6, class: 'mr-mono' }, 'RSS: 414.4 → 417.0 MB'));

    // Shared x-axis ticks
    [[0, '50k'], [4, '250k'], [9, '500k'], [13, '700k'], [19, '1M']].forEach(function (tk) {
      svg.appendChild(S('text', { x: xAt(tk[0]), y: memTop + memH + 17, 'text-anchor': tk[0] === 0 ? 'start' : (tk[0] === 19 ? 'end' : 'middle'), fill: 'var(--text-3)', 'font-size': 10.6, class: 'mr-mono' }, tk[1]));
    });

    var snap = S('g', {}), hit = S('rect', { x: L, y: T, width: pW, height: memTop + memH - T + 8, fill: 'transparent', style: 'cursor:crosshair' });
    bindSnap(svg, hit, pts.length, xAt, function (bi, e) {
      var d = pts[bi], drift = ((d[2] - first) / first) * 100;
      var driftLbl = bi === 0 ? '0.00% (start)' : (drift >= 0 ? '+' : '−') + Math.abs(drift).toFixed(2) + '%';
      snap.innerHTML = '';
      snap.appendChild(S('line', { x1: xAt(bi), y1: T, x2: xAt(bi), y2: memTop + memH, stroke: 'var(--rule-2)', 'stroke-width': 1 }));
      snap.appendChild(S('circle', { cx: xAt(bi), cy: yAt(d[2]), r: 4.5, fill: 'var(--bg)', stroke: 'var(--link)', 'stroke-width': 2 }));
      tip.show('Checkpoint ' + (bi + 1) + ' / 20 · ' + (bi === 19 ? '1M' : ((bi + 1) * 50) + 'k'), [
        ['Requests', fmtN(d[0])],
        ['Elapsed', (d[1] / 60).toFixed(1) + ' min (' + d[1].toFixed(1) + ' s)'],
        ['Window req/s', d[2].toFixed(1), true],
        ['Drift vs 50k', driftLbl],
        ['Batch p50 / p99', d[3].toFixed(2) + ' / ' + d[4].toFixed(2) + ' ms'],
        ['Metal GPU alloc', d[6].toFixed(1) + ' MB (0.0 leak)', true],
        ['Host RSS', d[5].toFixed(1) + ' MB']
      ], 'Overall soak: 31,250 batches · p50 57.73 ms · p95 72.59 ms · p99 80.36 ms · p99.9 89.79 ms.', e);
    }, function () { snap.innerHTML = ''; tip.hide(); });
    svg.appendChild(snap); svg.appendChild(hit);
    root.appendChild(svg);
    root.appendChild(h('p', { cls: 'mr-cap', text: '1,000,000 requests in 1,828.4 s (546.9 req/s avg) · dip to 490.5 req/s at 700k, full recovery to 564.6 req/s by 800k · p99.9 89.79 ms · 0.0 MB Metal GPU leak.' }));
  }

  function init() {
    var p = document.getElementById('mr-pipeline'); if (p) mountPipeline(p);
    var s1 = document.getElementById('mr-s1');     if (s1) mountS1(s1);
    var s2 = document.getElementById('mr-s2');     if (s2) mountS2(s2);
    var s3 = document.getElementById('mr-s3');     if (s3) mountS3(s3);
    var s4 = document.getElementById('mr-s4');     if (s4) mountS4(s4);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
