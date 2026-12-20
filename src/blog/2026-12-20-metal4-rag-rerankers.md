---
layout: simple-post.njk
title: "Metal 4 Kernels for RAG Rerankers"
description: "What happens when you stop optimizing for arbitrary ML graphs and specialize Metal 4 kernels to cross-encoder reranking across ModernBERT, XLM-RoBERTa, and Qwen3 on an Apple M5 Pro."
date: 2026-12-20
tags:
  - Inference
  - Metal
  - Apple Silicon
  - Search
  - RAG
emailSubject: Custom Metal 4 kernels for RAG rerankers
featured: false
permalink: /blog/metal4-rag-rerankers.html
banner: metal-rerankers
extraCss:
  - metal-rerankers.css
---

General-purpose ML runtimes have to run everything. PyTorch MPS, MPSGraph, and MLX are built to handle arbitrary batch shapes, dynamic padding masks, full vocabulary projections, and several generations of hardware. That is the right default for training and prototyping. It leaves noticeable performance on the table once you lock down a single production job on a single piece of silicon.

Reranking in a search or RAG pipeline is one of those tasks. From what I've seen in practice, a typical RAG pipeline uses fast vector or BM25 search to pull 8–20 candidate chunks per query, ranging from 40 to 512 tokens, and the reranker has to score all of them before the LLM can start generating. Everything a general-purpose inference stack runs along the way (padding tokens, unpooled hidden states in the final layer, 150k-row language model heads, and repeated prefill of the same query) is pure wasted compute at runtime.

## The idea and the hypothesis

So this weekend I started with a simple hypothesis: if we fix the task (search/RAG cross-encoder reranking), the model architecture, and the hardware (Apple M5 Pro with Metal 4 `mpp::tensor_ops`), we get room to strip generality out of both the shaders and the redundant math, giving us a real speedup over out-of-the-box inference stacks without changing the rankings.

The other thing I wanted to understand was where specialization *loses*. Hand-written kernels won't automatically beat Apple's MPSGraph on large compute-bound matmuls at batch size 1. Splitting a forward pass to cache a shared query prefix adds dispatch overhead that can lose when you only score one passage. And INT8 stops paying for itself once batch size grows past the bandwidth-bound regime. If we jot down a few of these crossovers that I've seen in real-world RAG systems, it would be a much cooler experiment than just demonstrating that I can write a fast kernel with the help of a coding agent.

## Four scenarios

To holistically evaluate this hypothesis, I thought of the 4 scenarios on my Mac (M5 Pro):

