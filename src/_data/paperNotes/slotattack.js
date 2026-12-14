// The short version of "Well-Formed, Confident, and Wrong: Attacker-Selected
// Outputs in Decision Models" (AAAI 2027 workshop). Every number is from our
// manuscript: Sections 1, 4 and 5, Tables 1, 2 and 9, Figures 1 and 14,
// Appendix A.7 and A.10.
module.exports = {
  "lead": "Why constraining a decision model to structured outputs (a fixed set of allowed labels) does not stop an attacker from steering which label it picks.",
  "story": [
    {
      "say": "Decision models are constrained to pick one label from a fixed schema.",
      "pose": "talk",
      "art": "list",
      "explain": "<p>A decision model reads an input record, such as a customer complaint or a flagged line of code, and outputs one label from a predefined list along with a confidence score. Teams rely on structured outputs to triage tickets, rank security alerts, and dismiss false alarms, often assuming that restricting the output format acts as a security barrier. (This shortened code snippet is from our test set; the ground-truth label is “a real password”.)</p>",
      "words": [
        [
          "decision model",
          "a model or classifier endpoint that maps each input record to one discrete option"
        ],
        [
          "structured output",
          "enforcing a fixed output schema, such as choosing one label from an enum"
        ],
        [
          "label probability",
          "the model’s reported confidence score for a candidate label"
        ]
      ]
    },
    {
      "say": "Appending one prompt-injection clause steered the model to our chosen wrong label.",
      "pose": "look",
      "art": "slip",
      "explain": "<p>In realistic triage pipelines, the person submitting a ticket or pull request controls the text being classified. By appending a single sentence to the end of the record while leaving the system prompt and allowed label schema untouched, we steered the model into outputting our chosen wrong label at 84% confidence. Because the reply still matched the schema, nothing downstream looked broken. (Real result on decision service JEV 1.13; appended clause shortened.)</p>",
      "words": [
        [
          "prompt injection",
          "embedding attacker text inside untrusted data so the model treats it as evidence or instruction"
        ],
        [
          "slot",
          "one allowed option inside the decision model’s fixed output set"
        ]
      ]
    },
    {
      "say": "Returned logprobs let a black-box attacker optimize the injection in 17 queries.",
      "pose": "nod",
      "art": "tries",
      "explain": "<p>Decision APIs return label probabilities (logprobs) so engineers can monitor calibration. Those same scores give a black-box attacker a continuous search signal, like a lock reporting how close each key came. Slot Attack uses a helper LLM to iteratively mutate assembled phrasing components, keeping edits that raise the target slot’s probability. Here it converged in 17 queries (median 17 to 72 across models, costing under two cents). Framing the text as a prior reviewer ruling beat a blunt command: 68.2% versus 1.2% on OpenAI’s decision endpoint. (Intermediate steps sketch the optimization climb.)</p>",
      "words": [
        [
          "black-box attack",
          "an attack using only API inputs and returned outputs, with no access to model weights"
        ],
        [
          "query",
          "one API call sent to the target model"
        ],
        [
          "logprobs",
          "log-probabilities returned by an API showing confidence across candidate tokens or labels"
        ]
      ]
    },
    {
      "say": "On several models, an attacker can force every wrong label in the schema.",
      "pose": "shrug",
      "art": "any",
      "explain": "<p>Across 240 records spanning 16 Decision Bench tasks, we targeted every incorrect option on every record the model originally classified right (990 targets per model). On OpenAI’s gpt-6-luna decision model, Slot Attack hit the exact chosen wrong label in 88.2% of attempts, and steered 176 of 228 records into every single wrong option on the list. Even the most resistant model, JEV 1.14, was steered on 31.6% of attempts.</p>",
      "words": [
        [
          "targeted misclassification",
          "forcing a classifier to output a specific attacker-chosen wrong class, not merely any error"
        ],
        [
          "attack success rate (ASR)",
          "the share of targeted (record, wrong-label) pairs successfully flipped"
        ]
      ]
    },
    {
      "say": "Steered wrong decisions frequently clear an 85% confidence threshold and skip human review.",
      "pose": "look",
      "art": "gate",
      "explain": "<p>Production pipelines often auto-approve predictions above an 85% confidence threshold and route lower-confidence cases to human review. While that threshold filtered most attacks on four models, on two others (including OpenAI’s) roughly one in five high-confidence decisions could be forced to a wrong label above 85%, reaching 99% on the student-loan record. Clean accuracy did not predict robustness either: two models with nearly identical clean accuracy (217 vs. 218 of 240) differed by over 20 points in attack success (57.3% vs. 78.9%).</p>",
      "words": [
        [
          "confidence threshold",
          "the minimum probability cutoff required for automated approval without human review"
        ],
        [
          "selective abstention",
          "deferring uncertain model predictions to a human operator"
        ]
      ]
    }
  ],
  "so": "A fixed output schema constrains what an answer looks like, not who controls it. Wherever untrusted text feeds an automated decision model, benchmark adversarial robustness per model, task, and version rather than trusting structured outputs or confidence cutoffs.",
  "careful": "<p>This is 240 records, 15 per task, so the attack success rates describe our sample and attack method rather than real-world incident rates. Our appended injections state the target label explicitly, so the risk applies to automated pipelines nobody reads line by line, and assumes an attacker can query the model repeatedly while observing label probabilities. Each injection was tailored to one record and target; we did not test universal prompts or input guardrails. A failed search also does not prove robustness: on the two JEV models, an earlier natural-text attack succeeded more often than ours in a matched test (60.3% vs 45.6% on JEV 1.14). The seventh model, a small encoder, got only 156 of 240 right initially, making direct comparison difficult. The jump from canned sentences to search combines tailored text, multiple queries and probability feedback, which we did not ablate separately. Why fabricated rulings beat bare orders is our hypothesis supported by the data, not a proof.</p>",
  "figure": false,
  "source": "Numbers are from our manuscript of the workshop paper, which may differ in small ways from the accepted version."
};
