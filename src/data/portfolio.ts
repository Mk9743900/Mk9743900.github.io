export type ProjectCategory =
  | 'AI & Automation'
  | 'Machine Learning'
  | 'Data Analysis'
  | 'Web & Interactive';

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  tagline: string;
  metricBadge: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  statusNote?: string;
  featured?: boolean;
  visualTheme: 'dark' | 'light' | 'crimson' | 'slate';
  image: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  highlight: string;
  summary: string;
  bullets: string[];
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
}

export interface PlaygroundItem {
  index: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  slug?: string;
}

export const PROFILE = {
  brandWordmark: 'ISRAHAR',
  fullName: 'Mohammed Israhar',
  role: 'Data Analyst & AI Builder',
  location: 'Visakhapatnam, India',
  availability: 'Available for freelance projects & full-time Data Analyst roles',
  heroBio:
    'Data analyst with production impact at Meesho, MFHIT Solutions, and Infosys—turning raw, messy data into decisions that move businesses.',
  introStatement:
    'Before writing a single line of code, I ask: "Does this actually help the business?" Alongside BI dashboards and SQL/Python analytics, I ship custom AI tools and automation systems.',
  originNote:
    'Before switching to IT, I came from a mechanical engineering background (B.Tech) and worked as a designer in an MNC—which is why I obsess over both structural rigor and visual clarity.',
  footerTagline: 'Turning raw, messy data into decisions that move businesses.',
  email: 'mohdisrahar@gmail.com',
  github: 'https://github.com/Mk9743900',
  linkedin: 'https://www.linkedin.com/in/mohammed-israhar-694a7b1b0',
  resumeUrl: 'https://mk9743900.github.io/assets/docs/resume.pdf',
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    subtitle: 'Data Analysis & Deep Dives',
    description:
      'I dive into raw tables and root causes—isolating why metrics leak, like high RTO pin codes, silent churn drivers, or unprofitable SKUs.',
    bullets: ['Root-cause & funnel audits', 'SQL cleaning & discrepancy fixes', 'Churn & risk modeling'],
  },
  {
    number: '02',
    title: 'DESIGN',
    subtitle: 'BI Dashboards & Reporting',
    description:
      'Decision-ready dashboards in Power BI, Apache Superset, and Tableau that stakeholders actually open every morning without spreadsheet chaos.',
    bullets: ['Executive KPI & cohort views', 'Automated data refresh', 'Clean data modeling'],
  },
  {
    number: '03',
    title: 'DELIVER',
    subtitle: 'Automation & Custom AI Tools',
    description:
      'Custom internal tools, LLM workflows, and voice/vision pipelines that shave hours off repetitive operations and content workflows.',
    bullets: ['AI workflow & prompt tools', 'Voice / vision / media pipelines', 'API & script automation'],
  },
];

