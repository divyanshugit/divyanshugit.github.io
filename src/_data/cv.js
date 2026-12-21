// ============================================================================
// CV — single structured source for /cv.html (mirrors ~/dev/resume Awesome-CV
// and stays synced with the latest publications on dvynsh.org).
// Edit here to update both the web CV and its print-to-PDF layout.
// ============================================================================

module.exports = {
  firstName: "Divyanshu",
  lastName: "Kumar",
  position: "AI Research Engineer · Research Scientist",
  updated: "December 2026",
  contacts: [
    { kind: "email", label: "kumardivy1999@gmail.com" },
    { label: "dvynsh.org", url: "https://dvynsh.org" },
    { label: "github.com/divyanshugit", url: "https://github.com/divyanshugit" },
    { label: "linkedin.com/in/divyanshuusingh", url: "https://www.linkedin.com/in/divyanshuusingh/" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=KdLbMkYAAAAJ&hl=en" }
  ],

  publications: {
    conference: [
      {
        id: "codingagentrisks",
        authors: "<b>D. Kumar</b>, N. Birur, S. Agarwal, P. Harshangi",
        title: "Counting Coding-Agent Risks",
        venue: "In Agentic Software Engineering Workshop (AgenticSE), <b>AAAI 2027</b>.",
        pdf: "https://openreview.net/forum?id=390LUSipq0"
      },
      {
        id: "slotattack",
        authors: "N. Birur*, <b>D. Kumar*</b>, S. Agarwal, P. Harshangi",
        title: "Well-Formed, Confident, and Wrong: Attacker-Selected Outputs in Decision Models",
        venue: "In Security &amp; Privacy Foundations for LLMs Workshop (SPF-LLM), <b>AAAI 2027</b>.",
        pdf: "https://openreview.net/forum?id=kIAD9orPl5"
      },
      {
        id: "agentredteaming",
        authors: "<b>D. Kumar</b>, N. Birur, T. Baswa, S. Agarwal, P. Harshangi",
        title: "Black-Box Red Teaming of Agentic AI: A Taxonomy-Driven Framework for Automated Risk Discovery",
        venue: "In LLM-based Multi-Agent Systems Workshop, <b>AAAI 2026</b>."
      },
      {
        id: "graphreasoning",
        authors: "D. Herbst*, L. Karbevska*, <b>D. Kumar*</b>, A. Ahuja*, F. Nasrabadi*, F. Frasca",
        title: "Lost in Serialization: Invariance and Generalization of LLM Graph Reasoners",
        venue: "In GCLR Workshop, <b>AAAI 2026</b> &amp; GFM Workshop, <b>ICML 2026</b>.",
        pdf: "https://arxiv.org/abs/2511.10234"
      },
      {
        id: "socioeval",
        authors: "<b>D. Kumar</b>, I. Gupta, N. Birur, T. Baswa, S. Agarwal, P. Harshangi",
        title: "SocioEval: A Template-Based Framework for Evaluating Socioeconomic Status Bias in Foundation Models",
        venue: "In AI Governance Workshop (AIGOV), <b>AAAI 2026</b>.",
        pdf: "https://arxiv.org/abs/2604.02660"
      },
      {
        id: "multimodalredteaming",
        authors: "<b>D. Kumar*</b>, S. Jena*, N. Birur, T. Baswa, S. Agarwal, P. Harshangi",
        title: "Beyond Text: Multimodal Jailbreaking of Vision-Language and Audio Models through Perceptually-Aware Transformations",
        venue: "In Reliable ML from Unreliable Data Workshop, <b>NeurIPS 2025</b>.",
        pdf: "https://arxiv.org/abs/2510.20223"
      },
      {
        id: "cbrnllm",
        authors: "<b>D. Kumar</b>, N. Birur, T. Baswa, S. Agarwal, P. Harshangi",
        title: "Quantifying CBRN Risk in Frontier Models",
        venue: "In Reliable ML from Unreliable Data Workshop, <b>NeurIPS 2025</b>."
      },
      {
        id: "partisanbias",
        authors: "<b>D. Kumar*</b>, I. Gupta*, N. Birur, T. Baswa, S. Agarwal, P. Harshangi",
        title: "Beyond Western Politics: Cross-Cultural Benchmarks for Evaluating Partisan Associations in LLMs",
        venue: "In LLM Evaluation Workshop, <b>NeurIPS 2025</b>.",
        pdf: "https://arxiv.org/abs/2509.22711"
      },
      {
        id: "kumar2024sagert",
        authors: "A. Kumar*, <b>D. Kumar*</b>, J. Loya, N. Birur, T. Baswa, S. Agarwal, P. Harshangi",
        title: "SAGE-RT: Synthetic Alignment Data Generation for Safety Evaluation and Red Teaming",
        venue: "In Red Teaming GenAI Workshop, <b>NeurIPS 2024</b>.",
        pdf: "https://openreview.net/forum?id=ftHy6rA8LL"
      },
      {
        id: "kumar2024investigating",
        authors: "<b>D. Kumar*</b>, U. Jain*, S. Agarwal, P. Harshangi",
        title: "Investigating Implicit Bias in Large Language Models: A Large-Scale Study of Over 50 LLMs",
        venue: "In SafeGenAI Workshop, <b>NeurIPS 2024</b>.",
        pdf: "https://openreview.net/forum?id=tYDn5pGs5P"
      }
    ],
    preprint: [
      {
        authors: "N. Birur, <b>D. Kumar</b>, S. Agarwal, P. Harshangi",
        title: "JevBreak: Your Model, Their Decision",
        venue: "arXiv preprint, 2026.",
        pdf: "https://arxiv.org/abs/2611.03759"
      },
      {
        authors: "<b>D. Kumar</b>, R. HN, N. Birur, S. Agarwal, P. Harshangi",
        title: "The Agent Incident Registry: Toward Preventing Repeated AI Agent Failures",
        venue: "arXiv preprint, 2026.",
        pdf: "https://arxiv.org/abs/2609.11030"
      },
      {
        id: "kumar2025nfl",
        authors: "<b>D. Kumar</b>, N. Birur, T. Baswa, S. Agarwal, P. Harshangi",
        title: "No Free Lunch with Guardrails",
        venue: "arXiv preprint, 2025.",
        pdf: "https://arxiv.org/abs/2504.00441"
      },
      {
        id: "kumar2024vulnerabilities",
        authors: "<b>D. Kumar</b>, A. Kumar, S. Agarwal, P. Harshangi",
        title: "Increased LLM Vulnerabilities from Fine-tuning and Quantization",
        venue: "arXiv preprint, 2024.",
        pdf: "https://arxiv.org/abs/2404.04392"
      },
      {
        id: "birur2024vera",
        authors: "N. Birur, T. Baswa, <b>D. Kumar</b>, J. Loya, S. Agarwal, P. Harshangi",
        title: "VERA: Validation and Enhancement for Retrieval Augmented Systems",
        venue: "arXiv preprint, 2024.",
        pdf: "https://arxiv.org/abs/2409.15364"
      }
    ]
  },

  experience: [
    {
      org: "Anaconda",
      workId: "anaconda",
      role: "AI Research Engineer",
      location: "Remote, India",
      dates: "Aug 2026 – Present",
      bullets: [
        'Created and maintain the <a href="https://air.enkryptai.com/"><b>AI Agent Incident Registry</b></a>, a public database of <b>487 sourced real-world AI agent incidents</b> (2022–2026) to help prevent repeat failures (<a href="https://arxiv.org/abs/2609.11030">paper</a>).',
        "Built a <b>coding-agent red-teaming pipeline</b> that runs real CLI agents (Claude Code, Codex, Cursor) across framework–model pairs on prompt-injection, malicious-skill and malware-generation benchmarks in sandboxed Kubernetes trials."
      ]
    },
    {
      org: "Enkrypt AI (acquired by Anaconda)",
      workId: "enkrypt",
      role: "Founding ML Research Engineer & Lead AI Safety Researcher",
      location: "Remote, India",
      dates: "July 2023 – Aug 2026",
      bullets: [
        'Led <b>AI Red Team</b> initiatives and maintained Enkrypt’s public <a href="https://www.enkryptai.com/llm-safety-leaderboard"><b>LLM Safety Leaderboard</b></a> covering <b>300+ foundation models</b>, building automated adversarial-testing pipelines to surface jailbreak, bias, and CBRN-risk vulnerabilities at scale.',
        "Led developer-side PoCs for <b>Fortune-500 and enterprise customers</b> across finance, consulting, and cybersecurity, authoring custom integrations and automated red-teaming scripts that surfaced safety vulnerabilities with attack-success rates of <b>1–40%</b> across their LLM systems.",
        "Led <b>AI services delivery for Deloitte</b>, architecting agentic document-intelligence systems for fund administration: an <b>LPA Extractor</b> (Azure Document Intelligence + <b>hybrid vector search</b> + Azure OpenAI, shipped in both Python and .NET) and an Excel <b>formula-tracing agent</b> resolving waterfall calculations to leaf-level transactions with cell-level provenance, automating an audit workflow that took <b>4–6 hours per file</b> manually.",
        "Shipped production-grade <b>guardrails</b> achieving SOTA latency via <b>ONNX</b> and <b>Triton</b> inference servers, and architected privacy-preserving ML infrastructure: a <b>Differentially Private</b> finetuning framework (PEFT/SFT) and SecureLLM, leveraging <b>Homomorphic Encryption</b> for secure LLM deployment."
      ]
    },
    {
      org: "Indian Institute of Science",
      workId: "iisc",
      role: "Research Associate, Dr. Prathosh AP",
      location: "Bangalore, India",
      dates: "June 2022 – June 2023",
      bullets: [
        "Developed a novel approach to unlearning targeted features in <b>GAN models</b> through latent space perturbations and advanced <b>differential privacy</b> techniques, conducting comprehensive experiments across MNIST, CIFAR10, and CelebA datasets to evaluate model robustness, accuracy (FID), and privacy preservation.",
        "Engineered a <b>knowledge-distilled multilingual translation system</b> by developing a customized mBART architecture for Hindi–Kannada translation and redesigning IndicBART’s encoder with integrated <b>parts-of-speech (POS)</b> embedding layers to enhance linguistic representation and translation accuracy."
      ]
    },
    {
      org: "AIcrowd",
      workId: "aicrowd",
      role: "Intern",
      location: "Remote, Switzerland",
      dates: "Sep 2021 – Mar 2022",
      bullets: [
        "Developed comprehensive baselines for NLP and Computer Vision challenges utilizing advanced deep learning architectures including <b>LSTM, BERT, ALBERT</b>, and vision models (YOLO, Detectron), establishing performance benchmarks for educational ML competitions.",
        "Constructed challenging ML puzzles spanning image classification, segmentation, and sentiment analysis using <b>GANs and transformers</b>, facilitating skill development for students and professionals in the AI community."
      ]
    },
    {
      org: "FactMata (acquired by Cision)",
      workId: "factmata",
      role: "Machine Learning Engineer Intern",
      location: "Remote, London, UK",
      dates: "Nov 2021 – Dec 2021",
      bullets: [
        "Enhanced the <b>Information Nutritional Label</b> model by integrating cutting-edge algorithms and APIs, delivering more comprehensive and accurate information representation for content quality assessment.",
        "Implemented advanced <b>Back Translation</b> techniques including word/sentence translation and synonym augmentation to expand training datasets, significantly improving data augmentation accuracy and model efficiency."
      ]
    },
    {
      org: "HighRadius",
      workId: "highradius",
      role: "Intern",
      location: "Remote",
      dates: "Jun 2021 – Oct 2021",
      bullets: [
        "Engineered and deployed an <b>XGBoost</b>-based predictive modeling system for financial forecasting, achieving an MAE score of <b>0.19</b> in predicting client payment dates and significantly improving operational efficiency for financial planning.",
        "Developed and integrated Java-based web agents processing <b>10 remittances/min</b> into production, delivering a reliable, high-performance platform for automated financial transaction parsing and analysis."
      ]
    }
  ],

  education: [
    {
      org: "Narula Institute of Technology",
      workId: "narula",
      role: "Bachelor of Technology, Electronics and Communication Engineering",
      location: "Kolkata, India",
      dates: "August 2018 – June 2022",
      bullets: [
        "Cumulative Performance Index / CGPA: 8.78/10.0"
      ]
    }
  ],

  projects: [
    {
      title: "Temporal Dynamics of Safety in Diffusion Language Models",
      projectId: "temporal-diffusion-safety",
      role: "Independent Research (Ongoing)",
      location: "Remote",
      dates: "2026 – Present",
      bullets: [
        "Studying when safety fails during generation in <b>diffusion LMs</b> (Dream-7B, LLaDA), which write by iterative denoising rather than left to right, via step-wise logging of denoising states with <b>First Harmful Step</b> and <b>Irreversibility Index</b> metrics.",
        "Testing in-loop guardrails (step-wise risk scoring, mask-aware gating) against end-only filtering, and whether jailbreaks transfer between diffusion and autoregressive models."
      ]
    },
    {
      title: "Sophons: Agentic RAG Knowledge System",
      role: "Personal Project",
      location: "Remote",
      dates: "May 2024 – June 2024",
      bullets: [
        "Architected an end-to-end <b>agentic RAG (Retrieval-Augmented Generation)</b> pipeline over <b>multimodal</b> content (text, audio, video) ingested from Slack, Discord, and Teams, combining <b>Whisper</b> speech-to-text with <b>GPT-4o</b>-driven classification and summarization.",
        "Built the retrieval layer on the <b>Qdrant</b> vector database with <b>LlamaIndex</b> orchestration, serving topic-scoped conversational search across <b>GPT-4o</b> and <b>Claude 3 Sonnet</b> with every answer grounded in retrieved source citations."
      ]
    },
    {
      title: "SpeakerStream: Real-Time Video Speaker Diarization",
      projectId: "speaker-stream",
      role: "Freelance Engagement (Bounty)",
      location: "Remote",
      dates: "May 2023 – June 2023",
      bullets: [
        "Built a <b>real-time</b> pipeline that answers “who said what, and when” in live video, streaming audio through <b>FFmpeg</b> into <b>Whisper ASR</b> and <b>pyannote.audio</b> diarization in sync with the visual stream.",
        "Designed a <b>“Text as Ground Truth”</b> diarization method that anchors speaker turns to the transcript itself, removing the speaker-embedding database entirely and making the pipeline <b>stateless</b> and <b>JSON</b>-in, JSON-out."
      ]
    }
  ],

  opensource: [
    {
      title: "Contributor / Google Summer of Docs – Mentor",
      org: "NimbleEdge",
      workId: "nimbleedge",
      location: "Bangalore, India",
      dates: "May 2022 – November 2022",
      bullets: [
        "Implemented federated matrix reconstruction feature for recommendation systems to enhance hyper-personalization capabilities, and developed a comprehensive documentation website for Python APIs using Sphinx to improve developer onboarding and API accessibility.",
        'Collaborated with NimbleEdge’s Technical and Content teams as GSOD mentor to audit, develop, and publish technical documentation, tutorials, and case studies for <a href="https://github.com/NimbleEdge/EnvisEdge">EnvisEdge</a>, while organizing weekly community meetups to engage and onboard new contributors.'
      ]
    },
    {
      title: "Mentor",
      org: "OpenMined",
      workId: "openmined",
      location: "Remote",
      dates: "Oct 2020 – Jan 2021",
      bullets: [
        "Mentored participants in Secure and Private AI through structured Udacity coursework on <b>PySyft</b>, guiding technical learning and resolving implementation challenges to facilitate meaningful contributions to the OpenMined community.",
        "Maintained comprehensive progress tracking for mentees and participated in weekly synchronization meetings to evaluate development, provide targeted guidance, and ensure successful integration into the open-source ecosystem."
      ]
    }
  ],

  skills: [
    { label: "Languages", items: ["Python", "C/C++", "Golang", "JavaScript", "Java"] },
    { label: "Frameworks", items: ["PyTorch", "HuggingFace", "TensorFlow", "Sklearn", "LlamaIndex", "LangChain", "LangGraph", "FastAPI"] },
    { label: "Utilities", items: ["Git", "Docker", "Kubernetes", "ONNX", "Triton", "vLLM", "LaTeX", "Vim"] }
  ],

  misc: [
    "Reviewer for <b>ICLR 2024</b> (SET Workshop), <b>NeurIPS 2024 &amp; 2025</b> (Datasets &amp; Benchmarks) and <b>COLM 2025 &amp; 2026</b>.",
    "Presented three workshop papers in person at <b>AAAI-26</b> in Singapore, and our homomorphic-encryption work for LLMs at <b>AI-ML Systems 2023</b>.",
    "Took BlueDot Impact’s <b>Technical AI Safety</b> course (2026) and attended the <b>LOGML 2025</b> summer school on graph reasoning with LLMs."
  ]
};
