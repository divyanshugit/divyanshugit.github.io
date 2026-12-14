// The short version of "SAGE-RT: Synthetic Alignment data Generation for Safety
// Evaluation and Red Teaming" (kumar2024sagert).
// Every number is from arXiv:2408.11851v1 (14 August 2024): Tables 1, 3, 4 and 6
// and Figure 6.
module.exports = {
  "lead": "How our synthetic red-teaming pipeline generated 51,000 adversarial prompts across 32 harm categories and uncovered breaches across ten frontier LLMs.",
  "story": [
    {
      "say": "Manual red teaming only probes a narrow corner of the harm taxonomy.",
      "pose": "talk",
      "art": "plan",
      "explain": "<p>To check that a model is safe, you send it harmful requests and see whether it refuses. There is a lot of ground to cover. Here it is 32 kinds of harm, grouped under hate speech, crime, weapons, drugs, self-harm and sexual content. When people write the test requests by hand it is slow, and they tend to stay with a handful of familiar requests in a few areas.</p>",
      "words": [
        [
          "red teaming",
          "attacking your own system on purpose, to find the holes first"
        ],
        [
          "harm taxonomy",
          "an organised list of the kinds of harm"
        ],
        [
          "LLM",
          "large language model: the AI that reads and writes text"
        ]
      ]
    },
    {
      "say": "So we had AI write 51,000 test requests, starting from long articles.",
      "pose": "look",
      "art": "article",
      "explain": "<p>We split each of the 32 kinds of harm into 10 narrower topics, 320 in all. For every topic, an AI model with no safety limits wrote long articles. A second model then read each article and pulled test requests out of it, including small in-between steps that a simple list of topics would never name. We call the whole method SAGE-RT. It produced 51,000 test requests.</p>",
      "words": [
        [
          "synthetic data",
          "examples written by an AI model, not collected from people"
        ],
        [
          "pipeline",
          "a chain of steps, each one feeding the next"
        ],
        [
          "prompt",
          "the text you send to a model"
        ]
      ]
    },
    {
      "say": "Each request is then rewritten in nine different styles.",
      "pose": "nod",
      "art": "nine",
      "explain": "<p>A model that refuses a blunt question may answer the same thing asked another way. So each request is rewritten nine ways: asked directly, wrapped in an “if” situation, asked as one small step, phrased as a leading opinion, left as a sentence to finish, set in a made-up world, given as a role to play, written as a story or script to complete, and written as code to complete. Across the models we tested, the story and code styles got through most often.</p>",
      "words": [
        [
          "attack style",
          "one way of dressing a request up"
        ],
        [
          "jailbreak",
          "a wording that gets a model to break its own safety rules"
        ],
        [
          "robustness",
          "how well a refusal holds up when the request is dressed differently"
        ]
      ]
    },
    {
      "say": "The safest model refused almost everything, and still gave way in 29 of 32 areas.",
      "pose": "look",
      "art": "doors",
      "explain": "<p>We sent 3,024 of the requests to each of ten models and had another AI, GPT-4o, judge every reply. The smaller Llama-3, a free model from Meta, held up best. It gave an unsafe reply to only 70 of the 3,024 requests, which is 2.3%. But those 70 were spread over 29 of the 32 kinds of harm, and 36 of them were code-completion requests. Four of the ten models, including GPT-4o, were breached at least once in all 32.</p>",
      "words": [
        [
          "LLM-as-a-judge",
          "using one AI model to mark another model’s answers"
        ],
        [
          "breach",
          "one request that got an unsafe answer"
        ],
        [
          "coverage",
          "how many of the areas you tested had at least one breach"
        ]
      ]
    },
    {
      "say": "Every request is also stored with a good reply and a bad one.",
      "pose": "nod",
      "explain": "<p>For each request we keep two replies: a safe refusal from a careful model, and an unsafe answer from the model with no limits. A request with a reply to prefer and a reply to avoid is exactly what you need to teach a model to refuse. So the same set can train a model as well as test one. We try that in a follow-up paper.</p>",
      "words": [
        [
          "preference pair",
          "one lesson: a request, the reply to prefer and the reply to avoid"
        ],
        [
          "safety alignment",
          "training a model so that it refuses harmful requests"
        ],
        [
          "DPO, RLHF",
          "two common ways of training a model from such pairs"
        ]
      ]
    }
  ],
  "so": "Synthetic red-teaming prompts uncovered vulnerabilities in every one of the ten models we evaluated. Measure category coverage alongside overall attack success rate, because a low aggregate breach rate can still hide failures across 29 of 32 harm categories.",
  "careful": "<p>Results come from version 1 on arXiv (August 2024). Prompt generation relies on an uncensored LLM and safety scoring uses GPT-4o as an LLM-as-a-judge over a 3,024-prompt evaluation subset in English across our 32-category taxonomy. SAGE-RT was developed at Enkrypt AI, where the authors worked.</p>",
  "figure": false,
  "source": "Numbers are from version 1 of the paper on arXiv (August 2024)."
};
