// "Lost in Serialization: Invariance and Generalization of LLM Graph Reasoners".
// Numbers are from arXiv v3 (9 June 2026). The running example is one task,
// shortest_path, on 100 networks: Table 5 (G1-7B and Qwen-7B, usual order 79 and 41,
// shuffled 49.0 and 31.3), Table 6 (gpt-oss-120B, 95 and 97.7), Table 7 (the three
// code styles: 75, 76, 51; gpt-oss-120B 92), Table 3 (seconds per answer) and
// Section 5 (the new tasks). The network and both tapes are the paper's own example
// prompt (Appendix C).
module.exports = {
  "lead": "What happens to an LLM fine-tuned for graph reasoning when the exact same graph is serialized in a different edge order or syntax.",
  "story": [
    {
      "say": "An LLM cannot see a graph directly; the graph has to be serialized as text.",
      "pose": "talk",
      "art": "line",
      "explain": "<p>A graph is a network of nodes and edges, such as stations and tracks or users and connections. While a person reads the topology at a glance, a language model processes tokens sequentially from left to right, so the graph has to be serialized into a flat list of edges. This real benchmark prompt has 19 nodes and 33 edges and asks for the shortest path from node 12 to node 19.</p>",
      "words": [
        [
          "graph",
          "a network: things, and the links between them"
        ],
        [
          "node",
          "one of the things"
        ],
        [
          "edge",
          "one link between two nodes"
        ],
        [
          "serialization",
          "writing a structure out as a line of text"
        ]
      ]
    },
    {
      "say": "In the benchmark’s canonical order, each node’s edges sit contiguously.",
      "pose": "nod",
      "art": "tidy",
      "explain": "<p>Standard graph benchmarks serialize edge lists in a fixed canonical order starting from node 1, placing all four edges incident to node 4 right next to one another. G1-7B, a 7B-parameter model fine-tuned specifically on this benchmark and serialization, solved 79 of 100 shortest-path tasks in canonical order.</p>",
      "words": [
        [
          "canonical order",
          "the one standard order everybody uses"
        ],
        [
          "fine-tuning",
          "extra training that turns a general model into a specialist"
        ],
        [
          "parameters",
          "the numbers inside a model; more of them usually means a more capable model"
        ]
      ]
    },
    {
      "say": "Shuffle the edge list and the fine-tuned specialist drops from 79% to 49%.",
      "pose": "look",
      "art": "shuffled",
      "explain": "<p>Permuting the same 33 edges randomly leaves the underlying graph unchanged, so a true graph reasoner should be invariant. Instead, scattering node 4’s edges to positions 1, 9, 19, and 23 caused G1-7B to drop from 79 to 49.0 out of 100 (averaged across 10 shuffles). Our hypothesis is that fine-tuning taught a local positional shortcut when neighbors sit adjacent in context.</p>",
      "words": [
        [
          "invariance",
          "the answer staying the same when you change something that should not matter"
        ],
        [
          "invariance test",
          "changing exactly such a thing to see whether the answer holds"
        ]
      ]
    },
    {
      "say": "Serialize the graph as two parallel index arrays and accuracy falls to 51%.",
      "pose": "shrug",
      "art": "split",
      "explain": "<p>Keeping canonical order, we re-encoded the graph in three standard programming formats. Two edge-pair formats barely changed G1-7B’s accuracy (75 and 76 of 100), whereas PyTorch Geometric’s two-row edge_index format (all source nodes in row one, all target nodes in row two, 66 entries apart) dropped G1-7B to 51 of 100.</p>",
      "words": [
        [
          "format",
          "the style something is written in"
        ],
        [
          "token",
          "one small piece of text as the model reads it, about a word or a number"
        ]
      ]
    },
    {
      "say": "A 120B general model stayed invariant across serializations, at 26× the latency.",
      "pose": "nod",
      "art": "slow",
      "explain": "<p>OpenAI’s open-weight gpt-oss-120B (120B parameters, zero-shot without graph fine-tuning) scored 95 in canonical order, 97.7 shuffled, and 92 in the two-row array format, at a cost of ~32 seconds per answer versus 1.2 seconds for G1-7B on a single GPU.</p>",
      "words": [
        [
          "zero-shot",
          "doing a task with no special training or examples for it"
        ],
        [
          "latency",
          "how long you wait for an answer"
        ],
        [
          "GPU",
          "the kind of computer chip AI models run on"
        ]
      ]
    },
    {
      "say": "On out-of-distribution spectral graph tasks, fine-tuning barely generalized.",
      "pose": "shrug",
      "explain": "<p>Across 12 unseen spectral tasks measuring global graph structure, G1-7B beat its Qwen-7B base model on 7 of 12 tasks, and on half of them performed no better than predicting the mean value.</p>",
      "words": [
        [
          "out-of-dis\u00ADtribution (OOD)",
          "unlike what the model was trained on"
        ],
        [
          "generalization",
          "doing well on things the model never practised"
        ],
        [
          "spectral",
          "to do with numbers that describe a whole network’s shape"
        ]
      ]
    }
  ],
  "so": "High benchmark scores on one canonical graph serialization can reflect surface-format shortcuts rather than invariant graph reasoning. Always test fine-tuned specialists under edge permutations and alternative serializations.",
  "careful": "<p>We tested one fine-tuned specialist (G1-7B) and two general model families, so do not over-generalize to every graph-tuned LLM. All graphs come from synthetic benchmark suites rather than real-world network data, and our mechanistic explanations for the accuracy drops are hypotheses rather than direct interpretability probes. The untuned base model, Qwen-7B, also fell under shuffling (from 41 to 31), though from a lower baseline. Node relabelling gave a mixed signal: G1-7B had lower variance than Qwen-7B largely because it answered more problems correctly, yet still suffered larger mean drops from shortcut reliance on training node IDs. The 7-of-12 OOD count reflects one error metric and shifts slightly under alternative metrics. The 32-second latency was measured on a single GPU; across two GPUs, gpt-oss-120B averaged about 7 seconds.</p>",
  "figure": false,
  "source": "Numbers are from version 3 of the paper on arXiv (June 2026). The scores quoted are for one of the 49 kinds of puzzle, shortest path."
};
