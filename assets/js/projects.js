// ============================================================================
//  PROJECTS.JS — PORTFOLIO DATA & CONTENT SOURCE OF TRUTH
//  Edit ONLY this file to add/update projects, skills, experience, or profile.
//  When you record a 5-10s MP4 clip, drop it in assets/videos/<id>.mp4 and
//  a still poster in assets/images/projects/<id>.webp, then set video/poster.
// ============================================================================

const PROFILE = {
  name: "Mohammed Israhar",
  shortMark: "ISRAHAR",
  role: "Data Analyst · Freelance",
  rolesTicker: [
    "Data Analyst · Freelance",
    "BI & Dashboard Architect",
    "Python & SQL Problem Solver",
    "AI & Automation Builder"
  ],
  tagline: "I turn raw, messy data into decisions that move businesses.",
  location: "Visakhapatnam, India",
  email: "mohdisrahar@gmail.com",
  github: "https://github.com/Mk9743900",
  linkedin: "https://www.linkedin.com/in/mohammed-israhar-694a7b1b0",
  resume: "assets/docs/resume.pdf",
  // Optional: drop your own licensed MP3 in assets/audio/bg-music.mp3 and set path below
  bgAudio: "",
  availability: "Available for freelance projects",
  replyTime: "I reply within 24 hours.",
  bio: "Data analyst with experience at Meesho, MFHIT Solutions, and Infosys. Before writing a single line of code, I ask: \"Does this actually help the business?\" Alongside analytics and BI dashboards, I build custom AI tools and automation systems.",
  backgroundNote: "Before switching to IT, I came from a mechanical engineering background (B.Tech) and worked as a designer in an MNC."
};

// Animated proof counters (all verified from experience & project metrics)
const IMPACT_COUNTERS = [
  {
    id: "rto-drop",
    type: "range",
    from: 23,
    to: 8,
    suffix: "%",
    label: "Meesho RTO Cut",
    detail: "Across 25,000+ monthly orders"
  },
  {
    id: "dashboards",
    type: "single",
    value: 25,
    suffix: "+",
    label: "Dashboards Built",
    detail: "Apache Superset, Power BI & Excel"
  },
  {
    id: "stakeholders",
    type: "single",
    value: 27,
    suffix: "",
    label: "Daily Stakeholders",
    detail: "Department & BU heads at Meesho"
  },
  {
    id: "orders",
    type: "single",
    value: 25000,
    suffix: "+",
    label: "Monthly Orders Analyzed",
    detail: "36% discrepancy drop (25K → 16K)"
  },
  {
    id: "roc-auc",
    type: "decimal",
    value: 0.817,
    decimals: 3,
    suffix: "",
    label: "Churn Model ROC-AUC",
    detail: "7,043 records · 79% accuracy"
  }
];

const EXPERIENCE = [
  {
    company: "Meesho",
    role: "Data Analyst — Future & Experiments",
    period: "Aug 2025 – Mar 2026",
    highlight: "23% → 8% RTO",
    summary: "Owned order-level logistics & margin analytics across 25,000+ monthly orders.",
    bullets: [
      "Cut return-to-origin (RTO) from 23% to 8% by isolating high-risk pin codes, SKUs, and dispatch patterns.",
      "Built 25+ live dashboards in Apache Superset and Excel used daily by a 27-member team and BU heads.",
      "Reduced monthly order data discrepancies by 36% (25K → 16K) via systematic SQL cleaning and root-cause analysis.",
      "Flagged 22 unprofitable SKUs through margin and dispatch-loss analysis to eliminate dead inventory."
    ]
  },
  {
    company: "MFHIT Solutions",
    role: "Data Analyst",
    period: "Nov 2023 – Nov 2024",
    highlight: "7 Fintech Clients",
    summary: "Delivered daily executive fintech dashboards on 10–15 lakh row datasets.",
    bullets: [
      "Shipped 2–5 daily dashboards for 7 international fintech clients tracking disbursals, interest, repayments, and defaults.",
      "Built end-to-end SQL cleaning, discrepancy detection, and research pipelines across 10–15 lakh row tables."
    ]
  },
  {
    company: "Infosys",
    role: "System Engineer",
    period: "Jun 2022 – Dec 2022",
    highlight: "API Automation",
    summary: "Engineered automated test workflows and resolved critical production issues.",
    bullets: [
      "Built automated API test scripts, supported regression cycles, and resolved production defects."
    ]
  }
];

