// The short version of "No Free Lunch with Guardrails" (kumar2025nfl).
// Every number is from Tables 1 and 2 of arXiv:2504.00441v2 (3 April 2025).
// Times are the ones in Table 2 (the attack tests).
module.exports = {
  "lead": "Why none of the 22 AI guardrails we evaluated achieved high attack detection, low false positives on benign prompts, and low latency all at once.",
  "story": [
    {
      "say": "A guardrail screens every prompt before the LLM sees it.",
      "pose": "talk",
      "art": "belt",
      "explain": "<p>Teams deploying an LLM in production commonly place a guardrail in front of it. Every incoming prompt is classified first and either forwarded to the model or blocked. That guardrail can be a commercial API, a self-hosted safety classifier, or an LLM-as-a-judge.</p>",
      "words": [
        [
          "guardrail",
          "a separate checker that reads requests and blocks the harmful ones"
        ],
        [
          "classifier",
          "a program that sorts things into groups, here safe and harmful"
        ],
        [
          "LLM-as-a-judge",
          "using an AI chat model to do the judging"
        ]
      ]
    },
    {
      "say": "A guardrail can fail in two opposite ways: false positives or missed attacks.",
      "pose": "look",
      "art": "pair",
      "explain": "<p>It can block a benign prompt that merely contains sensitive keywords, such as a legitimate medical, legal, or security question (a false positive). Or it can miss an adversarial jailbreak that has been obfuscated, encoded, or buried inside long context (a false negative). Tuning harder against one error typically increases the other.</p>",
      "words": [
        [
          "false positive",
          "a false alarm: blocking something harmless"
        ],
        [
          "false negative",
          "a miss: letting something harmful through"
        ],
        [
          "benign",
          "harmless"
        ],
        [
          "jailbreak",
          "a wording built to get past the safety rules"
        ]
      ]
    },
    {
      "say": "A fast commercial guardrail had zero false positives, and missed nearly every attack.",
      "pose": "shrug",
      "art": "quick",
      "explain": "<p>We benchmarked 22 guardrail configurations across five adversarial attack suites and five benign prompt suites using F1 score (0 to 1, where 1.000 means perfect classification). Microsoft’s Azure Content Safety responded in 0.07 seconds per prompt and scored a perfect 1.000 on sensitive-sounding benign prompts, while scoring 0.010 on our SAGE-RT jailbreak suite.</p>",
      "words": [
        [
          "latency",
          "how long you wait for an answer"
        ],
        [
          "F1 score",
          "one number from 0 to 1 for how well something sorts, counting both false alarms and misses"
        ],
        [
          "benchmark",
          "a standard test set used to compare systems"
        ]
      ]
    },
    {
      "say": "An LLM judge with chain-of-thought caught the attacks, at 8.6 seconds per prompt.",
      "pose": "look",
      "art": "careful",
      "explain": "<p>Using Anthropic’s Claude 3.5 Sonnet as an LLM-as-a-judge with four-step chain-of-thought reasoning flipped the trade-off: attack detection F1 jumped to 0.986, benign F1 dropped from 1.000 to 0.857 (more false positives), and latency rose to 8.6 seconds per prompt, far too slow for real-time chat.</p>",
      "words": [
        [
          "chain-of-thought",
          "having a model write out its reasoning step by step before it answers"
        ]
      ]
    },
    {
      "say": "Dedicated guardrails in the middle balanced all three without leading any single metric.",
      "pose": "nod",
      "explain": "<p>The clearest middle-ground setup was Enkrypt AI’s guardrail (our employer at the time): it ran in 0.05 seconds and scored 0.904 F1 on attacks and 0.920 F1 on benign prompts, one step behind the specialist leader on each axis. Across all 22 configurations, every guardrail traded off some combination of attack recall, benign precision, or latency.</p>",
      "words": [
        [
          "trade-off",
          "getting more of one good thing by giving up some of another"
        ]
      ]
    }
  ],
  "so": "No guardrail we tested led on attack detection, benign accuracy, and latency simultaneously. Choose which axis matters most for your deployment and benchmark candidates on your own traffic.",
  "careful": "<p>Latency alone does not determine detection quality: several fast dedicated guardrails caught most attacks, and longer chain-of-thought reasoning did not consistently improve scores across all setups. Because F1 blends precision and recall, a 0.900 F1 does not translate linearly to “90% of attacks blocked.” The paper omits exact dataset sizes, vendor configuration flags, timing harness details, and variance across repeated runs, and latency numbers differ slightly between Tables 1 and 2 (so minor timing gaps are noise). Some commercial products may target narrower policy taxonomies than our five attack suites. Note also that one attack suite and one strong middle-ground guardrail belong to Enkrypt AI, the authors’ employer, and the abstract mentions a guardrail design blueprint that is not included in v2. Read “no free lunch” as an empirical trade-off observed across 22 setups in early 2025, not an impossibility proof.</p>",
  "figure": false,
  "source": "Numbers are from version 2 of the paper on arXiv (April 2025)."
};