1. **Single-request latency and ranking parity (`B = 1`).** We score one `(query, passage)` pair at a time across sequence lengths from `32` to `512` tokens. This lets us separate pure kernel speedups from Python dispatch overhead, verify that rankings match PyTorch FP32 on [NDCG@10 and MRR@10](https://www.pinecone.io/learn/offline-evaluation/), and check per-query prefix caching alongside a two-stage fast-to-heavy cascade.
2. **Variable-length batch scaling (`B = 1 → 64`).** Instead of fixed lengths, we feed realistic mixed-length batches and compare unpadded ragged execution against padded baselines. The goal here is to see where INT8 stops beating FP16 as batch size grows, and where caching a shared query prefix crosses over from slower to faster as we score more passages per query.
3. **50,000-request burst (`B = 32`).** Here we push a 50,000-pair backlog through the system and measure total drain time and throughput across FIFO batching, offline length-sorted batching, cold ragged execution, shared query-prefix caching, a two-stage cascade, and an exact LRU cache.
4. **1,000,000-request sustained soak.** Finally, we run the fast reranker continuously at `B = 32` for one million requests (~30 minutes) to see how the engine behaves under prolonged load, watching for thermal throttling, fan-curve dips, GPU or host memory leaks, and `p99.9` tail latency.

## The setup

Everything ran on my M5 Pro (`20`-core GPU, Metal 4 Neural Accelerators via `MetalPerformancePrimitives`, `48 GB` unified memory).

To avoid overfitting the experiment to a single transformer flavor, I picked three open-weights rerankers from three different architectures:

- **[`Alibaba-NLP/gte-reranker-modernbert-base`](https://huggingface.co/Alibaba-NLP/gte-reranker-modernbert-base) (149M):** Our fast reranker (and Stage 1 in the cascade). It is a 22-layer ModernBERT encoder with RoPE, GeGLU, alternating full and sliding-window attention (`win_half = 64`), and mean pooling. Exported bundles weigh 299.2 MB in FP16 and 189.2 MB in INT8.
- **[`BAAI/bge-reranker-v2-m3`](https://huggingface.co/BAAI/bge-reranker-v2-m3) (568M):** The classic dense multilingual workhorse, a 24-layer XLM-RoBERTa-large (`H = 1024, I = 4096, nh = 16, hd = 64`) with learned positions and `[CLS]` pooling (`1,119.8 MB` FP16 / `818.2 MB` INT8). I specifically wanted this model in the mix because its standard square BERT matmuls are right in Apple MPSGraph's sweet spot.
- **[`Qwen/Qwen3-Reranker-0.6B`](https://huggingface.co/Qwen/Qwen3-Reranker-0.6B) (596M):** A 28-layer causal LLM reranker (`H = 1024, I = 3072, nh = 16, nkv = 8` 2:1 GQA, `hd = 128`, [QK-RMSNorm](https://magazine.sebastianraschka.com/i/168650848/22-qk-norm), [SwiGLU](https://www.byhand.ai/p/swiglu-the-activation-function-behind)) that judges relevance from the `"yes"` vs `"no"` logits at the final token (`1,191.6 MB` FP16 / `751.9 MB` INT8). Because every candidate passage for a query repeats the same system prompt and `<Query>` header, this is where shared query-prefix KV caching and `lm_head` pruning get tested.

All of the kernels, C++ engines, and benchmark scripts live in [spec-infer](https://github.com/divyanshugit/spec-infer) 

For data, I split evaluation into ranking quality and scale traffic:

- **Ranking quality (Scenario 1):** MS MARCO v1.1 validation (`200` queries, `1,686` pairs, `221` positives, `8.43` passages/query) plus three official BEIR test splits retrieved via BM25 top-20: SciFact (`300` queries / `6,000` pairs across `5,183` docs), NFCorpus (`323` queries / `6,460` pairs across `3,633` docs), and FiQA (`648` queries / `12,960` pairs across `57,638` docs), totaling **1,471 queries and 27,106 judged pairs**.
- **Scale corpus (Scenarios 2–4):** 75,000 `(query, passage)` pairs built from 60,000 MS MARCO train pairs plus 15,000 longer BEIR passages across 8,235 unique queries. That produces realistic skewed lengths: `129.5` mean tokens on GTE (`p50 = 111, p95 = 335, max = 512`), `146.1` on BGE (`p50 = 125, p95 = 397`), and `203.3` on Qwen3 (`72.8`-token shared query prefix + `129.9`-token passage suffix, `p95 = 423`).

For baselines, I compared against PyTorch MPS (FP32 and FP16), compiled Apple MLX (FP16), PyTorch CPU FP32 (at `S = 128`), and the same custom Metal 4 shaders called from Python (`py_metal`) vs pure Objective-C++ (`cpp_metal`). To keep the Qwen3 baselines fair, both PyTorch MPS and MLX only project the final token through `lm_head` (`logits_to_keep=1`) rather than computing vocabulary logits for every input token.

## The implementation

When you strip a reranker down to what actually affects the final score, the implementation comes down to three ideas: pack mixed-length batches flat with zero padding, delete every calculation in the last layer and output head that nobody reads, and encode all 22–28 layers into a single Metal command buffer.

<figure class="mr-fig">
  <div id="mr-pipeline"></div>
  <figcaption>How <code>spec-infer</code> maps variable-length RAG batches onto Metal 4 across all three architectures: flat ragged packing, shared query-prefix KV for Qwen3, lossless final-layer pruning, and single-command-buffer dispatch.</figcaption>
</figure>

Walking through the diagram from left to right: instead of padding `B` passages up to the longest one in the batch, we lay all `B` sequences end-to-end in one flat `[T, H]` buffer and pass a small offset array `cu_seqlens[B + 1]` so every kernel knows where each sequence starts and ends. For Qwen3, when we score multiple passages for the same query, we split the pass in two: computing the shared query prefix once across `P` tokens into `pref_K` and `pref_V`, then running only the `B` document suffixes against that cached KV. At the final layer, both XLM-R (which only reads `[CLS]`) and Qwen3 (which only reads the last token) drop from `T` tokens down to `B` rows, and Qwen3 swaps its `151,669`-row vocabulary head for just two rows (`"no"` and `"yes"`).

### 1. Ragged FlashAttention and Qwen3's two-phase prefix loop

In [`shaders/qwen3_ops.metal`](https://github.com/divyanshugit/spec-infer/blob/main/shaders/qwen3_ops.metal), a single FlashAttention kernel (`mpp_qwen3_gqa_causal_fa_32x32_d128`) covers `B = 1`, ragged `B > 1`, and shared query-prefix KV (`P > 0`). Each threadgroup looks up its exact sequence bounds from `cu_seqlens` and `tile_seq`, so pad tokens simply don't exist. When `P > 0`, Phase A attends over the cached query-prefix KV without a causal mask (every prefix token is strictly earlier than every document token), and Phase B runs causal self-attention over just the suffix up to `k_limit = min(S, q0 + 32)`.

```cpp
// shaders/qwen3_ops.metal: 2:1 GQA causal FlashAttention (BQ=32, BK=32, D=128)
// Phase A: Attend over shared query-prefix KV (all keys < suffix queries)
if (P > 0) {
    device half* pK_h = pref_K + uint64_t(kv_h) * P_stride * D;
    device half* pV_h = pref_V + uint64_t(kv_h) * P_stride * D;
    auto tpK = tensor<device half, dextents<int32_t, 2>, tensor_inline>(pK_h, dextents<int32_t, 2>(D, P));
    auto tpV = tensor<device half, dextents<int32_t, 2>, tensor_inline>(pV_h, dextents<int32_t, 2>(D, P));

    for (int k0 = 0; k0 < P; k0 += 32) {
        auto mK = tpK.slice(0, k0);
        auto sT = qk_op.get_destination_cooperative_tensor<decltype(mQ), decltype(mK), float>();
        qk_op.run(mQ, mK, sT);
        sT.store(tS);
        threadgroup_barrier(mem_flags::mem_threadgroup);
        // online softmax over (gq < S) && (gk < P), rescale O_buf
        ...
        auto mpV = tpV.slice(0, k0);
        pv_op.run(tP, mpV, tO);
        threadgroup_barrier(mem_flags::mem_threadgroup);
    }
}

// Phase B: Causal self-attention over suffix tokens (skip upper triangle k0 >= q0 + 32!)
int k_limit = min(S, q0 + 32);
for (int k0 = 0; k0 < k_limit; k0 += 32) {
    auto mK = tK.slice(0, k0);
    auto sT = qk_op.get_destination_cooperative_tensor<decltype(mQ), decltype(mK), float>();
    qk_op.run(mQ, mK, sT);
    sT.store(tS);
    threadgroup_barrier(mem_flags::mem_threadgroup);
    // online softmax over (gq < S) && (gk <= gq), rescale O_buf
    ...
    auto mV = tV.slice(0, k0);
    pv_op.run(tP, mV, tO);
    threadgroup_barrier(mem_flags::mem_threadgroup);
}
```

The encoder models in [`shaders/varlen_ops.metal`](https://github.com/divyanshugit/spec-infer/blob/main/shaders/varlen_ops.metal) use the same ragged packing: ModernBERT's `mpp_modernbert_fa_varlen_32x64` restricts sliding-window layers to `|gq - gk| <= win_half` and skips out-of-window blocks entirely, while `xlmr_cls_attn_varlen_d64_fp16` handles final-layer `[CLS]`-only attention with one simdgroup per `(sequence, head)` and zero barriers.

### 2. Lossless final-layer pruning and the 2-row `lm_head`

In a cross-encoder reranker, nobody reads the other 98% of token states coming out of the last layer. In [`cpp_metal/qwen3_engine.mm`](https://github.com/divyanshugit/spec-infer/blob/main/cpp_metal/qwen3_engine.mm), Layer 27 still computes `K` and `V` for all `T` tokens so the final token can attend to the whole sequence, but gathers only the `B` final tokens for `Q_last` and runs `Wo`, RMSNorm, and the entire SwiGLU MLP on just `B` rows instead of `T`. At export time, [`scripts/export_rerankers.py`](https://github.com/divyanshugit/spec-infer/blob/main/scripts/export_rerankers.py) also slices `lm_head` from `[151669, 1024]` (`310.6 MB` in FP16) down to the two rows we actually score: `"no"` and `"yes"` (`4 KB`). Because the math for those two logits is identical, this pruning is completely lossless.

{% raw %}
```cpp
// scripts/export_rerankers.py (conceptual weight slice): 151,669 -> 2 rows (310.6 MB -> 4 KB)
// lm_2 = np.stack([lm_w[no_id], lm_w[yes_id]], axis=0)

// cpp_metal/qwen3_engine.mm: Layer 27 last-token-only + 2-row lm_head
ctx_.dispatch_threads(
    pso_gather_last_, {buf_x_, buf_cu_seq_, buf_last_},
    {{&B, 4}, {&H, 4}}, H, B, 1, std::min(H, 64u), 1, 1
);
// K, V still computed for all T tokens; Q_last, Wo, RMSNorm, SwiGLU, W_down run on B rows only
dispatch_linear(buf_last_norm_, lw.wq, buf_qkv_, B, Q_dim, H, 0, dummy_zero_, dummy_zero_);
ctx_.dispatch_threadgroups(
    pso_last_attn_,
    {buf_q_, buf_k_, buf_v_, buf_pref_k_[i], buf_pref_v_[i], buf_cu_seq_, buf_attn_},
    {{&Bi, 4}, {&Ti, 4}, {&Pi, 4}, {&Pi, 4}, {&nhi, 4}, {&nkvi, 4}, {&scale, 4}},
    B, nh, 1, 32, 1, 1
);
dispatch_linear(buf_attn_, lw.wo, buf_last_, B, H, Q_dim, 2, dummy_zero_, buf_last_);
dispatch_fused_swiglu(buf_last_norm_, lw.w_gu, buf_act_, B, I, H);
dispatch_linear(buf_act_, lw.w_down, buf_last_, B, H, I, 2, dummy_zero_, buf_last_);

// Final RMSNorm -> 2-row pruned lm_head ([no, yes])
ctx_.dispatch_threadgroups(
    pso_rmsnorm_, {buf_last_, final_norm_, buf_last_norm_},
    {{&B, 4}, {&H, 4}, {&eps, 4}}, B, 1, 1, 32, 1, 1
);
dispatch_linear(buf_last_norm_, lm_head_2_, buf_logits_, B, 2, H, 0, dummy_zero_, dummy_zero_);
```
{% endraw %}

We do the exact same thing for `bge-reranker-v2-m3` in [`cpp_metal/xlmr_engine.mm`](https://github.com/divyanshugit/spec-infer/blob/main/cpp_metal/xlmr_engine.mm), running Layer 23's query, output projection, and `1024 → 4096 → 1024` FFN only on the `B` `[CLS]` tokens.

### 3. One Metal command buffer per forward pass

When you call custom kernels from Python (`torch.mps.compile_shader`), each layer hops back through the interpreter and PyTorch's MPS dispatcher, which shows up in tail latency even when the GPU kernels themselves are fast. In [`cpp_metal/metal_ctx.mm`](https://github.com/divyanshugit/spec-infer/blob/main/cpp_metal/metal_ctx.mm), `MetalContext` avoids that completely: it opens a single `MTLCommandBuffer` and `MTLComputeCommandEncoder` at the start of a forward pass, encodes every kernel across all 22–28 layers over pre-allocated unified-memory buffers (`MTLResourceStorageModeShared`), and commits once.

```cpp
// cpp_metal/metal_ctx.mm: One command buffer & compute encoder per forward pass
void MetalContext::begin_pass() {
    impl_->active_cmd = [impl_->queue commandBuffer];
    impl_->active_enc = [impl_->active_cmd computeCommandEncoder];
}

void MetalContext::end_pass_and_wait() {
    end_compute_encoder_if_active();
    if (impl_->active_cmd) {
        [impl_->active_cmd commit];
        [impl_->active_cmd waitUntilCompleted];
        if (impl_->active_cmd.status == MTLCommandBufferStatusError) {
            NSString* desc = [impl_->active_cmd.error localizedDescription];
            impl_->active_cmd = nil;
            throw std::runtime_error(std::string("Metal command buffer error: ") + [desc UTF8String]);
        }
        impl_->active_cmd = nil;
    }
}
```

## The four results

### Scenario 1: Single-request latency and ranking parity

<figure class="mr-fig">
  <div id="mr-s1"></div>
  <figcaption>Fixed-length <code>B = 1</code> latency (<code>p50</code> ms) from <code>S = 32</code> to <code>512</code> across all three rerankers, comparing PyTorch MPS (FP32/FP16), compiled MLX FP16, and custom Metal 4 (FP16 and INT8).</figcaption>
</figure>

Hover any point above to inspect the raw numbers, or switch to the latency view directly. At `B = 1`, four clear patterns show up:

- **FP16 wins on GTE and Qwen3, and loses slightly on BGE-M3.** Custom Metal 4 FP16 beats PyTorch MPS FP16 across every length on GTE (`1.24×` to `1.51×`) and Qwen3 (`1.38×` to `1.43×`). On BGE-M3, though, it runs **2% to 10% slower** (`6.0 ms` vs `5.4 ms` at `S = 128`). With zero padding at `B = 1`, XLM-R's large square `1024 × 4096` matmuls sit right in Apple MPSGraph's tuned sweet spot.
- **INT8 only pays off on short sequences.** At `S = 32`, reading weights from memory is the bottleneck, so INT8 leads on all three models (`1.62×` on GTE, `1.49×` on BGE-M3, and `2.14×` on Qwen3 at `4.4 ms`). Once sequences hit `S = 128–256`, compute takes over and FP16 pulls back ahead.
- **C++ cleans up tail latency over Python.** Running the same Metal 4 shaders from Python (`py_metal`) vs pure C++ (`cpp_metal`) gives nearly identical `p50` latency, while C++ trims the Python dispatch tail (`p99` at `S = 64` drops from `3.99 ms` to `2.74 ms`).
- **Zero ranking loss, plus one cascade catch.** Across MS MARCO v1.1 and the three BEIR test splits, Metal 4 FP16 matches PyTorch FP32 within `0.0001` NDCG@10 (including exact `0.7228` on BEIR SciFact for BGE-M3 at `5.2×` faster, and `0.7384` vs `0.7383` on GTE at `7.5×` faster). One useful finding on cascades: on MS MARCO, GTE already outscores Qwen3 standalone (`0.7166` vs `0.6687`), so escalating pairs to Qwen3 actually lowers NDCG@10 (`0.6982`). On BEIR SciFact, where both models are close (`0.7384` vs `0.7368`), escalating the top 5 of 20 passages beats *both* individual models at **`0.7432` NDCG@10** while running `1.95×` faster than full Qwen3 prefix.

<details class="mr-details">
<summary>Scenario 1 table: <code>B = 1</code> latency sweep (<code>p50</code> ms) and MS MARCO v1.1 parity (200 queries, 1,686 pairs)</summary>

| Model | Engine | `S=32` | `S=64` | `S=128` | `S=256` | `S=512` | NDCG@10 | MRR@10 | Max Diff |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `gte_modernbert` | `torch_mps_fp32` | 4.234 | 5.532 | 8.218 | 14.007 | 28.208 | 0.7166 | 0.6268 | 0.0000 |
| `gte_modernbert` | `torch_mps_fp16` | 3.054 | 3.442 | 4.306 | 6.506 | 11.773 | 0.7174 | 0.6278 | 0.0064 |
| `gte_modernbert` | `mlx_fp16` | 4.132 | 4.397 | 6.141 | 6.879 | 10.073 | 0.7137 | 0.6227 | 2.1488 |
| `gte_modernbert` | `py_metal_fp16` | 2.468 | 2.700 | 3.168 | 4.227 | 7.806 | 0.7163 | 0.6264 | 0.0090 |
| `gte_modernbert` | `py_metal_int8` | 1.844 | 2.297 | 3.097 | 4.384 | 8.154 | 0.7137 | 0.6228 | 0.1023 |
| `gte_modernbert` | `cpp_metal_fp16` | 2.457 | 2.671 | 3.150 | 4.187 | 7.779 | 0.7166 | 0.6268 | 0.0073 |
| `gte_modernbert` | `cpp_metal_int8` | 1.891 | 2.335 | 3.110 | 4.330 | 8.085 | 0.7137 | 0.6228 | 0.0988 |
| `bge_m3` | `torch_mps_fp32` | 8.354 | 11.679 | 17.016 | 32.580 | 64.243 | 0.7377 | 0.6544 | 0.0000 |
| `bge_m3` | `torch_mps_fp16` | 4.643 | 4.908 | 5.396 | 8.425 | 16.978 | 0.7358 | 0.6519 | 0.0175 |
| `bge_m3` | `mlx_fp16` | 9.467 | 9.943 | 12.590 | 15.302 | 23.756 | 0.7377 | 0.6544 | 0.0472 |
| `bge_m3` | `cpp_metal_fp16` | 4.731 | 5.189 | 6.011 | 8.913 | 17.531 | 0.7358 | 0.6519 | 0.0115 |
| `bge_m3` | `cpp_metal_int8` | 3.117 | 3.926 | 5.495 | 8.750 | 18.341 | 0.7380 | 0.6545 | 0.3861 |
| `qwen3_reranker` | `torch_mps_fp32` | 15.730 | 19.853 | 29.399 | 54.472 | 105.204 | 0.6687 | 0.5609 | 0.0000 |
| `qwen3_reranker` | `torch_mps_fp16` | 9.425 | 10.586 | 12.588 | 18.767 | 35.861 | 0.6685 | 0.5607 | 0.0419 |
| `qwen3_reranker` | `mlx_fp16` | 15.082 | 16.027 | 20.026 | 22.981 | 36.751 | 0.6676 | 0.5596 | 0.0380 |
| `qwen3_reranker` | `cpp_metal_fp16` | 6.815 | 7.540 | 8.966 | 13.010 | 25.132 | 0.6686 | 0.5607 | 0.0335 |
| `qwen3_reranker` | `cpp_metal_int8` | 4.404 | 5.524 | 9.012 | 14.037 | 28.161 | 0.6701 | 0.5622 | 0.7353 |

*PyTorch CPU FP32 reference at `S = 128`: `34.811 ms` (`gte_modernbert`), `76.034 ms` (`bge_m3`), `125.326 ms` (`qwen3_reranker`). Standalone Metal GPU allocations: `gte_modernbert` `476.6 MB` FP16 / `371.7 MB` INT8; `bge_m3` `1,391.0 MB` / `1,103.4 MB`; `qwen3_reranker` `1,679.9 MB` / `1,260.5 MB`.*

</details>

<details class="mr-details">
<summary>Scenario 1 table: Qwen3 per-query prefix KV and 2-stage cascade on MS MARCO v1.1 (200 queries)</summary>

| Qwen3 Prefix Mode | Full `p50` (ms) | Prefix `p50` (ms) | Speedup | NDCG@10 | MRR@10 | Max Diff vs FP32 |
|---|---:|---:|---:|---:|---:|---:|
| Qwen3 FP16 prefix | 74.940 | 55.752 | 1.33× | 0.6706 | 0.5636 | 0.0320 |
| Qwen3 INT8 prefix | 88.936 | 66.274 | 1.329× | 0.6694 | 0.5614 | 0.7353 |

| 2-Stage Cascade (`gte → qwen3`) | Query `p50` (ms) | Escalated % | NDCG@10 | MRR@10 |
|---|---:|---:|---:|---:|
| Top-2 escalated to Qwen3 prefix | 41.921 | 23.7% | 0.6982 | 0.6018 |
| Top-3 escalated to Qwen3 prefix | 48.329 | 35.6% | 0.6944 | 0.5968 |
| Top-4 escalated to Qwen3 prefix | 55.573 | 47.4% | 0.6825 | 0.5793 |

</details>

<details class="mr-details">
<summary>Official BEIR test splits table (BM25 top-20: SciFact 300q, NFCorpus 323q, FiQA 648q)</summary>

| Model / Engine | SciFact NDCG@10 | SciFact ms/q | NFCorpus NDCG@10 | NFCorpus ms/q | FiQA NDCG@10 | FiQA ms/q | BEIR Avg NDCG@10 |
|---|---:|---:|---:|---:|---:|---:|---:|
| `bm25` *(stage 1)* | 0.6588 | n/a | 0.3065 | n/a | 0.2309 | n/a | 0.3987 |
| `gte_modernbert_fp16` | 0.7384 | 85.78 | 0.3357 | 88.35 | 0.3330 | 88.21 | 0.4690 |
| `gte_modernbert_int8` | 0.7397 | 97.96 | 0.3364 | 94.60 | 0.3324 | 93.60 | 0.4695 |
| `bge_m3_fp16` | 0.7228 | 272.70 | 0.3258 | 266.33 | 0.3220 | 235.96 | 0.4569 |
| `bge_m3_int8` | 0.7232 | 322.78 | 0.3263 | 305.37 | 0.3218 | 270.81 | 0.4571 |
| `qwen3_prefix_fp16` | 0.7368 | 353.95 | 0.3452 | 361.76 | 0.3162 | 320.80 | 0.4661 |
| `qwen3_prefix_int8` | 0.7375 | 401.87 | 0.3441 | 417.22 | 0.3140 | 389.78 | 0.4652 |
| `cascade_gte_to_qwen3_top5` (25% esc) | 0.7432 | 181.40 | 0.3351 | 188.35 | 0.3233 | 169.16 | 0.4672 |

*`bm25` is the first-stage lexical retrieval baseline (no neural reranker pass). PyTorch MPS FP32 parity check on BEIR SciFact (300 queries / 6,000 pairs): `gte_modernbert` scored `0.7383` at `640.76 ms/q` (vs `0.7384` at `85.78 ms/q` Metal 4 FP16, `7.47×` faster) and `bge_m3` scored `0.7228` at `1,418.41 ms/q` (exact match vs `0.7228` at `272.70 ms/q` Metal 4 FP16, `5.20×` faster).*

</details>

### Scenario 2: Variable-length batching, INT8 crossover, and query-prefix KV

<figure class="mr-fig">
  <div id="mr-s2"></div>
  <figcaption>Throughput (req/s) across batch sizes <code>B = 1 → 64</code> on the 75,000-pair variable-length corpus (zero-padding ragged Metal 4 vs padded PyTorch MPS FP16 and MLX FP16), plus Qwen3 shared query-prefix KV crossover from <code>B = 1 → 32</code>.</figcaption>
</figure>

As soon as mixed-length passages share a batch, padding waste takes over the whole chart:

- **Padding drags stock runtimes backwards.** By `B = 64`, PyTorch MPS spends `60%` to `73%` of its compute on pad tokens, so its throughput actually drops as batch size increases. Ragged Metal 4 keeps pad waste at `0%`, reaching **`6.79×`** on GTE (`417.4` vs `61.5 req/s`) and **`4.33×`** on Qwen3 (`88.0` vs `20.3 req/s`).
- **BGE-M3 flips from a loss to a `4.72×` win.** On this variable-length stream, BGE-M3 starts behind PyTorch MPS at `B = 1` (`0.79×`), overtakes it at `B = 4`, and hits `181.9` vs `38.5 req/s` (`4.72×`) by `B = 64`.
- **INT8 falls behind FP16 on compute-bound batches.** At `B = 64`, in-register dequantization costs `cpp_metal_int8` `17.4%` vs FP16 on BGE-M3 and `12.7%` on Qwen3.
- **Qwen3 prefix KV crosses over at `B = 4`.** At `B = 1`, splitting one passage into two passes reads model weights twice and loses (`0.69×` vs single-pass ragged). From `B = 4` onward (`1.09×`), amortizing the shared query prefix pays off, climbing to **`1.36×` over ragged** and **`4.63×` over PyTorch MPS FP16** (`101.9` vs `22.0 req/s`) at `B = 32`.

<details class="mr-details">
<summary>Scenario 2 table: Batch scaling (<code>B = 1 → 64</code>) on 75,000-pair corpus (mean req/s &amp; pad waste)</summary>

| Model | `B` | MPS FP16 req/s (pad %) | MLX FP16 req/s | `cpp_metal_fp16` req/s | `cpp_metal_int8` req/s | FP16 vs MPS |
|---|---:|---:|---:|---:|---:|---:|
| `gte_modernbert` | 1 | 173.7 (0.0%) | 102.6 | 253.1 | 209.4 | 1.46× |
| `gte_modernbert` | 4 | 162.4 (34.4%) | 176.4 | 416.5 | 357.7 | 2.56× |
| `gte_modernbert` | 8 | 139.3 (46.4%) | 174.1 | 495.6 | 455.0 | 3.56× |
| `gte_modernbert` | 16 | 102.1 (57.8%) | 51.9 | 493.3 | 452.3 | 4.83× |
| `gte_modernbert` | 32 | 80.2 (65.7%) | 107.2 | 447.1 | 400.5 | 5.57× |
| `gte_modernbert` | 64 | 61.5 (72.8%) | 94.2 | 417.4 | 420.5 | 6.79× |
| `bge_m3` | 1 | 150.2 (0.0%) | 50.7 | 119.2 | 116.4 | 0.79× |
| `bge_m3` | 4 | 102.9 (36.5%) | 75.8 | 173.3 | 161.7 | 1.68× |
| `bge_m3` | 8 | 55.3 (53.7%) | 55.2 | 160.2 | 153.2 | 2.90× |
| `bge_m3` | 16 | 45.2 (65.1%) | 48.9 | 173.0 | 157.1 | 3.83× |
| `bge_m3` | 32 | 42.2 (68.4%) | 42.4 | 188.0 | 167.3 | 4.45× |
| `bge_m3` | 64 | 38.5 (70.8%) | 44.9 | 181.9 | 150.3 | 4.72× |
| `qwen3_reranker` | 1 | 50.6 (0.0%) | 35.3 | 81.3 | 69.7 | 1.61× |
| `qwen3_reranker` | 4 | 46.8 (22.6%) | 52.0 | 97.9 | 86.2 | 2.09× |
| `qwen3_reranker` | 8 | 39.6 (29.4%) | 54.2 | 90.0 | 90.9 | 2.27× |
| `qwen3_reranker` | 16 | 31.2 (41.5%) | 23.8 | 100.1 | 91.0 | 3.21× |
| `qwen3_reranker` | 32 | 23.0 (54.7%) | 33.4 | 92.4 | 81.7 | 4.02× |
| `qwen3_reranker` | 64 | 20.3 (59.6%) | 31.5 | 88.0 | 76.8 | 4.33× |

</details>

<details class="mr-details">
<summary>Scenario 2 table: Qwen3 shared query-prefix KV scaling (<code>B = 1 → 32</code>)</summary>

| `B` | MPS FP16 req/s (pad %) | Ragged FP16 req/s | Prefix FP16 req/s | Prefix vs Ragged (FP16) | Ragged INT8 req/s | Prefix INT8 req/s | Prefix vs Ragged (INT8) |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 49.0 (0.0%) | 61.4 | 42.6 | 0.694× | 67.3 | 49.4 | 0.734× |
| 4 | 32.9 (31.6%) | 71.1 | 77.3 | 1.087× | 70.1 | 78.1 | 1.114× |
| 8 | 27.9 (38.4%) | 73.4 | 89.3 | 1.217× | 66.7 | 82.6 | 1.238× |
| 16 | 23.2 (47.6%) | 74.4 | 98.0 | 1.317× | 71.1 | 94.6 | 1.331× |
| 32 | 22.0 (47.6%) | 75.2 | 101.9 | 1.355× | 69.0 | 95.3 | 1.381× |

</details>

### Scenario 3: 50,000-request burst, LRU cache, and 2-stage cascade

<figure class="mr-fig">
  <div id="mr-s3"></div>
  <figcaption>50,000-request simultaneous burst drain time (seconds, lower is better) and throughput (req/s) at <code>B = 32</code> across FIFO MPS, length-sorted MPS, cold ragged Metal 4, Qwen3 shared-prefix KV, the 2-stage cascade, and the exact Zipfian LRU cache.</figcaption>
</figure>

Draining a 50,000-request burst at `B = 32` separates data-layout gains from kernel gains and system caching:

- **Length sorting alone gives PyTorch MPS `3.45×`.** Sorting the queue offline drops GTE's PyTorch MPS drain time from `629.4 s` (`68.3%` pad waste) down to `182.3 s` (`0.1%` pad waste) without changing a single shader.
- **Cold ragged Metal 4 adds another `1.71×` with no sorting.** Ragged execution drains all 50,000 GTE requests in `106.5 s` (`469.3 req/s`, `5.91×` vs FIFO MPS) without waiting to reorder batches. Adding an 8,192-entry Zipfian LRU cache (`32.8%` hit rate) brings that down to **`69.2 s`** (`722.7 req/s`, **`9.10×`**).
- **The 0.6B models follow the same curve.** BGE-M3 drops from `1,174.3 s` on FIFO MPS to `259.6 s` (`4.52×`). Qwen3 drops from `1,941.1 s` on FIFO MPS to `464.9 s` ragged (`4.18×`), `373.4 s` with shared query-prefix KV (`5.20×`), and **`248.9 s`** (`7.80×`) with the `gte → qwen3` top-3 prefix cascade (`32.9%` escalated pairs).

<details class="mr-details">
<summary>Scenario 3 table: 50,000-request burst at <code>B = 32</code> (all 10 configurations)</summary>

| Configuration | Model | Measured | Drain 50k (s) | Throughput (req/s) | Pad Waste / Cache | Batch `p50` / `p99` (ms) |
|---|---|---:|---:|---:|---|---|
| `gte_torch_mps_fifo` | `gte_modernbert` | 10,000 | 629.39* | 79.4 | 68.3% pad | 415.772 / 514.186 |
| `gte_torch_mps_sorted` | `gte_modernbert` | 50,000 | 182.34 | 274.2 | 0.1% pad | 95.192 / 491.756 |
| `gte_cpp_metal_cold` | `gte_modernbert` | 50,000 | 106.54 | 469.3 | 0.0% pad | 67.104 / 93.340 |
| `gte_cpp_metal_lru` | `gte_modernbert` | 50,000 | 69.19 | 722.7 | 32.8% hit (33,579 evals) | 65.386 / 85.169 |
| `bge_torch_mps_fifo` | `bge_m3` | 6,400 | 1174.26* | 42.6 | 67.6% pad | 796.189 / 985.961 |
| `bge_cpp_metal_cold` | `bge_m3` | 16,000 | 259.62* | 192.6 | 0.0% pad | 164.334 / 221.638 |
| `qwen3_torch_mps_fifo` | `qwen3_reranker` | 4,800 | 1941.09* | 25.8 | 57.0% pad | 1294.326 / 1389.914 |
| `qwen3_cpp_metal_ragged` | `qwen3_reranker` | 12,800 | 464.93* | 107.5 | 0.0% pad | 296.072 / 355.610 |
| `qwen3_cpp_metal_prefix` | `qwen3_reranker` | 12,805 | 373.42* | 133.9 | 9.25 docs/query | 57.308 / 269.385 (query) |
| `cascade_gte_to_qwen3_prefix` | `gte + qwen3` top-3 | 50,006 | 248.87 | 200.9 | 32.9% esc (16,449 pairs) | 2-stage (end-to-end) |

*\*Projected linearly from measured request count. `cascade_gte_to_qwen3_prefix` interleaves `B = 32` GTE batches with per-query top-3 Qwen3 prefix passes, so throughput and total drain time are measured end-to-end rather than per fixed batch.*

</details>

### Scenario 4: 1,000,000-request sustained soak

<figure class="mr-fig">
  <div id="mr-s4"></div>
  <figcaption>Sustained window throughput (req/s) across 20 checkpoints of 50,000 requests during the 1,000,000-request M5 Pro soak (<code>gte-reranker-modernbert-base</code>, <code>cpp_metal_fp16</code> ragged <code>B = 32</code>).</figcaption>
</figure>

Running `gte-reranker-modernbert-base` continuously for 1,000,000 requests (30.5 minutes, 31,250 batches) surfaces real laptop thermal behavior:

- **A fan-curve dip around 700k, followed by full recovery.** Throughput opens at `585.4 req/s`, settles into `530–567 req/s`, and then drops sharply to **`490.5 req/s` at 700k requests** (`-16.2%`) as the chassis heat-soaks ahead of the fan ramp. Once the fans catch up, it climbs back to `564.6 req/s` by 800k and holds `562.6 req/s` through the finish (`-3.89%` net drift, `546.9 req/s` overall average).
- **Zero memory leak and tight tail latency.** Metal GPU allocation stayed flat at **`511.7 MB`** from batch 1 to batch 31,250 (`0.0 MB` leak), process RSS moved by just `2.6 MB` (`414.4` to `417.0 MB`), and batch latency held at `57.7 ms` `p50` and `89.8 ms` `p99.9`.

<details class="mr-details">
<summary>Scenario 4 table: 1,000,000-request soak summary and all 20 checkpoints</summary>

| Metric | Value |
|---|---|
| Model / Engine | `Alibaba-NLP/gte-reranker-modernbert-base` / `cpp_metal_fp16` (ragged `B=32`) |
| Total Requests / Batches | 1,000,000 / 31,250 |
| Elapsed Time | 1,828.42 s (30m 28.4s) |
| Overall / Peak / Last Throughput | 546.9 / 585.4 / 562.6 req/s |
| First-to-Last Thermal Drift | −3.89% (trough 490.5 req/s at 700k) |
| Batch `p50` / `p95` / `p99` / `p99.9` | 57.734 / 72.587 / 80.357 / 89.789 ms |
| Metal Alloc (Start → End / Leak) | 511.7 MB → 511.7 MB (0.0 MB) |
| Process RSS (Start → End) | 414.4 MB → 417.0 MB (+2.6 MB) |

| Requests | Elapsed (s) | Window req/s | Batch `p50` (ms) | Batch `p99` (ms) | RSS (MB) | Metal (MB) |
|---:|---:|---:|---:|---:|---:|---:|
| 50,016 | 85.45 | 585.4 | 53.979 | 75.503 | 414.6 | 511.7 |
| 100,032 | 174.81 | 559.8 | 56.108 | 81.843 | 416.2 | 511.7 |
| 150,048 | 265.44 | 552.0 | 57.166 | 76.393 | 416.1 | 511.7 |
| 200,064 | 357.02 | 546.2 | 57.422 | 80.261 | 416.2 | 511.7 |
| 250,080 | 451.41 | 529.9 | 59.367 | 86.194 | 416.2 | 511.7 |
| 300,096 | 544.85 | 535.4 | 59.237 | 79.150 | 416.3 | 511.7 |
| 350,112 | 638.27 | 535.5 | 59.204 | 80.733 | 416.3 | 511.7 |
| 400,128 | 730.87 | 540.2 | 58.537 | 80.098 | 416.3 | 511.7 |
| 450,144 | 822.59 | 545.4 | 58.153 | 76.204 | 416.4 | 511.7 |
| 500,160 | 912.51 | 556.3 | 56.861 | 76.846 | 416.4 | 511.7 |
| 550,176 | 1000.79 | 566.6 | 56.099 | 75.156 | 416.5 | 511.7 |
| 600,192 | 1089.40 | 564.5 | 56.393 | 73.618 | 416.5 | 511.7 |
| 650,208 | 1187.22 | 511.3 | 61.779 | 83.590 | 416.6 | 511.7 |
| 700,224 | 1289.21 | 490.5 | 64.808 | 87.066 | 416.6 | 511.7 |
| 750,240 | 1385.49 | 519.5 | 60.969 | 83.662 | 416.7 | 511.7 |
| 800,256 | 1474.09 | 564.6 | 56.217 | 74.617 | 416.8 | 511.7 |
| 850,272 | 1562.55 | 565.5 | 56.239 | 75.686 | 416.8 | 511.7 |
| 900,288 | 1651.48 | 562.5 | 56.468 | 74.945 | 416.9 | 511.7 |
| 950,304 | 1740.08 | 564.6 | 56.167 | 74.900 | 416.9 | 511.7 |
| 1,000,000 | 1828.42 | 562.6 | 56.512 | 76.075 | 417.0 | 511.7 |

</details>

## Conclusion

Coming back to the weekend hypothesis: fixing the task, the architecture, and the hardware definitely paid off, and mostly for simpler reasons than clever low-level shader tricks.

- **Most of the speedup came from deleting work the task never needed.** Dropping pad tokens with ragged batching (`4.3×` to `6.8×` at `B = 64`), skipping unused final-layer tokens, slicing Qwen3's `lm_head` from `310.6 MB` down to `4 KB`, caching the shared query prefix across passages (`4.6×` vs MPS at `B = 32`), and encoding the whole pass into one command buffer moved the needle far more than micro-tuning a single matmul.
- **The crossovers were just as instructive as the wins.** On dense `B = 1` matmuls with no padding waste (`bge_m3`), Apple's MPSGraph still beat our FP16 kernels by `2%` to `10%`. INT8 beat FP16 on short single requests, then gave back `13%` to `17%` on compute-bound batches. Qwen3's two-phase prefix cache lost at `B = 1` before winning cleanly from `B = 4` onward. And over a million requests on a real laptop, the fan curve showed up right in the throughput graph before settling back to `562.6 req/s` with `0.0 MB` of Metal memory leak.

Everything from this experiment lives in [`spec-infer`](https://github.com/divyanshugit/spec-infer). The next goal is to make it genuinely usable out of the box (prebuilt wheels so `uv` or `pip install` just works without compiling shaders locally) and hopefully soon will bring the same task-specific layouts to CUDA and ROCm backends.

<script defer src="{{ '/js/metal-rerankers.js' | cacheBust }}"></script>
