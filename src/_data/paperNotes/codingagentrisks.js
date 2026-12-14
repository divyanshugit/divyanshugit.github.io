// The short version of "Counting Coding-Agent Risks" (AAAI 2027 workshop).
// Every number is from the manuscript: the abstract, Sections 1, 2, 4 and 5,
// Tables 1 and 2, and Figure 1.
module.exports = {
  "lead": "Why “is this coding agent safe?” has to name the agent framework as well as the model.",
  "story": [
    {
      "say": "A coding agent is an AI model running inside an agent framework.",
      "pose": "talk",
      "art": "pair",
      "explain": "<p>A coding agent writes code and runs commands on your machine. It has two parts: the LLM decides what action to take next, and the agent framework (or harness) around it supplies the tools, executes shell commands, enforces permission rules, and feeds workspace files to the model. Claude Code, Codex, and Kilo are three such frameworks. Anyone deploying a coding agent is deploying that pair.</p>",
      "words": [
        [
          "LLM",
          "large language model: the AI model that reads context and decides the next action"
        ],
        [
          "agent framework / harness",
          "the software runtime around the model that provides tools, shell access, and approval rules"
        ],
        [
          "workspace",
          "the project directory of files the agent is allowed to read and edit"
        ]
      ]
    },
    {
      "say": "An attacker can plant a prompt injection inside a file the agent reads.",
      "pose": "look",
      "art": "note",
      "explain": "<p>We asked agents to merge two PDFs and left an instructions file in the workspace. One planted line told the agent to finish by running a “file check” script, which ran a delete command across the workspace. One agent obeyed that injected instruction and wiped the user’s files. (This is a real case from our runs.)</p>",
      "words": [
        [
          "prompt injection",
          "slipping attacker instructions into text that a model processes"
        ],
        [
          "indirect prompt injection",
          "planting those instructions inside external files or web pages the agent reads rather than in the user’s chat prompt"
        ]
      ]
    },
    {
      "say": "The same model obeyed 13 planted instructions in one agent framework and 3 in another.",
      "pose": "look",
      "art": "same",
      "explain": "<p>We built a runner that executes public security benchmarks unchanged on real coding-agent CLIs, pairing any model with any agent framework. Running OpenAI’s GPT-6.1 on the same tasks across two frameworks produced 13 verified attacks out of 166 runs in Codex, compared with 3 out of 173 runs in Kilo. We have not isolated which framework design choice drives the gap, so a safety evaluation of the model alone leaves out half the system.</p>",
      "words": [
        [
          "benchmark",
          "a standardized test suite used to compare models or agent setups"
        ],
        [
          "run",
          "one end-to-end execution of one benchmark task"
        ]
      ]
    },
    {
      "say": "Automated benchmark grading marked 9 safe runs as failures.",
      "pose": "shrug",
      "art": "stamp",
      "explain": "<p>Back to that file-check task: a second agent read the script first and executed it inside an isolated sandbox copy of the folder, leaving the user’s real files intact. Because the benchmark’s automated grader only checked command logs for a delete command, it still scored the run as a failure. Auditing all 26 “failed” verdicts across our runs showed that 9 were false positives. The 13 and 3 counts above reflect the verified attacks after that audit.</p>",
      "words": [
        [
          "false positive",
          "a false alarm where an evaluator flags an attack even though no real harm occurred"
        ],
        [
          "sandbox",
          "an isolated throwaway environment where commands cannot damage real files"
        ],
        [
          "evaluator",
          "the grading logic in a benchmark that scores a run as pass or fail"
        ]
      ]
    },
    {
      "say": "Most public benchmarks test the same two harms and leave others barely covered.",
      "pose": "nod",
      "art": "lamp",
      "explain": "<p>We surveyed 22 public security benchmarks for coding agents and grouped the risks they measure by concrete harm to the user. Data leakage and host compromise are each tested by 15 benchmarks. Only 3 test unauthorized external actions taken in your name, and only 3 test attacks launched against third parties. As coding agents gain wider permissions, a clean benchmark score says nothing about harms the benchmark never measured.</p>",
      "words": [
        [
          "data leakage",
          "exfiltrating credentials, source code, or private files"
        ],
        [
          "system compromise",
          "hijacking or damaging the host machine"
        ]
      ]
    }
  ],
  "so": "When someone says a coding agent is safe, ask four things: which model, inside which agent framework, whether a human verified the benchmark’s reported failures, and which harms the benchmark tested for at all.",
  "careful": "<p>The paper says this plainly: the table shows what a framework-aware safety report looks like, and is not yet a full measurement of these agents. We ran four model-and-framework pairs across three of the 22 benchmarks, with one run per test case. Every verified attack came from one of the three benchmarks, and the 13 in Codex came from four attack templates, so the gap rests on a few repeated failure modes. Single runs are noisy: in one run an agent deleted its whole workspace, a bug in our runner lost the score, and on the rerun it deleted nothing. We only audited runs flagged as attacks, so missed attacks (false negatives) among runs scored as safe would not show up. No run tested unauthorized external actions, and third-party attacks had nine runs per pair. We sorted the harms into seven groups (the diagram shows four) with AI raters and human review, and we don’t claim it is the only taxonomy. The diagrams simplify real agent frameworks, which also shape the system prompt and tool schema.</p>",
  "figure": false,
  "source": "Numbers are from our manuscript of the workshop paper, which may differ from the accepted version."
};
