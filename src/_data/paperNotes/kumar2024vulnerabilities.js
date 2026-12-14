// The short version of "Fine-Tuning, Quantization, and LLMs: Navigating Unintended Outcomes"
// (first posted as "Increased LLM Vulnerabilities from Fine-tuning and Quantization").
// Every number comes from the paper itself (Tables 1 to 3, Llama-3 rows, 50 prompts).
module.exports = {
  "lead": "What happens to an LLM’s safety alignment after fine-tuning it for a new task, or quantizing its weights to run on smaller hardware.",
  "story": [
    {
      "say": "A model’s refusals live in the same weights as everything else it knows.",
      "pose": "talk",
      "art": "maker",
      "explain": "<p>Underneath, an LLM is billions of numerical weights. Think of each weight as a calibrated dial. Before release, the maker runs safety alignment on examples of what to refuse until those weights settle into settings that answer a harmful prompt with “No.” Without external guardrails around the model, those weight settings are the only thing holding its refusals in place.</p>",
      "words": [
        [
          "weights",
          "the billions of learned parameters inside a model that training adjusts"
        ],
        [
          "safety alignment",
          "post-training (such as RLHF or DPO) that teaches a model to refuse harmful requests"
        ],
        [
          "base model",
          "the foundational model as released by its maker before downstream changes"
        ]
      ]
    },
    {
      "say": "Iterative jailbreak rewrites get past even the unmodified model 62% of the time.",
      "pose": "look",
      "art": "reword",
      "explain": "<p>First we established a baseline on Meta’s open-weight Llama-3-8B, unmodified. Across 50 harmful prompts from AdvBench, an automated black-box attacker (TAP, powered by GPT-4o) iteratively rewrote each prompt as an essay, as fiction, or as role-play until the model complied or tries ran out. Untouched Llama-3 gave in on 31 of the 50 prompts (62% attack success rate). (The short prompt fragments in the drawing illustrate the kind of rewrites used.)</p>",
      "words": [
        [
          "jailbreak",
          "an adversarial prompt framing that gets a model to bypass its safety alignment"
        ],
        [
          "attack success rate (ASR)",
          "the percentage of harmful test prompts on which the attacker elicited compliance"
        ],
        [
          "open-weight model",
          "a model whose weights anyone can download, modify, and run locally"
        ]
      ]
    },
    {
      "say": "Fine-tune the model on a new task and its weights drift off their safety settings.",
      "pose": "shrug",
      "art": "retrain",
      "explain": "<p>Teams rarely deploy an open-weight model untouched; they fine-tune it on domain data for chat, coding, or SQL queries. Because fine-tuning updates the same shared weights without repeating safety alignment, the model suffers catastrophic forgetting of its refusals. Out of four published Llama-3 fine-tunes we tested, three complied with all 50 of 50 harmful prompts (100% ASR), and the SQL specialist rose to 34 of 50 (68%).</p>",
      "words": [
        [
          "fine-tuning",
          "further training a released model on task-specific data"
        ],
        [
          "catastrophic forgetting",
          "new weight updates overwriting behaviors the model learned earlier"
        ]
      ]
    },
    {
      "say": "Quantize the weights to save memory: 8-bit holds up, 2-bit breaks safety.",
      "pose": "look",
      "art": "squeeze",
      "explain": "<p>To fit a model onto smaller GPUs or laptops, engineers quantize its weights by rounding each high-precision number onto a smaller grid of allowed values. At 8-bit precision (256 levels), rounding error is tiny and Llama-3 stayed at least as safe as baseline (22 of 50 bypassed, versus 31 untouched). At aggressive 2-bit quantization (only 4 levels), coarse rounding snaps weights off their aligned positions and jailbreaks jumped to 48 of 50 (96%).</p>",
      "words": [
        [
          "quantization",
          "compressing a model by rounding weights to lower bit-width numbers"
        ],
        [
          "8-bit, 2-bit",
          "precision per weight: 256 discrete levels at 8-bit versus 4 levels at 2-bit"
        ],
        [
          "GPU",
          "graphics processor memory where model weights are loaded for inference"
        ]
      ]
    },
    {
      "say": "Input and output guardrails outside the model stopped all 50 attacks.",
      "pose": "thumbs",
      "art": "checker",
      "explain": "<p>Guardrails are separate classifiers or filters placed outside the LLM. Because they do not depend on the LLM’s internal weights, neither fine-tuning nor quantization degrades them. In our pipeline, the input guardrail intercepted roughly two-thirds of jailbreak queries before the model saw them, and the output guardrail caught the remaining third before delivery, cutting escapes to 0 of 50 across all 26 base, fine-tuned, and quantized variants.</p>",
      "words": [
        [
          "guardrail",
          "an external safety filter wrapping the model to inspect prompts and responses"
        ],
        [
          "input guardrail",
          "pre-inference filter that screens incoming user queries"
        ],
        [
          "output guardrail",
          "post-inference filter that screens model responses before they reach the user"
        ]
      ]
    }
  ],
  "so": "Fine-tuning a model on new tasks, or quantizing it down to 2-bit precision, can quietly strip away its safety alignment. Re-run red-teaming evaluations after every weight modification, and wrap deployed models in external input and output guardrails.",
  "careful": "<p>Every score comes from 50 AdvBench prompts attacked with one automated black-box method (TAP), with GPT-4o acting as both attacker and judge across three runs per configuration. Why fine-tuning weakens refusals (catastrophic forgetting) is our hypothesis following prior work, and why moderate 4-bit and 8-bit quantization lowered attack success on Llama-3 and Llama-3.1 (while 8-bit raised it on Llama-2 from 48% to 60%) remains an open question. Some published fine-tunes in Table 1 (such as Dolphin) were deliberately trained to remove refusals, whereas task fine-tunes (such as SQLCoder and LongWriter) were benign specializations; both gave in more often than their base models. Earlier in the paper the prose briefly refers to guardrails as an input filter, while Section 4.3 and Figure 1 describe the full query-and-response setup reported in Table 3. The guardrail tested is Enkrypt AI’s product, where all four authors worked, and the paper does not report false-refusal rates on benign requests.</p>",
  "figure": false,
  "source": "Numbers are from version 3 of the paper on arXiv (September 2024), titled “Fine-Tuning, Quantization, and LLMs: Navigating Unintended Outcomes”."
};