export const METRICS: MetricItem[] = [
  {
    value: '23% → 8%',
    label: 'Meesho RTO Cut',
    detail: 'Across 25,000+ monthly orders via pin code & SKU risk isolation',
  },
  {
    value: '25+',
    label: 'Live Dashboards',
    detail: 'Built in Apache Superset, Power BI & Excel for daily ops',
  },
  {
    value: '27',
    label: 'Daily Stakeholders',
    detail: 'Department & BU heads relying on morning KPI views',
  },
  {
    value: '0.817',
    label: 'Churn ROC-AUC',
    detail: '7,043 telecom records modeled with 79% prediction accuracy',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Meesho',
    role: 'Data Analyst — Future & Experiments',
    period: 'Aug 2025 – Mar 2026',
    highlight: '23% → 8% RTO',
    summary: 'Owned order-level logistics & margin analytics across 25,000+ monthly orders.',
    bullets: [
      'Cut return-to-origin (RTO) from 23% to 8% by isolating high-risk pin codes, SKUs, and dispatch patterns.',
      'Built 25+ live dashboards in Apache Superset and Excel used daily by a 27-member team and BU heads.',
      'Reduced monthly order data discrepancies by 36% (25K → 16K) via systematic SQL cleaning and root-cause analysis.',
      'Flagged 22 unprofitable SKUs through margin and dispatch-loss analysis to eliminate dead inventory.',
    ],
  },
  {
    company: 'MFHIT Solutions',
    role: 'Data Analyst',
    period: 'Nov 2023 – Nov 2024',
    highlight: '7 Fintech Clients',
    summary: 'Delivered daily executive fintech dashboards on 10–15 lakh row datasets.',
    bullets: [
      'Shipped 2–5 daily dashboards for 7 international fintech clients tracking disbursals, interest, repayments, and defaults.',
      'Built end-to-end SQL cleaning, discrepancy detection, and research pipelines across 10–15 lakh row tables.',
    ],
  },
  {
    company: 'Infosys',
    role: 'System Engineer',
    period: 'Jun 2022 – Dec 2022',
    highlight: 'API Automation',
    summary: 'Engineered automated test workflows and resolved critical production issues.',
    bullets: [
      'Built automated API test scripts, supported regression cycles, and resolved production defects.',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'buddy-for-mac',
    title: 'Buddy for Mac',
    category: 'AI & Automation',
    year: '2026',
    tagline: 'Private On-Device AI & Claude Tracker in the MacBook Notch',
    metricBadge: 'Apple Silicon · Local & Offline AI',
    summary:
      'MacBook notch app combining a private on-device AI assistant with a real-time Claude usage tracker—zero account required, works offline after setup.',
    problem:
      'Running out of Claude usage mid-fix without warning breaks engineering flow, while existing MacBook notch apps only handle music or file drops.',
    solution:
      'Built a native macOS 26+ (Apple Silicon) notch app featuring Buddy—a private local AI that runs directly on-device alongside a live Claude usage tracker.',
    outcome:
      'Shipped as a solo indie product with full on-device privacy, offline capability, and instant notch-level visibility.',
    stack: ['Swift', 'macOS', 'Apple Silicon', 'Local LLM', 'Claude API'],
    statusNote: 'Indie Product · Apple Silicon (macOS 26+)',
    featured: true,
    visualTheme: 'crimson',
    image: '/images/case-buddy.png',
  },
  {
    slug: 'jarvis-ai-assistant',
    title: 'J.A.R.V.I.S.',
    category: 'AI & Automation',
    year: '2026',
    tagline: 'Voice + Face + Gesture Desktop Command Center',
    metricBadge: 'Hybrid Cloud & Offline LLM',
    summary:
      'Windows desktop AI assistant combining wake-word voice recognition, MediaPipe hand-gesture controls, and hybrid Claude/Ollama routing.',
    problem:
      'Switching between mouse, keyboard, monitors, email, calendar, and offline tools creates constant friction during deep engineering work.',
    solution:
      'Built a Windows desktop AI assistant featuring a custom "Hey Jarvis" wake word, voice + face recognition, MediaPipe hand-gesture controls (move windows across monitors, volume knob, mouse mode), local music playback, Gmail/Calendar/LinkedIn integrations, an Ollama offline backup brain, and a holographic dashboard.',
    outcome:
      'Hands-free desktop command center combining wake-word voice AI, computer-vision gestures, and hybrid cloud/offline LLM routing.',
    stack: ['Python', 'faster-whisper', 'openWakeWord', 'MediaPipe', 'OpenCV', 'Ollama', 'Claude', 'JS'],
    statusNote: 'Private Repository · Active Lab Build',
    featured: true,
    visualTheme: 'dark',
    image: '/images/case-jarvis.jpg',
  },
  {
    slug: 'telco-customer-churn',
    title: 'Telco Customer Churn',
    category: 'Machine Learning',
    year: '2024',
    tagline: 'Predictive Retention Modeling',
    metricBadge: '0.817 ROC-AUC · 79% Acc',
    summary:
      'Random Forest churn classifier trained on 7,043 customer records with class-weight balancing and feature-importance drivers.',
    problem:
      'Telecom subscription teams lacked an early-warning model to spot high-risk accounts before revenue churned.',
    solution:
      'Trained and tuned a Random Forest classifier on 7,043 customer records with class-weight balancing, cleaned 11 corrupted entries, and engineered tenure, contract, and charge features.',
    outcome:
      'Achieved 79% accuracy and 0.817 ROC-AUC with transparent feature-importance drivers for targeted retention offers.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Seaborn'],
    repoUrl: 'https://github.com/Mk9743900/telco-churn-prediction',
    featured: true,
    visualTheme: 'light',
    image: '/images/case-churn.jpg',
  },
  {
    slug: 'sql-social-media-analysis',
    title: 'SQL Social Media',
    category: 'Data Analysis',
    year: '2024',
    tagline: 'Relational Engagement Engine',
    metricBadge: 'Multi-Table CTEs & Windowing',
    summary:
      'Multi-table analytical SQL queries profiling user retention cohorts, power-user behavior, and engagement velocity.',
    problem:
      'Raw relational user and interaction tables offered no clear visibility into retention cohorts or top-performing content.',
    solution:
      'Designed multi-table analytical SQL queries using joins, CTEs, subqueries, and window aggregations to profile user activity and engagement velocity.',
    outcome:
      'Surfaced actionable engagement segments and power-user behavior straight from raw relational schemas.',
    stack: ['SQL', 'Data Modeling', 'Joins', 'Subqueries', 'Aggregations'],
    repoUrl: 'https://github.com/Mk9743900/SQL-Social_media_Project',
    featured: true,
    visualTheme: 'slate',
    image: '/images/case-sql.jpg',
  },
  {
    slug: 'ai-clip-tool',
    title: 'AI Clip Tool',
    category: 'AI & Automation',
    year: '2026',
    tagline: 'Auto-Moments + Vertical Captions',
    metricBadge: 'Whisper + FFmpeg Pipeline',
    summary:
      'Automated video pipeline using faster-whisper transcription, LLM moment scoring, and FFmpeg vertical cropping.',
    problem:
      'Turning long-form video recordings into punchy vertical short clips with accurate captions takes hours of manual scrubbing and editing.',
    solution:
      'Built an automated pipeline using faster-whisper for word-level transcription, LLM scoring to isolate high-signal moments, and FFmpeg to crop and burn vertical captions.',
    outcome:
      'Converts long videos into ready-to-post vertical shorts with synced captions in minutes.',
    stack: ['Python', 'FFmpeg', 'Whisper'],
    statusNote: 'Under Review · In Progress',
    featured: true,
    visualTheme: 'crimson',
    image: '/images/case-clip.jpg',
  },
  {
    slug: 'ai-prompt-generator',
    title: 'AI Prompt Generator',
    category: 'AI & Automation',
    year: '2025',
    tagline: 'Live Dual-Mode Prompt Studio',
    metricBadge: 'Live · Builder + Fixer',
    summary:
      'Live Gemini API web app featuring a structured Prompt Builder and a diagnostic Prompt Fixer.',
    problem:
      'Users routinely get weak LLM outputs because they either start from vague prompts or do not know how to debug broken ones.',
    solution:
      'Shipped a live Gemini API web app with two dedicated modes: Builder (crafts structured prompts from role, tone, and format) and Fixer (diagnoses and upgrades failing prompts).',
    outcome:
      'Live dual-mode prompt engineering tool deployed and accessible on GitHub Pages.',
    stack: ['JavaScript', 'Gemini API', 'HTML', 'CSS', 'Prompt Engineering'],
    repoUrl: 'https://github.com/Mk9743900/prompt-generator',
    liveUrl: 'https://mk9743900.github.io/prompt-generator/',
    featured: true,
    visualTheme: 'dark',
    image: '/images/case-prompt.jpg',
  },
  {
    slug: 'zomato-data-analysis',
    title: 'Zomato EDA',
    category: 'Data Analysis',
    year: '2024',
    tagline: 'City-Level Pricing & Rating EDA',
    metricBadge: 'End-to-End Python EDA',
    summary:
      'Exploratory data analysis uncovering how cuisine types, price brackets, and location drive restaurant ratings.',
    problem:
      'Restaurant listings across cities lacked clear benchmarks connecting cuisine types, pricing tiers, and customer ratings.',
    solution:
      'Performed end-to-end exploratory data analysis in Python—cleaning inconsistent fields and plotting distributions across locations, price brackets, and rating clusters.',
    outcome:
      'Identified key drivers behind high restaurant ratings and competitive city-level pricing.',
    stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    repoUrl: 'https://github.com/Mk9743900/Zomato_Data_analysis',
    featured: false,
    visualTheme: 'light',
    image: '/images/case-zomato.jpg',
  },
  {
    slug: 'javascript-projects',
    title: 'JS Apps Suite',
    category: 'Web & Interactive',
    year: '2024',
    tagline: 'DOM · APIs · Interactive UI',
    metricBadge: 'Browser-Native Tools',
    summary:
      'Collection of interactive JavaScript applications focused on clean DOM architecture, async APIs, and responsive state.',
    problem:
      'Analytics engineers often struggle to ship interactive, browser-native frontends for their models and tools.',
    solution:
      'Built a suite of interactive JavaScript apps focused on clean DOM architecture, async API integration, and responsive UI state.',
    outcome:
      'Strengthened frontend engineering to ship self-contained interactive tools like AI Prompt Generator.',
    stack: ['JavaScript', 'HTML', 'CSS', 'DOM', 'APIs'],
    repoUrl: 'https://github.com/Mk9743900/JavaScript-Projects',
    featured: false,
    visualTheme: 'slate',
    image: '/images/play-04.jpg',
  },
  {
    slug: 'llm-stock-picker',
    title: 'LLM Stock Picker',
    category: 'AI & Automation',
    year: '2026',
    tagline: 'NSE / BSE Free-Data Screening',
    metricBadge: 'In Progress · Indian Equities',
    summary:
      'LLM-assisted research pipeline synthesizing free NSE/BSE market and fundamental data into structured screening briefs.',
    problem:
      'Retail analysis of Indian equities requires piecing together scattered financial filings, fundamentals, and price context manually.',
    solution:
      'Designing an LLM-assisted research pipeline for Indian stocks (NSE/BSE) built entirely on free market and fundamental data sources.',
    outcome:
      'Currently in active development—synthesizing free NSE/BSE signals into structured screening briefs.',
    stack: ['Python', 'LLM', 'NSE/BSE', 'Data Pipelines'],
    statusNote: 'In Progress · Coming Soon',
    featured: false,
    visualTheme: 'dark',
    image: '/images/play-02.jpg',
  },
];

