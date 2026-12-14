// The short version of "VERA: Validation and Enhancement for Retrieval Augmented
// systems" (birur2024vera).
// Every number is from Tables 1 and 2 of arXiv:2409.15364v1 (18 September 2024).
// The tables print the share that is fine (0.740 backed up); the panels give the
// rest (26.0% not backed up). The apples example is the paper's own (Figure 6).
module.exports = {
  "lead": "How filtering noisy retrieved context before generation and verifying atomic claims afterward cuts hallucinations in RAG systems.",
  "story": [
    {
      "say": "RAG systems retrieve document chunks before generating an answer.",
      "pose": "talk",
      "art": "desk",
      "explain": "<p>Enterprise chatbots often need to answer from internal or up-to-date documents. In retrieval-augmented generation (RAG), a retriever searches the corpus first, pulls out fixed-size text chunks that match the query, and passes them to the generator LLM alongside your question so the model can ground its answer in those passages.</p>",
      "words": [
        [
          "RAG",
          "retrieval-augmented generation: look it up first, then answer"
        ],
        [
          "retriever",
          "the search step that fetches passages"
        ],
        [
          "chunk",
          "one fixed-size piece of a document"
        ],
        [
          "generator",
          "the AI model that writes the answer"
        ]
      ]
    },
    {
      "say": "Most retrieved context was off-topic noise, so VERA filters it first.",
      "pose": "look",
      "art": "trim",
      "explain": "<p>VERA places a validator LLM in front of the generator to strip retrieved sentences that do not help answer the query. On our Wikipedia World War II RAG benchmark, only 31% of the retrieved text was relevant to the question; the remaining 69% was off-topic padding.</p>",
      "words": [
        [
          "context",
          "the text a model is given to read before it answers"
        ],
        [
          "context filtering",
          "removing the parts of that text that do not help"
        ],
        [
          "noise",
          "text that is in the way and adds nothing"
        ]
      ]
    },
    {
      "say": "Then the checker splits the answer into single statements and checks each one.",
      "pose": "nod",
      "art": "check",
      "explain": "<p>After the model writes a draft, the checker breaks it into single statements that can each be checked. Statements that are off the question are dropped. Statements the passages back up stay. Ones with no backing are removed, and ones that contradict the passages are corrected. In the example from our paper, the draft said both boxes held 5 apples. Checking against the passage corrected Box B from 5 to 15.</p>",
      "words": [
        [
          "claim",
          "one single statement that can be checked"
        ],
        [
          "claim decomposition",
          "breaking an answer into such statements"
        ],
        [
          "grounded",
          "backed up by the source text"
        ]
      ]
    },
    {
      "say": "Unsupported claims (hallucinations) fell from 26.0% to 8.9% on Mistral 7B.",
      "pose": "thumbs",
      "art": "result",
      "explain": "<p>On the World War II RAG test, standalone Mistral 7B produced answers in which 26.0% of claims had no support in the retrieved passages. With VERA, unsupported claims fell to 8.9%. GPT-4o improved as well, dropping from 9.4% to 3.6% (with GPT-4o validating its own drafts).</p>",
      "words": [
        [
          "hallucination",
          "something a model states as fact that its sources do not support"
        ],
        [
          "validator",
          "the second model that does the checking"
        ]
      ]
    },
    {
      "say": "Paired with the validator, Mistral 7B matched standalone GPT-4o on a QA benchmark.",
      "pose": "shrug",
      "explain": "<p>On a standard reading-comprehension benchmark containing both answerable and unanswerable questions, standalone Mistral 7B reached 41.6% accuracy. With VERA it reached 58.2%, tying standalone GPT-4o. Because GPT-4o served as the validator inside VERA here, part of that jump reflects the stronger model catching the smaller generator’s errors.</p>",
      "words": [
        [
          "accuracy",
          "the share of questions answered correctly"
        ],
        [
          "QA benchmark",
          "a standard set of questions and answers used to compare models"
        ]
      ]
    }
  ],
  "so": "A RAG pipeline can fail twice: retrieving noisy context and hallucinating unsupported claims. Filtering retrieved context before generation and verifying atomic claims afterward makes answers substantially more grounded, at the cost of extra inference latency.",
  "careful": "<p>Results come from version 1 on arXiv (September 2024) on Wikipedia World War II passages and standard QA benchmarks. Because VERA invokes an LLM validator for context filtering and claim-by-claim decomposition and revision, it adds extra API calls and latency per query. When GPT-4o validates Mistral 7B outputs, accuracy gains combine the validation architecture with a stronger model correcting a smaller generator.</p>",
  "figure": false,
  "source": "Numbers are from version 1 of the paper on arXiv (September 2024)."
};