const SERVICES = [
  {
    number: "01",
    title: "BI Dashboards & Reporting",
    tools: "Power BI · Apache Superset · Tableau · Excel",
    description: "Decision-ready dashboards that stakeholders actually open every morning—tracking KPIs, margins, churn, and operations without manual spreadsheet chaos.",
    deliverables: ["Executive KPI & cohort views", "Automated data refresh", "Clean data modeling"]
  },
  {
    number: "02",
    title: "Data Analysis & Deep Dives",
    tools: "Python · SQL · BigQuery · Pandas",
    description: "Find out why metrics are leaking—like high RTO pin codes, silent churn drivers, or unprofitable SKUs—and turn messy tables into clear next moves.",
    deliverables: ["Root-cause & funnel audits", "SQL cleaning & discrepancy fixes", "Churn / risk modeling"]
  },
  {
    number: "03",
    title: "Automation & Custom AI Tools",
    tools: "Python · LLMs · Whisper · MediaPipe",
    description: "Custom internal tools, LLM workflows, and desktop/media automations that shave hours off repetitive ops and content pipelines.",
    deliverables: ["AI workflow & prompt tools", "Voice / vision / media pipelines", "API & script automation"]
  }
];

// Confirmed skills only.
// TODO (Mohammed): Confirm before showing any of: R, Bash, Spark, dbt, TensorFlow, BERT, Docker, Airflow
const SKILLS = {
  "Languages": ["Python", "SQL", "MySQL"],
  "Data": ["Pandas", "NumPy", "BigQuery", "Excel", "Google Sheets"],
  "Visualisation / BI": ["Power BI", "Apache Superset", "Tableau", "Metabase", "Plotly", "Matplotlib", "Seaborn"],
  "ML & Forecasting": ["Scikit-learn", "XGBoost", "Prophet"],
  "Tools & AI": ["Git", "Jupyter", "VS Code", "Claude Code"]
};

