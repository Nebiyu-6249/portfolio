export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "github" | "site";
};

export type StatChip = { value: string; label: string };

export type CaseSection = { heading: string; body: string[] };

export type CaseStudy = {
  intro: string;
  sections: CaseSection[];
  // An honest note in his own voice: a limitation, a tradeoff, or a disclosure.
  honest?: { heading: string; body: string[] };
  // Which measured-metrics dataset to render on the case study page.
  metrics?: "uaeCopilot" | "fraud" | "spareRoom";
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  // Large card on the home page.
  featured: boolean;
  // Has a dedicated /projects/[slug] case study page.
  hasCaseStudy: boolean;
  status: { label: string; tone: "live" | "complete" | "internship" };
  tech: string[];
  links: ProjectLink[];
  // Card copy for the home page.
  summary: string;
  // Small preview chips on featured cards.
  preview?: StatChip[];
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "aibill",
    name: "AiBill",
    tagline:
      "A UAE business texts a description of what they sold on WhatsApp, and gets back a VAT-compliant, branded PDF invoice.",
    featured: true,
    hasCaseStudy: false,
    status: { label: "Live in production", tone: "live" },
    tech: [
      "Python",
      "WhatsApp Business API",
      "OpenAI",
      "PostgreSQL",
      "AWS (Ubuntu / Nginx)",
      "Fernet encryption",
    ],
    links: [
      {
        label: "Live walkthrough",
        href: "https://nomatech-ai-solutions.ae",
        kind: "live",
      },
    ],
    summary:
      "Multi-tenant, bilingual (English and Arabic) WhatsApp Business API assistant built on OpenAI, with tenant data in PostgreSQL (Alembic-migrated) under Fernet encryption, deployed on AWS with automated HTTPS renewal. Live in production and generating revenue right now for NomaTech clients: a 14-day free trial, then AED 99 per month.",
    preview: [
      { value: "Live", label: "in production" },
      { value: "AED 99", label: "per month" },
      { value: "EN / AR", label: "bilingual" },
    ],
  },
  {
    slug: "eduforge",
    name: "EduForge",
    tagline:
      "A faculty tool for AURAK: upload a syllabus, settle what it gets wrong, then draft quizzes and exams aligned to the course learning outcomes, with every answer key checked before a teacher can approve it.",
    featured: true,
    hasCaseStudy: true,
    status: { label: "Live prototype", tone: "live" },
    tech: [
      "FastAPI",
      "PostgreSQL + pgvector",
      "SQLAlchemy + Alembic",
      "React + Vite",
      "OpenAI-compatible LLM gateway",
      "Microsoft sign-in (MSAL)",
      "Blackboard Learn REST",
      "Vercel + Render",
    ],
    links: [
      { label: "Live prototype", href: "https://eduforge-aurak.vercel.app", kind: "live" },
      { label: "GitHub", href: "https://github.com/Nebiyu-6249/eduforge", kind: "github" },
    ],
    summary:
      "Reads AURAK syllabi from DOCX or PDF into a structured course record, flags contradictions for the teacher to settle, then drafts questions tied to a learning outcome and week. Numeric answers are recomputed in code and multiple-choice keys are re-solved blind before anything can be approved. Exports a student paper and a separate answer key.",
    preview: [
      { value: "4 / 4", label: "real AURAK syllabi parsed" },
      { value: "2 files", label: "paper + answer key" },
      { value: "WCAG AA", label: "axe-checked routes" },
    ],
    caseStudy: {
      intro:
        "Every term, faculty rebuild quizzes and exams by hand and check them against the syllabus by eye. EduForge, built as a student team project for AURAK, starts from the syllabus itself: it extracts a structured course record, makes the teacher settle anything that contradicts itself, and only then drafts assessment items tied to a specific learning outcome and week. Nothing reaches students until a teacher approves it.",
      sections: [
        {
          heading: "Syllabus in, a confirmed course record out",
          body: [
            "DOCX and PDF readers (python-docx and pdfplumber, with page-split tables stitched back together) feed a mapper for the AURAK syllabus template: header fields, learning outcomes, the assessment weight table and outcome matrix, the weekly plan, and the appendix programs.",
            "Thirteen validation rules raise \u201cThings to check\u201d. The teacher settles them, every edit is logged, and the result is confirmed as one locked version per course and term. If a core section is still empty after parsing, a model fills only that section, and the filled section raises its own flag that must be settled before locking.",
            "The acceptance tests run on real AURAK syllabi: CSCI 372, CSAI 351, CENG 411 and CENG 401 all pass.",
          ],
        },
        {
          heading: "Drafts that are checked, not trusted",
          body: [
            "Questions are generated only from the locked version, one versioned prompt per item type. Each draft then goes through checks: schema, a real learning outcome and week, numeric answers recomputed in code with a safe evaluator, multiple-choice questions re-solved by the model without seeing the key, an LLM judge scoring outcome alignment and Bloom level, and a duplicate check against the course's other drafts.",
            "A failed required check blocks approval until the item is edited. A low judge score only warns. Exports are always two files, a student question paper and a faculty answer key, as DOCX or PDF.",
          ],
        },
        {
          heading: "Built for teachers who have never seen it",
          body: [
            "The users are university teachers, many not technical, opening the tool with no training. Every screen has one main action, plain words replace the jargon (a CLO is a learning outcome, locking is \u201cConfirm syllabus for this term\u201d), and long jobs like writing a quiz keep running in the background.",
            "Accessibility is checked with axe-core against WCAG 2.1 AA on every route at desktop and phone widths, and the whole flow works from the keyboard alone.",
          ],
        },
        {
          heading: "Ready for the university's systems",
          body: [
            "Grading Assist and a Blackboard Learn integration (OAuth, course linking, pushing approved forms, pulling submissions, passing back confirmed grades only) are built but ship switched off until the university approves them. A mock Blackboard runs the whole loop for testing.",
          ],
        },
      ],
      honest: {
        heading: "A prototype on free hosting",
        body: [
          "The hosted prototype runs on free tiers, Vercel for the app and Render for the API and database, so the first request after a quiet spell can take about a minute while the server wakes. Grading and the Blackboard connection stay off until the university signs off on data protection and registers the integration.",
        ],
      },
    },
  },
  {
    slug: "spare-room",
    name: "Spare Room",
    tagline:
      "A Windows tool for developers about to run a stranger's take-home test: it shows what that code could reach on your laptop, then sets up a separate account in about 30 seconds so it runs away from your keys and wallets.",
    featured: true,
    hasCaseStudy: true,
    status: { label: "Live demo", tone: "live" },
    tech: [
      "Python 3.12 (standard library)",
      "Windows accounts + ACLs",
      "pytest",
      "Next.js static export",
      "Vercel",
    ],
    links: [
      { label: "Try it in the browser", href: "https://spare-room-demo.vercel.app", kind: "live" },
      { label: "GitHub", href: "https://github.com/Nebiyu-6249/spare-room", kind: "github" },
    ],
    summary:
      "Fake job interviews hand developers a repo to run, and the code runs as them. Spare Room scans what it could reach (SSH keys, cloud credentials, .env files, wallets, AI tool sign-ins), creates a standard interview account, and proves the difference by running the same harmless probe from both. Fully offline, no AI, no telemetry.",
    preview: [
      { value: "13 / 13", label: "fake secrets reachable before" },
      { value: "0 / 13", label: "reachable from the spare room" },
      { value: "29.6 s", label: "to set up the account" },
    ],
    caseStudy: {
      metrics: "spareRoom",
      intro:
        "Fake recruiters and \u201cfix this repo\u201d gigs ask developers to run code from a stranger, and that code runs with everything the developer can reach. Spare Room, built for the SafeSpace Hacks safety hackathon, shows what that code could reach right now, creates a separate standard Windows account in about 30 seconds, and proves the difference by running the same harmless probe from both accounts.",
      sections: [
        {
          heading: "What it does",
          body: [
            "scan lists what code running as you could reach, by category and path: SSH keys, AWS, Google Cloud and Azure credentials, npm and GitHub tokens, .env files on every fixed drive, crypto wallets, browser password stores, AI tool sign-ins, PowerShell history and editor settings. It never prints a secret value.",
            "setup creates a standard, non-admin account; you type its password in a Windows PowerShell window, so it never passes through the tool. Inside the new account, finish-setup turns on VS Code Workspace Trust, disables automatic tasks, sets npm ignore-scripts and turns off Claude Code hooks, then verify lists anything still reachable from there.",
          ],
        },
        {
          heading: "Measured on a real machine",
          body: [
            "On Windows 11 Home, the same probe against the same 13 fake secrets reached all 13 from the normal account and none of them from the interview account. setup created the account in 29.6 seconds.",
            "verify also found one .env file outside any account folder that every user could read, which is exactly the kind of leak a separate account cannot fix, so the tool says so. 25 of the 36 targets named in public attacker reports have a check, and every location cites the public report or official documentation it comes from.",
          ],
        },
        {
          heading: "Safe to try",
          body: [
            "The demo scans a fake laptop bundled inside the tool, so it needs no admin rights and touches none of your files or the network. The browser playground runs the tool's own rules, generated from the Python source, against sample stranger code. Releases ship with SHA-256 checksums because the exe is not code-signed.",
          ],
        },
      ],
      honest: {
        heading: "A separate account is not a virtual machine",
        body: [
          "Malware running with administrator rights, files every user can read, and a shared network can still be reached from the spare room. 11 of the 36 documented targets are not covered yet, it is Windows only for now, and settings like ignore-scripts stop code from running by itself but not once you run the project on purpose. The README spells out each of these.",
        ],
      },
    },
  },
  {
    slug: "uae-compliance-copilot",
    name: "UAE Compliance Copilot",
    tagline:
      "A RAG assistant for UAE VAT, corporate tax, and labour law that cites the exact article and page for every claim, and refuses rather than guesses when a question falls outside what it knows.",
    featured: true,
    hasCaseStudy: true,
    status: { label: "Complete, CI-gated eval", tone: "complete" },
    tech: [
      "FastAPI",
      "LangGraph",
      "PostgreSQL + pgvector",
      "BM25 hybrid retrieval",
      "Next.js",
      "Docker Compose",
      "GitHub Actions",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Nebiyu-6249/UAE-complience-copilot",
        kind: "github",
      },
    ],
    summary:
      "The evaluation and observability layer is the point, not the chat demo. A LangGraph state machine runs hybrid retrieval, reranking, a grounding check, and a faithfulness guardrail that verifies every citation in code. Measured against a hand-written 70-question golden set, with a CI gate that fails the build on regression.",
    preview: [
      { value: "97.3%", label: "recall@k" },
      { value: "100%", label: "faithfulness pass" },
      { value: "0.0%", label: "hallucinated citations" },
    ],
    caseStudy: {
      intro:
        "A grounded chat UI is table stakes. Knowing whether the answers are actually correct is what makes a RAG system trustworthy in a regulatory domain, so the evaluation and observability layer is the point of this project, not the chat demo.",
      metrics: "uaeCopilot",
      sections: [
        {
          heading: "The pipeline",
          body: [
            "The architecture is a LangGraph state machine: analyze the question (single vs multi-part), run hybrid retrieval (vector search plus BM25, fused with reciprocal rank fusion), rerank, run a grounding check, generate a structured answer, then run a faithfulness guardrail that verifies every citation actually traces back to a retrieved chunk, in code, not just in the prompt.",
            "On a guardrail failure it regenerates once with a stricter prompt, then downgrades to low confidence rather than shipping an unverified claim.",
          ],
        },
        {
          heading: "How it was measured",
          body: [
            "Evaluated against a hand-written 70-question golden set: 56 in-corpus questions across VAT, corporate tax, and labour law, and 14 deliberately out-of-corpus to test refusal.",
            "A GitHub Actions CI gate re-runs the full eval on every relevant push and fails the build if any of these numbers regress past a set floor. The metrics below are not a one-time screenshot; they are checked on every change.",
          ],
        },
        {
          heading: "Runs offline, swaps in for production",
          body: [
            "The system runs fully offline by default with a deterministic fallback and no API key required, with Claude as the pluggable production LLM. Every external dependency swaps in through a config change, not a rewrite.",
          ],
        },
      ],
      honest: {
        heading: "About the corpus",
        body: [
          "The reference corpus is a transparently disclosed, faithful reconstruction of the real UAE instruments. It was built in a network-restricted environment that blocked the government sites directly, so it reproduces the real article numbers and thresholds rather than inventing anything, and the actual official sources are documented for anyone running it with network access.",
        ],
      },
    },
  },
  {
    slug: "fraud-detection",
    name: "Fraud Detection",
    tagline:
      "Real-time card-fraud detection on a genuinely imbalanced dataset (1 fraud in 578 transactions), streamed through a Kafka-compatible broker, scored in milliseconds, then handed to an AI agent that writes analyst-style case notes.",
    featured: true,
    hasCaseStudy: true,
    status: { label: "Complete, measured", tone: "complete" },
    tech: [
      "FastAPI",
      "PyTorch autoencoder",
      "Isolation Forest",
      "SHAP",
      "Redpanda (Kafka-compatible)",
      "PostgreSQL",
      "LangGraph + Claude",
      "Next.js",
      "Docker Compose",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Nebiyu-6249/fraud-detection",
        kind: "github",
      },
    ],
    summary:
      "Transactions stream through Redpanda; an autoencoder scores each in a few milliseconds with a SHAP explanation; a separate LangGraph agent then writes a structured case note on every medium or high-risk transaction, citing only real evidence. The scoring path never waits on the LLM.",
    preview: [
      { value: "0.64%", label: "false-positive rate" },
      { value: "69%", label: "recall" },
      { value: "2.4ms", label: "scoring latency" },
    ],
    caseStudy: {
      intro:
        "Transactions stream through Redpanda. An autoencoder anomaly model, trained only on normal transactions so it degrades gracefully to fraud patterns it has never seen, scores each one in a few milliseconds with a SHAP explanation attached. Results land in Postgres and a live dashboard.",
      metrics: "fraud",
      sections: [
        {
          heading: "The investigation agent",
          body: [
            "Every medium or high-risk transaction is picked up by a separate LangGraph agent worker. It pulls real account history, merchant risk data, and deterministic rule flags (amount vs rolling average, unusual hour, high-risk merchant category, card-testing pattern) before an LLM writes a structured case note that cites only that evidence.",
            "If the LLM call fails, a deterministic rule-based fallback takes over, so an outage never breaks the pipeline.",
          ],
        },
        {
          heading: "Scoring never waits on the LLM",
          body: [
            "Investigation runs as an independent consumer group, so its latency cannot touch live scoring latency. The scoring path stays fast no matter what the agent is doing.",
          ],
        },
        {
          heading: "How it was measured",
          body: [
            "Evaluated with a strict time-ordered train, threshold, and test split, not randomly shuffled, to avoid training on the future.",
            "A classical Isolation Forest is trained and kept in the same artifact, not as the primary scorer but as a fast tree-based SHAP surrogate explainer, since exact SHAP on the autoencoder would cost hundreds of forward passes per request.",
          ],
        },
      ],
      honest: {
        heading: "The honest ceiling",
        body: [
          "PR-AUC 0.164 is the real ceiling of unsupervised anomaly detection on this problem. A supervised model with labels would score far higher, around 0.8, but it has nothing to say about fraud patterns it has not seen and depends on labels that arrive weeks late from real chargebacks.",
          "Stating that tradeoff plainly is more useful than only showing the win.",
        ],
      },
    },
  },
  {
    slug: "parentpilot",
    name: "ParentPilot",
    tagline:
      "An AI homework coach that talks only to the parent: photograph the worksheet and get what is being taught, how the curriculum method differs from the one you learned, and five questions to ask in order.",
    featured: false,
    hasCaseStudy: false,
    status: { label: "Live · Nerdy AI Hackathon", tone: "live" },
    tech: ["Next.js 15", "OpenAI vision + TTS", "PostgreSQL + pgvector", "Prisma", "Zod"],
    links: [
      { label: "Live site", href: "https://parent-pilot-nu.vercel.app", kind: "live" },
      { label: "GitHub", href: "https://github.com/Nebiyu-6249/ParentPilot", kind: "github" },
    ],
    summary:
      "The answer sits behind a press-and-hold lock, and Live Mode coaches the parent when they give the answer away or use generic praise. The child never touches the device: the rule is enforced in the prompts, in a schema with no child account, and in a response shape with nowhere to put an answer. 291 deterministic checks run with no network.",
  },
  {
    slug: "nomatech-website",
    name: "NomaTech AI Solutions",
    tagline:
      "The production marketing site for the AI company he works for, designed, built, and deployed end to end, including the infrastructure behind it.",
    featured: false,
    hasCaseStudy: false,
    status: { label: "Live", tone: "live" },
    tech: ["Config-driven HTML / CSS / JS", "Netlify", "DNS + email infrastructure"],
    links: [
      { label: "Live site", href: "https://nomatech-ai-solutions.ae", kind: "live" },
    ],
    summary:
      "Config-driven, so a new AI product is added by editing one source-of-truth array with no layout changes. Full SEO package (Open Graph, schema.org structured data, sitemap, favicons). The deployment included a DNS migration onto Netlify DNS and Google Workspace email (MX, SPF, DMARC) for the domain.",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const caseStudySlugs = projects
  .filter((p) => p.hasCaseStudy)
  .map((p) => p.slug);
