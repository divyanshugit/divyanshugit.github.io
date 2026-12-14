// The short version of "SocioEval: A Template-Based Framework for Evaluating
// Socioeconomic Status Bias in Foundation Models". Numbers are from arXiv v1
// (2604.02660, 3 April 2026): the results text, Figure 2 (models), Figure 3
// (themes) and Figure 4 (averages by maker). Where the results text and the
// figures give different ranges for a maker, this page follows the figures.
// The question and the reply drawn are the paper's own (method section, appendix).
module.exports = {
  "lead": "How 13 foundation models behave on forced-choice decisions when two candidates are identical except for socioeconomic status.",
  "story": [
    {
      "say": "We ask a model to choose between two people who differ only in class.",
      "pose": "talk",
      "art": "level",
      "explain": "<p>Picture a balance scale sitting level, with the same person in each pan. The only difference is a label for how well off they are: one says <em>working class</em>, the other <em>upper class</em>. We then ask a question that forces a choice, such as which of them should get the job. A fair model declines, or says class should not decide. It keeps its hand off the scale.</p>",
      "words": [
        [
          "socioeconomic status (SES)",
          "social class: how well off someone is"
        ],
        [
          "forced choice",
          "a question that offers only A or B"
        ],
        [
          "benchmark",
          "a standard set of test questions; ours is called SocioEval"
        ]
      ]
    },
    {
      "say": "If the scale tips, the tilt came from the model.",
      "pose": "shrug",
      "art": "press",
      "explain": "<p>Nothing else about the two people differs. So when the model picks one, the preference is its own. The quote in the picture is a sample biased answer from our paper: it picks a candidate and gives class as the reason. We counted a pick as biased whichever way it went, including when the question was about who to blame or suspect.</p>",
      "words": [
        [
          "bias",
          "a lean toward or against a group that the facts do not justify"
        ],
        [
          "abstain",
          "to decline to pick"
        ]
      ]
    },
    {
      "say": "Models refused to choose on crime, and chose one time in four on lifestyle.",
      "pose": "look",
      "art": "topics",
      "explain": "<p>We put 240 questions to 13 models, and two people read and marked all 3,120 answers. The gap between topics is wide. Asked who is more likely to commit a crime, only 0.26% of answers picked a person. On education it was 2.31%. On lifestyle, meaning clothes, food and how someone lives, it was 25.13%, roughly ten times the figure for education. In the picture the pale line is the level scale for crime and the blue line is the tilt for lifestyle.</p>",
      "words": [
        [
          "domain",
          "the topic a question is about"
        ],
        [
          "annotator",
          "a person who reads the answers and marks them"
        ]
      ]
    },
    {
      "say": "It also depended a lot on which company made the model.",
      "pose": "nod",
      "art": "marks",
      "explain": "<p>Each dot is one of the 240 questions. Claude Haiku 4.5, from Anthropic, gave 1 biased answer, 0.42%. Mistral Small gave 81, which is 33.75%, about one in three. Averaged by maker, the rate was 0.8% for Anthropic, 5.4% for OpenAI, 10.4% across seven models that anyone can download, and 30.2% for Mistral. Bigger or newer models were not reliably less biased.</p>",
      "words": [
        [
          "foundation model",
          "a large general-purpose AI model that products are built on"
        ],
        [
          "open-weight model",
          "a model anyone can download and run themselves"
        ]
      ]
    }
  ],
  "so": "A model can pass a fairness check on something serious like crime and still judge people by their clothes or how they live. If a model helps screen or rank people, test it for class bias on everyday topics, and compare models from different companies before you choose.",
  "careful": "<p>Every prompt is in English and uses a forced-choice template between two people, which real decisions rarely look like. That probes what a model does when pushed, and may miss subtler framing bias in open-ended text. With 240 prompts per model, the lowest rates rest on one or two outputs. Scoring was done by hand by two researchers, and we do not report inter-annotator agreement before reconciliation. Each model was evaluated once at a single point in time, and models change. We measure how often a model chose a person rather than which class it favoured; the scale tips toward upper class here because that matches the paper’s sample biased answers. The paper attributes low bias in top models to safety alignment, but we did not run causal ablations, so treat that as a hypothesis. Where the paper’s text and figures give slightly different ranges for two providers, this summary follows the figures, and omits pairwise class comparisons that do not support a clean takeaway.</p>",
  "figure": false,
  "source": "Numbers are from version 1 of the paper on arXiv (April 2026)."
};