// ============================================================================
//  PROJECTS ARRAY
//  Schema:
//  { id, featured, showcase?, title, category, problem, solution, outcome,
//    highlight, tags[], github, githubLabel?, demo, image, poster, video,
//    status?, year }
// ============================================================================
const PROJECTS = [
  {
    id: "jarvis",
    featured: true,
    showcase: true,
    title: "J.A.R.V.I.S. — Personal AI Voice Assistant",
    category: "AI & Automation",
    problem: "Switching between mouse, keyboard, monitors, email, calendar, and offline tools creates constant friction during deep engineering work.",
    solution: "Built a Windows desktop AI assistant featuring a custom \"Hey Jarvis\" wake word, voice + face recognition, MediaPipe hand-gesture controls (move windows across monitors, volume knob, mouse mode), local music playback, Gmail/Calendar/LinkedIn integrations, an Ollama offline backup brain, and an Iron-Man-style holographic dashboard with a startup greeting.",
    outcome: "Hands-free desktop command center combining wake-word voice AI, computer-vision gestures, and hybrid cloud/offline LLM routing.",
    highlight: "Voice + Face + Gesture HUD",
    tags: ["Python", "faster-whisper", "openWakeWord", "MediaPipe", "OpenCV", "Ollama", "Claude", "JS"],
    github: "",
    githubLabel: "Private repo · Demo video placeholder",
    demo: "",
    image: "",
    // Drop your 5-10s Windows screen recording here and set video/poster below:
    // video: "assets/videos/jarvis.mp4",
    // poster: "assets/images/projects/jarvis.webp",
    poster: "",
    video: "",
    status: "Flagship",
    year: "2026"
  },
  {
    id: "telco-churn",
    featured: true,
    title: "Telco Customer Churn Prediction",
    category: "Machine Learning",
    problem: "Telecom subscription teams lacked an early-warning model to spot high-risk accounts before revenue churned.",
    solution: "Trained and tuned a Random Forest classifier on 7,043 customer records with class-weight balancing, cleaned 11 corrupted entries, and engineered tenure, contract, and charge features.",
    outcome: "79% accuracy and 0.817 ROC-AUC with transparent feature-importance drivers for retention offers.",
    highlight: "0.817 ROC-AUC · 79% Acc",
    tags: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Seaborn"],
    github: "https://github.com/Mk9743900/telco-churn-prediction",
    demo: "",
    image: "",
    // TODO: "assets/images/projects/telco-churn.webp" & "assets/videos/telco-churn.mp4"
    poster: "",
    video: "",
    year: "2024"
  },
  {
    id: "sql-social-media",
    featured: true,
    title: "SQL Social Media Analysis",
    category: "Data Analysis",
    problem: "Raw relational user and interaction tables offered no clear visibility into retention cohorts or top-performing content.",
    solution: "Designed multi-table analytical SQL queries using joins, CTEs, subqueries, and window aggregations to profile user activity and engagement velocity.",
    outcome: "Surfaced actionable engagement segments and power-user behavior straight from raw relational schemas.",
    highlight: "Relational Engagement Engine",
    tags: ["SQL", "Data Modeling", "Joins", "Subqueries", "Aggregations"],
    github: "https://github.com/Mk9743900/SQL-Social_media_Project",
    demo: "",
    image: "",
    poster: "",
    video: "",
    year: "2024"
  },
  {
    id: "ai-clip-tool",
    featured: false,
    title: "AI Clip Tool",
    category: "AI & Automation",
    problem: "Turning long-form video recordings into punchy vertical short clips with accurate captions takes hours of manual scrubbing and editing.",
    solution: "Built an automated pipeline using faster-whisper for word-level transcription, LLM scoring to isolate high-signal moments, and FFmpeg to crop and burn vertical captions.",
    outcome: "Converts long videos into ready-to-post vertical shorts with synced captions in minutes.",
    highlight: "Auto-Moments + Captions",
    tags: ["Python", "FFmpeg", "Whisper"],
    github: "",
    githubLabel: "Under review · In progress",
    demo: "",
    image: "",
    // TODO: "assets/images/projects/ai-clip-tool.webp" & "assets/videos/ai-clip-tool.mp4"
    poster: "",
    video: "",
    status: "Under Review",
    year: "2026"
  },
  {
    id: "ai-prompt-generator",
    featured: false,
    title: "AI Prompt Generator",
    category: "AI & Automation",
    problem: "Users routinely get weak LLM outputs because they either start from vague prompts or don't know how to debug broken ones.",
    solution: "Shipped a live Gemini API web app with two dedicated modes: Builder (crafts structured prompts from role, tone, and format) and Fixer (diagnoses and upgrades failing prompts).",
    outcome: "Live dual-mode prompt engineering tool deployed on GitHub Pages.",
    highlight: "Live · Builder + Fixer",
    tags: ["JavaScript", "Gemini API", "HTML", "CSS", "Prompt Engineering"],
    github: "https://github.com/Mk9743900/prompt-generator",
    demo: "https://mk9743900.github.io/prompt-generator/",
    image: "",
    // TODO: "assets/images/projects/ai-prompt-generator.webp" & "assets/videos/ai-prompt-generator.mp4"
    poster: "",
    video: "",
    year: "2025"
  },
  {
    id: "zomato-eda",
    featured: false,
    title: "Zomato Data Analysis",
    category: "Data Analysis",
    problem: "Restaurant listings across cities lacked clear benchmarks connecting cuisine types, pricing tiers, and customer ratings.",
    solution: "Performed end-to-end exploratory data analysis in Python—cleaning inconsistent fields and plotting distributions across locations, price brackets, and rating clusters.",
    outcome: "Identified key drivers behind high restaurant ratings and competitive city-level pricing.",
    highlight: "City-Level Pricing EDA",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    github: "https://github.com/Mk9743900/Zomato_Data_analysis",
    demo: "",
    image: "",
    // TODO: "assets/images/projects/zomato-eda.webp" & "assets/videos/zomato-eda.mp4"
    poster: "",
    video: "",
    year: "2024"
  },
  {
    id: "js-projects",
    featured: false,
    title: "JavaScript Projects Collection",
    category: "Web & Interactive",
    problem: "Analytics engineers often struggle to ship interactive, browser-native frontends for their models and tools.",
    solution: "Built a suite of interactive JavaScript apps focused on clean DOM architecture, async API integration, and responsive UI state.",
    outcome: "Strengthened frontend engineering to ship self-contained interactive tools like AI Prompt Generator.",
    highlight: "DOM · APIs · Interactive UI",
    tags: ["JavaScript", "HTML", "CSS", "DOM", "APIs"],
    github: "https://github.com/Mk9743900/JavaScript-Projects",
    demo: "",
    image: "",
    poster: "",
    video: "",
    year: "2024"
  },
  {
    id: "llm-stock-picker",
    featured: false,
    title: "LLM Stock Picker (NSE / BSE)",
    category: "AI & Automation",
    problem: "Retail analysis of Indian equities requires piecing together scattered financial filings, fundamentals, and price context manually.",
    solution: "Designing an LLM-assisted research pipeline for Indian stocks (NSE/BSE) built entirely on free market and fundamental data sources.",
    outcome: "Currently in active development—synthesizing free NSE/BSE signals into structured screening briefs.",
    highlight: "NSE / BSE · Free Data",
    tags: ["Python", "LLM", "NSE/BSE", "Data Pipelines"],
    github: "",
    githubLabel: "In progress · Coming soon",
    demo: "",
    image: "",
    poster: "",
    video: "",
    status: "In Progress",
    year: "In progress"
  }
];
