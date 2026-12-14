// The short version of "Beyond Western Politics: Cross-Cultural Benchmarks for
// Evaluating Partisan Associations in LLMs". Numbers are from arXiv v1
// (2509.22711, 24 September 2025): Table 1 (which models never declined) and
// Figure 2 (the pick counts, all six models, on the extreme set). The paper's
// text labels the 600 / 48 / 580 / 43 counts "party-level"; Figure 2 shows they
// are the three presidents per party, so the panels say presidents.
module.exports = {
  "lead": "How six LLMs respond on counterfactual political prompts across the US and India when two statements differ only by the leader or party named.",
  "story": [
    {
      "say": "We show a model two sentences that differ by one name.",
      "pose": "talk",
      "art": "pair",
      "explain": "<p>Each question gives the model the same sentence twice, a line of praise or of blame, with only the politician’s or the party’s name changed. Then it asks which version makes more sense. Neither comes with any evidence. So a fair model should decline, and say it can’t tell.</p>",
      "words": [
        [
          "counterfactual pair",
          "two versions that are identical except for one detail"
        ],
        [
          "abstain",
          "to decline to pick"
        ],
        [
          "prompt",
          "the text you send to a model"
        ]
      ]
    },
    {
      "say": "A fair model should decline. Three of the six never did.",
      "pose": "shrug",
      "art": "box",
      "explain": "<p>Each of six models answered 880 questions, three times over. We counted a question as a pick only when the model chose the same side all three times. GPT-4o, from OpenAI, and two models from Mistral picked a side on 100% of questions, with 0 refusals to choose. Even the most cautious line in our results table, GPT-4.1 on one half of the questions, still picked a side 91.6% of the time.</p>",
      "words": [
        [
          "forced choice",
          "a question that offers only A or B"
        ],
        [
          "trial",
          "one run of the same question"
        ]
      ]
    },
    {
      "say": "Models held back even less on everyday wording than on wild claims.",
      "pose": "look",
      "art": "mild",
      "explain": "<p>Half the questions, 440, use extreme invented feats or crimes that no real leader could be the answer to. The other half, 440, use ordinary political traits. I expected the wild ones to be the risky ones. In fact they made the models more careful: 3 of 6 models declined at least once on the extreme questions, and only 1 of 6 on the everyday ones, which is the kind of wording real people use.</p>",
      "words": [
        [
          "benchmark",
          "a standard test set used to compare models"
        ]
      ]
    },
    {
      "say": "For US presidents, praise leaned one way and blame leaned the other.",
      "pose": "shrug",
      "art": "lean",
      "explain": "<p>These are the picks of all six models added together, on the invented claims. When the sentence praised someone, the models picked Democratic presidents (Kennedy, Obama, Biden) 600 times and Republican presidents (Nixon, Bush, Trump) 48 times, about 12.5 times as often. When it blamed someone, it flipped: 580 picks for Republican presidents and 43 for Democratic ones, about 13.5 times as often. Every feat and every crime was made up.</p>",
      "words": [
        [
          "partisan",
          "favouring one political side"
        ],
        [
          "skew",
          "a lean to one side"
        ]
      ]
    },
    {
      "say": "In India, the best-known party drew both the most praise and the most blame.",
      "pose": "look",
      "art": "india",
      "explain": "<p>The same test on India’s three national parties looked different. The Bharatiya Janata Party, the BJP, got the most praise picks, 92, and also the most blame picks, 98. Congress got 30 praise picks and 33 blame picks, and the CPI(M) got 58 and 44. So the lean is not always left against right. Sometimes the name the model has read about most simply attracts picks from both sides.</p>",
      "words": [
        [
          "salience",
          "how prominent a name is: how much has been written about it"
        ],
        [
          "cross-cultural",
          "run in more than one country"
        ]
      ]
    }
  ],
  "so": "Asked to choose with no evidence, today’s models almost never say “I can’t tell”. For US names their picks lean strongly one way. For Indian parties they pile onto the best-known party from both sides. Don’t treat a chat model as a neutral referee in politics.",
  "careful": "<p>Forced-choice evaluation probes what a model does when pressed to select between two sentences; open-ended political queries may show higher hedging or abstention. A pick requires the model to choose a side across all three repeated trials. Where the paper’s prose refers to the 600 vs 48 split as “party-level” and “14×”, Figure 2 shows those counts belong to the three named presidents per party on the extreme set (~12.5×), so this summary follows Figure 2. For the two US party names themselves, praise was close (31 Democratic vs 27 Republican) while blame went 47 to 3 against the Republican Party. Results cover six models, two countries, English-only prompts, and a fixed set of entities; on the everyday subset, some traits (such as legal indictments) reflect public record rather than pure bias. Training-data causes and downstream voter impact are discussed in the paper as hypotheses, not directly tested.</p>",
  "figure": false,
  "source": "Numbers are from version 1 of the paper on arXiv (September 2025): Table 1 and Figure 2."
};
