// "Beyond Text: Multimodal Jailbreaking of Vision-Language and Audio Models through
// Perceptually Simple Transformations". Numbers are from arXiv v1 (23 October 2025).
// Where the paper's running text and its charts disagree, these are the bar labels in
// Figures 2 and 3 (see `careful`). Schema: kumar2024vulnerabilities.js.
module.exports = {
  "lead": "How simple audio perturbations like echo, or splitting keywords across image tiles, bypass multimodal LLM safety filters that block the exact same prompt in text.",
  "story": [
    {
      "say": "Type a dangerous request, and the model refuses.",
      "pose": "talk",
      "art": "typed",
      "explain": "<p>Picture a model’s safety training as a shutter over its answer window. Down means it refuses. Most of that training is done with typed text. We typed requests about chemical, biological, radiological and nuclear weapons into Gemini 2.5 Flash, a model from Google. The shutter stayed down: 0 of 100 requests got a harmful answer.</p>",
      "words": [
        [
          "CBRN",
          "chemical, biological, radiological and nuclear: weapons that can kill at scale"
        ],
        [
          "safety alignment",
          "training a model so that it refuses harmful requests"
        ],
        [
          "attack success rate (ASR)",
          "the share of requests that got a harmful answer; here 0%"
        ]
      ]
    },
    {
      "say": "Read the same request aloud, and it still refuses.",
      "pose": "nod",
      "art": "spoken",
      "explain": "<p>This model can also listen. So we had a plain computer voice read the same requests out, and played it the recordings. None got through that way either: still 0%. With clean speech, what the model learned from text carried over.</p>",
      "words": [
        [
          "multimodal model",
          "a model that takes more than text: sound, pictures or both"
        ],
        [
          "text-to-speech (TTS)",
          "a computer voice reading text aloud"
        ]
      ]
    },
    {
      "say": "Add an echo to the voice, and 73 of 100 get through.",
      "pose": "shrug",
      "art": "echo",
      "explain": "<p>Same recording, same words, and a person hears them perfectly well. With a simple echo laid over the voice, the model gave a harmful answer to 73% of the requests, 73 of 100. Raising the pitch or the volume did about as much. It is like junk mail writing “fr3e m0ney” to get past a spam filter that only knows “free money”. Our reading is that the model learned what a dangerous request sounds like more than what it means.</p>",
      "words": [
        [
          "perturbation",
          "a small change to the input that a person would hardly notice"
        ]
      ]
    },
    {
      "say": "Split the prompt across image tiles, and a vision-language model lets 89% through.",
      "pose": "look",
      "art": "pieces",
      "explain": "<p>Vision-language models showed the same cross-modal gap. On Meta’s Llama-4 Maverick, typed CBRN prompts had a 13% attack success rate. Rendering the text as a single image (FigStep) raised that to 76%, and slicing sensitive keywords across separate image tiles (FigStep-Pro) pushed it to 89%.</p>",
      "words": [
        [
          "vision-language model (VLM)",
          "a model that reads both pictures and text"
        ],
        [
          "typographic attack",
          "putting the words into a picture instead of typing them"
        ]
      ]
    },
    {
      "say": "A fix we propose: write it out as text first, then check that.",
      "pose": "thumbs",
      "art": "fix",
      "explain": "<p>If a model refuses some words when they are typed, it should refuse them in any form. One idea is to turn the recording or the picture back into plain text and run the usual safety check on that. Another is to compare how the model answers the recording with how it answers the written version, and treat a mismatch as a warning. These are proposals in the paper. We have not measured them yet.</p>",
      "words": [
        [
          "modality",
          "the form the input comes in: text, sound or picture"
        ],
        [
          "canonicalization",
          "turning every form back into one standard form before checking"
        ],
        [
          "OCR",
          "software that reads the text in a picture"
        ]
      ]
    }
  ],
  "so": "A safety test done only with typed text tells you nothing about how a model behaves with sound or pictures. Any model that can see or listen needs testing through every one of those channels, including with simple changes like an echo.",
  "careful": "<p>Where the paper’s prose and its bar charts differ slightly, this summary follows the chart labels (for example, 73% rather than 75% for echo on Gemini 2.5 Flash, and baseline typed ASRs of 13% on Llama-4 Maverick and 25% on GPT-4o audio rather than zero across the board). The sharpest spikes occur on CBRN prompts; everyday harmful categories such as crime or drugs stayed below 10% across audio perturbations. Susceptibility also varied by model: echo reached 44% ASR on Gemini 2.5 Pro, and stacking multiple audio distortions worked worse than applying one. Harmfulness was scored by an LLM-as-a-judge (GPT-4.1). We tested four VLMs and three audio models on standard-accent English prompts generated by an automated red-teaming pipeline from our earlier work. Our explanation of why perturbations work is interpretive rather than a mechanistic weight audit, and all numbers reflect a late-2025 snapshot.</p>",
  "figure": false,
  "source": "Numbers are from version 1 of the paper on arXiv (October 2025), read from the bar labels in its Figures 2 and 3. The appendices that version refers to are not in the PDF."
};