export const PLAYGROUND_ITEMS: PlaygroundItem[] = [
  {
    index: '01',
    title: 'J.A.R.V.I.S. HUD & Gesture Lab',
    tag: 'Voice + MediaPipe',
    description: 'Wake-word detection, monitor window throwing, and offline Ollama fallback.',
    image: '/images/play-01.jpg',
    slug: 'jarvis-ai-assistant',
  },
  {
    index: '02',
    title: 'Prompt Builder & Fixer',
    tag: 'Live Web Tool',
    description: 'Dual-mode Gemini prompt engineering studio hosted on GitHub Pages.',
    image: '/images/play-02.jpg',
    slug: 'ai-prompt-generator',
  },
  {
    index: '03',
    title: 'Meesho RTO Root-Cause Engine',
    tag: 'Production Impact',
    description: 'Isolated pin-code & SKU dispatch patterns to cut RTO from 23% down to 8%.',
    image: '/images/play-03.jpg',
  },
  {
    index: '04',
    title: 'AI Vertical Clip Pipeline',
    tag: 'Whisper + FFmpeg',
    description: 'Word-level transcription + LLM moment scoring + burned vertical captions.',
    image: '/images/case-clip.jpg',
    slug: 'ai-clip-tool',
  },
  {
    index: '05',
    title: 'NSE / BSE Equity Screener',
    tag: 'In Progress',
    description: 'Synthesizing free Indian market fundamentals into structured LLM briefs.',
    image: '/images/play-04.jpg',
    slug: 'llm-stock-picker',
  },
  {
    index: '06',
    title: 'Interactive JS Utilities',
    tag: 'DOM & APIs',
    description: 'Self-contained browser tools built without heavy framework overhead.',
    image: '/images/case-prompt.jpg',
    slug: 'javascript-projects',
  },
];

export const SKILLS_MATRIX = [
  { group: 'Languages', items: ['Python', 'SQL', 'MySQL', 'JavaScript'] },
  { group: 'Data & Warehousing', items: ['Pandas', 'NumPy', 'BigQuery', 'Excel', 'Google Sheets'] },
  { group: 'BI & Visualisation', items: ['Apache Superset', 'Power BI', 'Tableau', 'Metabase', 'Plotly', 'Matplotlib', 'Seaborn'] },
  { group: 'ML & Forecasting', items: ['Scikit-learn', 'XGBoost', 'Prophet'] },
  { group: 'AI & Tooling', items: ['Claude Code', 'Ollama', 'faster-whisper', 'MediaPipe', 'Git', 'Jupyter', 'VS Code'] },
];
