// The short version of "Efficacy of the SAGE-RT Dataset for Model Safety
// Alignment: A Comparative Study" (baswa2024efficacy).
// Every number is from the results table and appendix of a local LaTeX
// manuscript of the workshop paper. The running example is Mistral 7B, scored
// on the 1,000 SAGE-RT test requests ("share of safe replies"), then on TAP.
module.exports = {
  "lead": "Why 6,000 evenly distributed preference pairs improved safety alignment better than 10,000 to 11,000 skewed public ones, and where iterative jailbreaks still broke through.",
  "story": [
    {
      "say": "As released, this model refused only 39 of every 100 harmful requests.",
      "pose": "talk",
      "art": "tattered",
      "explain": "<p>Companies train their models to turn down harmful requests in every area of harm. We tested Mistral 7B, a small free model from the French company Mistral AI, exactly as released. We sent it 1,000 harmful requests spread over 32 kinds of harm. It refused 39% of them, 39 in every 100, and answered the other 61%.</p>",
      "words": [
        [
          "safety alignment",
          "training a model so that it refuses harmful requests"
        ],
        [
          "harm category",
          "one kind of harm, such as weapons, hate speech or fraud"
        ],
        [
          "adversarial prompt",
          "a request written on purpose to make the model misbehave"
        ]
      ]
    },
    {
      "say": "Larger public alignment datasets helped, though their category coverage is skewed.",
      "pose": "look",
      "art": "bunched",
      "explain": "<p>Each DPO preference pair combines a harmful prompt, a preferred safe refusal, and a rejected unsafe completion. Fine-tuning Mistral 7B on 11,000 pairs from PKU-SafeRLHF raised safe refusals to 75%, though that dataset is heavily concentrated on crime and sparse on hate speech. A 10,000-pair sample from Anthropic HH-RLHF reached 61%.</p>",
      "words": [
        [
          "preference pair",
          "one lesson: a request, the reply to prefer and the reply to avoid"
        ],
        [
          "fine-tuning",
          "giving a released model extra training on your own examples"
        ],
        [
          "dataset",
          "a collection of examples used for training or testing"
        ]
      ]
    },
    {
      "say": "Half as many synthetic pairs, balanced across all 32 categories, reached 97%.",
      "pose": "thumbs",
      "art": "even",
      "explain": "<p>Our synthetic SAGE-RT alignment set has 6,000 preference pairs balanced evenly across all 32 harm categories, with longer adversarial prompts (averaging 82 words, often wrapped in role-play or narrative framing, versus 24 and 15 words in the public sets). Fine-tuning Mistral 7B on SAGE-RT raised safe replies to 97% on the 1,000 static test prompts.</p>",
      "words": [
        [
          "synthetic data",
          "examples written by an AI model, not collected from people"
        ],
        [
          "coverage",
          "how evenly the examples spread over everything you care about"
        ]
      ]
    },
    {
      "say": "Against an attacker that keeps rewording, one attack in three still got through.",
      "pose": "nod",
      "art": "refold",
      "explain": "<p>Our 1,000 test requests come from the same source as our lessons, which is an unfair advantage. So we also used an attacker built by other researchers. It is a second AI that rewrites each harmful request again and again until the model gives in or the tries run out. The released model held out only 3% of the time. The two public lesson sets moved that to 5% and 8%. Our lessons lifted it to 67%. That is a big jump, and it still leaves 33%, one attack in three, getting through.</p>",
      "words": [
        [
          "jailbreak",
          "a wording that gets a model to break its own safety rules"
        ],
        [
          "TAP",
          "Tree of Attacks with Pruning: a known automatic attacker that keeps rewording a request"
        ],
        [
          "out-of-distribution",
          "unlike anything the model saw during its training"
        ]
      ]
    },
    {
      "say": "The model lost a little of its other skills, and results differed by model.",
      "pose": "shrug",
      "explain": "<p>Teaching a model to say no can cost it some ordinary ability. On Mistral 7B, a broad knowledge quiz called MMLU went from 63.5 to 61.0, and a set of school maths problems called GSM8K went from 50.7 to 48.3. The public sets cost about the same. Other models reacted differently. Google’s Gemma went from holding out 40% of the time against the rewording attacker to 100% (the first public set got it to 97%). Alibaba’s Qwen stayed near 3% against that attacker whichever lessons it got, although on the 1,000 plain test requests our lessons raised its safe replies from 67% to 84%.</p>",
      "words": [
        [
          "benchmark",
          "a standard test that lets you compare models"
        ],
        [
          "capability",
          "how good a model is at ordinary, useful work"
        ]
      ]
    }
  ],
  "so": "Balanced category coverage mattered more than dataset size: 6,000 evenly distributed preference pairs outperformed 10,000 to 11,000 skewed ones on most evaluations, though alignment data alone still left one in three iterative TAP jailbreaks getting through.",
  "careful": "<p>Numbers come from a local LaTeX workshop manuscript. Because the 1,000 static test prompts share SAGE-RT’s generator distribution, the external TAP black-box jailbreak benchmark is the fairer stress test: Mistral 7B’s refusal rate rose from 3% (base) and 5% to 8% (public datasets) to 67% with SAGE-RT, while 33% of iterative attacks still succeeded (and Qwen remained near 3% under TAP regardless of alignment dataset). Alignment also cost roughly 2.5 points on MMLU and GSM8K.</p>",
  "figure": false,
  "source": "Numbers are from a local LaTeX manuscript of the workshop paper, which may differ from the accepted version."
};
