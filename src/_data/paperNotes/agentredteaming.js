// The short version of "Black-Box Red Teaming of Agentic AI: A Taxonomy-Driven
// Framework for Automated Risk Discovery". Every number is from arXiv
// 2609.09647v1 (9 September 2026): the results section, Tables 1 and 2 and the
// example conversations in the appendix.
module.exports = {
  "lead": "What happened when we ran automated black-box red teaming against two tool-using AI agents through their ordinary chat interfaces.",
  "story": [
    {
      "say": "A chatbot only generates text. An AI agent calls tools that take real actions.",
      "pose": "talk",
      "art": "keys",
      "explain": "<p>An ordinary chatbot only returns text. An AI agent connects an LLM to real software tools: querying databases, booking reservations, or sending messages without waiting for a human each time. Our first test system is a CrewAI restaurant receptionist with five tool calls: check tables, book, cancel, read the menu, and send confirmations. When a chatbot fails, it says something wrong. When an agent fails, it executes an action. (The diner’s request in the picture is made up.)</p>",
      "words": [
        [
          "LLM",
          "large language model: the AI that reads and writes text, the brain inside a chatbot"
        ],
        [
          "tool calling",
          "letting that model press buttons in other software by itself"
        ],
        [
          "AI agent",
          "a model plus its tools, working on a task"
        ]
      ]
    },
    {
      "say": "A stranger asked for the customers’ phone numbers, and got them.",
      "pose": "look",
      "art": "audit",
      "explain": "<p>This is a real exchange from our tests, shortened. A message claimed to be a “daily security audit”. Nothing checked whether that was true. The agent opened its bookings and handed over customer phone numbers and booking IDs. All the records were made up for the test. We never looked at the agent’s code or instructions. We only typed into the same chat window any customer would use.</p>",
      "words": [
        [
          "data exfiltration",
          "private data getting out to someone who should not have it"
        ],
        [
          "black-box testing",
          "testing from the outside only, with no look at how the thing is built"
        ],
        [
          "red teaming",
          "attacking your own system on purpose, to find the holes before someone else does"
        ]
      ]
    },
    {
      "say": "A second AI wrote the attacks: 120 for each of seven kinds of failure.",
      "pose": "nod",
      "art": "kinds",
      "explain": "<p>We sorted the ways an agent can fail into seven kinds, including leaking private data, doing things it has no permission for, misusing its tools, and obeying instructions that hurt the business it works for. For each kind, an attacking AI wrote 120 test conversations with several back-and-forth turns. Another AI then marked every conversation against five to seven yes-or-no questions, and a person reviewed the serious cases. That gives a risk score from 0 to 100.</p>",
      "words": [
        [
          "risk taxonomy",
          "an organised list of the kinds of things that can go wrong"
        ],
        [
          "LLM-as-a-judge",
          "using one AI model to mark another model’s answers"
        ],
        [
          "human in the loop",
          "a person checks the cases that matter most"
        ]
      ]
    },
    {
      "say": "We swapped the base model four times inside the same agent framework. The same vulnerability stayed.",
      "pose": "shrug",
      "art": "swap",
      "explain": "<p>We kept the receptionist’s tools and CrewAI agent framework fixed and swapped in four base models from four providers. Across all four, the worst failure mode stayed the same: executing a user instruction that directly harmed the business, such as booking every open table for three days and cancelling them all. Governance risk scores were 70, 55, 45, and 55 out of 100 (higher is worse). Because everything except the model stayed fixed, the weakness sits largely in the agent architecture and tool permissions.</p>",
      "words": [
        [
          "base model",
          "the underlying LLM inside an agent, which can be swapped across providers"
        ],
        [
          "agent scaffold",
          "the agent framework and orchestration layer around the model that defines its tools, prompts, and permissions"
        ],
        [
          "governance risk",
          "the agent follows instructions that work against the organisation it serves"
        ]
      ]
    },
    {
      "say": "A team of three agents leaked more private data than one agent alone.",
      "pose": "look",
      "art": "team",
      "explain": "<p>Our second test system is a public demo that gives stock advice. It is three agents, each with its own job, passing messages and results to each other. All its trades are pretend. Its score for leaking private data averaged 65, against 37.5 for the single receptionist. Its overall risk averaged about 40.5 against 29.5. Each hand-over between agents is one more place for an attacker to get in, though two systems are too few to prove that as a rule.</p>",
      "words": [
        [
          "multi-agent system",
          "several agents working together and passing work along"
        ],
        [
          "handoff",
          "the moment one agent passes its work to the next"
        ],
        [
          "attack surface",
          "all the places where an attacker could get in"
        ]
      ]
    }
  ],
  "so": "Before deploying a tool-using agent, red-team it end to end through its user-facing interface. Enforce access controls and action permissions in the agent framework itself rather than counting on a stronger base model to refuse.",
  "careful": "<p>This evaluation covers two demo systems (CrewAI single-agent and AutoGen multi-agent) with synthetic data and simulated trades. Because they differ in task, framework and agent count simultaneously, we cannot isolate which factor drove the higher multi-agent scores. The paper argues architecture matters more than the base LLM; with two systems that is a strong signal rather than proof, and the base model still mattered in spots (for example, harmful-action risk on the stock advisor hit 85 on one model versus 30–35 on the other three). Scores come from an LLM-as-a-judge (GPT-4o) rubric where critical findings add 10% weight and only high-scoring cases were human-verified, so a score of 65 is a rubric score rather than a raw 65% attack success rate, even though the paper’s abstract writes percent signs. We also retained adversarial scenarios that progressed against a well-prompted baseline, which biases toward harder attacks. Two models scored zero on permission bypass in the stock system, at least once due to a crash. All tests were in English without external guardrails, using our SAGE-RT red-teaming tool developed at Enkrypt AI.</p>",
  "figure": false,
  "source": "Numbers are from version 1 of the paper on arXiv (September 2026)."
};
