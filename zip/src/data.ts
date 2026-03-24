import { Zap, Brain, BarChart, Bot, Rocket } from 'lucide-react';

export interface Resource {
  l: string;
  u: string;
}

export interface Task {
  id: string;
  title: string;
  desc: string;
  tip: string;
  url: string;
  badge: boolean;
  dur: string;
  resources?: Resource[];
}

export interface Phase {
  id: number;
  label: string;
  title: string;
  weeks: string;
  color: string;
  icon: any;
  tag: string | null;
  goal: string;
  tasks: Task[];
}

export const PHASES: Phase[] = [
  {
    id: 0,
    label: "Quick Start",
    title: "5 Free Google Courses",
    weeks: "This Weekend",
    color: "#7C3AED",
    icon: Zap,
    tag: "START HERE",
    goal: "70 minutes total. 3 Google badges. Do these this weekend before Week 1 — recruiters see them instantly on LinkedIn.",
    tasks: [
      { id: "0a", title: "Intro to Generative AI", desc: "30 mins · Free Google badge · Foundational vocabulary every recruiter assumes you have.", tip: "Go to skills.google/course_templates/536 — sign in with Google, watch the video, pass the quiz, claim badge. 30 mins flat.", url: "https://www.skills.google/course_templates/536", badge: true, dur: "30 mins" },
      { id: "0b", title: "Intro to Large Language Models", desc: "10 mins · Free Google badge · Understand what powers Gemini, ChatGPT & Claude.", tip: "The shortest course on the list — only 10 minutes! Go to skills.google/course_templates/539. Do it right after Course 1.", url: "https://www.skills.google/course_templates/539", badge: true, dur: "10 mins" },
      { id: "0c", title: "Intro to Responsible AI", desc: "30 mins · Free Google badge · Directly feeds into Phase 3 Red Teaming module.", tip: "Go to skills.google/course_templates/554. Doing it now gives you context that makes Phase 3 much easier.", url: "https://www.skills.google/course_templates/554", badge: true, dur: "30 mins" },
      { id: "0d", title: "GenAI Bootcamp by Google", desc: "Live event · Free · Register now, attend when sessions run.", tip: "Go to cloudonair.withgoogle.com/gen-ai-bootcamp and register. Sessions are live and interactive — great for networking too.", url: "https://cloudonair.withgoogle.com/gen-ai-bootcamp", badge: false, dur: "Live" },
      { id: "0e", title: "Google AI Essentials", desc: "~15 hrs · Already in your Phase 1 plan — start it after courses 1–3.", tip: "This is your main Phase 1 certification. Go to skills.google/paths/2336. Courses 1–3 are the warm-up for this.", url: "https://www.skills.google/paths/2336", badge: true, dur: "~15 hrs", resources: [{ l: "Enrol on Coursera", u: "https://www.coursera.org/specializations/ai-essentials-google" }, { l: "Free on Google Skills", u: "https://www.skills.google/paths/2336" }] },
    ]
  },
  {
    id: 1,
    label: "Phase 1",
    title: "AI-Fluent Business Foundation",
    weeks: "Weeks 1–6",
    color: "#1A56DB",
    icon: Brain,
    tag: null,
    goal: "Get the certifications Google recruiters look for to verify non-tech candidates.",
    tasks: [
      { id: "1a", title: "Google AI Essentials (Coursera)", desc: "15 hrs · Gen AI basics, ethics, productivity. Your quick win.", tip: "Free 7-day Coursera trial available. Complete Module 1 today — it's only 90 mins.", url: "https://www.coursera.org/specializations/ai-essentials-google", badge: false, dur: "15 hrs", resources: [{ l: "Enrol on Coursera", u: "https://www.coursera.org/specializations/ai-essentials-google" }, { l: "Free on Google Skills", u: "https://www.skills.google/paths/2336" }, { l: "Intro to Gen AI (quick badge)", u: "https://www.skills.google/course_templates/536" }] },
      { id: "1b", title: "Google AI Professional Certificate", desc: "Vibe Coding + AI data analysis. The 2026 heavy hitter.", tip: "Focus on the Gemini API labs — these directly demonstrate hands-on skill to recruiters.", url: "https://www.coursera.org/professional-certificates/google-ai", badge: false, dur: "6 months" },
      { id: "1c", title: "Advanced Prompt Engineering", desc: "Chain-of-Thought & Few-Shot prompting. Your primary technical skill.", tip: "Build a personal 'prompt library' as you learn. This becomes a portfolio artifact.", url: "https://www.coursera.org/specializations/prompting-essentials-google", badge: false, dur: "3 weeks", resources: [{ l: "Google Prompting Essentials", u: "https://www.coursera.org/specializations/prompting-essentials-google" }, { l: "Practice in AI Studio (free)", u: "https://aistudio.google.com" }] },
      { id: "1d", title: "Set Up Google Cloud Free Tier", desc: "$300 in free credits. Essential for Phase 2 & 3.", tip: "Takes 10 mins. Go to cloud.google.com/free. Do it now — you'll need it in Week 7.", url: "https://cloud.google.com/free", badge: false, dur: "10 mins" },
      { id: "1e", title: "Start Weekly LinkedIn Posts", desc: "One AI insight per week. Recruiters actively search for this.", tip: "Post #1: 'I'm starting a 24-week AI upskilling journey.' Accountability + visibility, Day 1.", url: "https://www.linkedin.com", badge: false, dur: "Ongoing" },
    ]
  },
  {
    id: 2,
    label: "Phase 2",
    title: "The Modern Data Bridge",
    weeks: "Weeks 7–14",
    color: "#059669",
    icon: BarChart,
    tag: null,
    goal: "Learn the language of data. You can't manage AI if you can't talk to the data it uses.",
    tasks: [
      { id: "2a", title: "SQL & Google BigQuery", desc: "Pull, filter, and analyse data. BigQuery ML = AI with SQL commands.", tip: "Start with free 'Learn SQL' on Kaggle. Then move to BigQuery sandbox — free up to 1TB/month.", url: "https://www.kaggle.com/learn/intro-to-sql", badge: false, dur: "4 weeks", resources: [{ l: "Kaggle — Intro to SQL", u: "https://www.kaggle.com/learn/intro-to-sql" }, { l: "Kaggle — Advanced SQL", u: "https://www.kaggle.com/learn/advanced-sql" }, { l: "BigQuery Documentation", u: "https://cloud.google.com/bigquery/docs" }] },
      { id: "2b", title: "BigQuery ML Project", desc: "Run your first AI model using only SQL commands.", tip: "Use a public FMCG sales dataset to build a demand prediction model. No Python needed.", url: "https://cloud.google.com/bigquery/docs/create-machine-learning-model", badge: false, dur: "2 weeks", resources: [{ l: "BigQuery ML Tutorial", u: "https://cloud.google.com/bigquery/docs/create-machine-learning-model" }, { l: "BigQuery ML Intro", u: "https://cloud.google.com/bigquery/docs/bqml-introduction" }] },
      { id: "2c", title: "BI: Google Looker or Tableau", desc: "Visualise data. Your B.Com strength is explaining WHY a number matters.", tip: "Tableau Public is free. Build a dashboard using India FMCG retail data from Kaggle.", url: "https://public.tableau.com", badge: false, dur: "2 weeks", resources: [{ l: "Tableau Public (free)", u: "https://public.tableau.com" }, { l: "Google Looker Studio (free)", u: "https://lookerstudio.google.com" }, { l: "Kaggle FMCG Datasets", u: "https://www.kaggle.com/datasets" }] },
      { id: "2d", title: "Python Basics — Pandas & NumPy", desc: "Just enough to clean a messy spreadsheet. Not trying to be a developer.", tip: "Complete the 5-hour 'Python for Data Analysis' on Kaggle. That is all you need for now.", url: "https://www.kaggle.com/learn/python", badge: false, dur: "2 weeks", resources: [{ l: "Kaggle — Python Course", u: "https://www.kaggle.com/learn/python" }, { l: "Kaggle — Pandas Course", u: "https://www.kaggle.com/learn/pandas" }] },
    ]
  },
  {
    id: 3,
    label: "Phase 3",
    title: "The Google Cloud Agent Stack",
    weeks: "Weeks 15–20",
    color: "#D97706",
    icon: Bot,
    tag: null,
    goal: "Master Google's specific 2026 AI tools. These are what recruiters will test you on.",
    tasks: [
      { id: "3a", title: "Vertex AI Agent Builder", desc: "Build agents that perform real tasks — not just chat.", tip: "Google has free codelabs for Agent Builder. Start with the 'Customer Service Agent' codelab.", url: "https://cloud.google.com/products/agent-builder", badge: false, dur: "2 weeks", resources: [{ l: "Vertex AI Agent Builder", u: "https://cloud.google.com/products/agent-builder" }, { l: "Codelab — Build AI Agents", u: "https://codelabs.developers.google.com/devsite/codelabs/building-ai-agents-vertexai" }, { l: "Vertex AI Docs", u: "https://cloud.google.com/vertex-ai" }] },
      { id: "3b", title: "Grounding & RAG", desc: "Connect Gemini to a company's Knowledge Base so it doesn't hallucinate.", tip: "The single most-requested enterprise AI skill in 2026. Master it and you'll stand out in every interview.", url: "https://cloud.google.com/vertex-ai/generative-ai/docs/rag-overview", badge: false, dur: "2 weeks", resources: [{ l: "Vertex AI RAG Engine Overview", u: "https://cloud.google.com/vertex-ai/generative-ai/docs/rag-overview" }, { l: "Codelab — RAG with Vertex AI", u: "https://codelabs.developers.google.com/vertexai-gws-agents" }] },
      { id: "3c", title: "Responsible AI & Red Teaming", desc: "Systematically test your AI tools for bias and failure modes.", tip: "You did 'Intro to Responsible AI' in Quick Start — now go deeper with the full Skills Boost path.", url: "https://www.cloudskillsboost.google/paths/118", badge: false, dur: "1 week", resources: [{ l: "Intro to Responsible AI (free badge!)", u: "https://www.skills.google/course_templates/554" }, { l: "Google Cloud Skills Boost Path", u: "https://www.cloudskillsboost.google/paths/118" }, { l: "Google AI Principles", u: "https://ai.google/responsibility/principles" }] },
      { id: "3d", title: "GenAI Bootcamp (live sessions)", desc: "Attend the live Google GenAI Bootcamp — registered in Quick Start.", tip: "Sessions cover Vertex AI and agent-building in depth. Post your learnings on LinkedIn — free visibility.", url: "https://cloudonair.withgoogle.com/gen-ai-bootcamp", badge: false, dur: "Ongoing" },
      { id: "3e", title: "Begin Portfolio Project 1 (Week 16+)", desc: "FMCG Analyst Agent — start building during Phase 3, not after.", tip: "Overlap is intentional. Building while learning makes technical concepts stick 3x faster.", url: "https://www.kaggle.com/search?q=fmcg+india", badge: false, dur: "2 weeks", resources: [{ l: "Kaggle FMCG India Datasets", u: "https://www.kaggle.com/search?q=fmcg+india" }, { l: "Vertex AI Agent Engine", u: "https://cloud.google.com/vertex-ai/generative-ai/docs/agent-engine/overview" }] },
    ]
  },
  {
    id: 4,
    label: "Phase 4",
    title: "Portfolio & Networking",
    weeks: "Weeks 21–24",
    color: "#DB2777",
    icon: Rocket,
    tag: null,
    goal: "Prove you can do the work. Three portfolio projects + the Bengaluru strategy.",
    tasks: [
      { id: "4a", title: "Project 1: FMCG Analyst Agent", desc: "Predicts which stores will run out of stock. Targets Google's retail/CPG clients.", tip: "Use publicly available FMCG datasets from Kaggle. Speaks directly to HUL, ITC, Nestlé — all Google Cloud clients.", url: "https://www.kaggle.com/datasets", badge: false, dur: "2 weeks", resources: [{ l: "Kaggle FMCG & Retail Datasets", u: "https://www.kaggle.com/datasets" }, { l: "Vertex AI Agent Engine", u: "https://cloud.google.com/vertex-ai/generative-ai/docs/agent-engine/overview" }] },
      { id: "4b", title: "Project 2: Marketing Brain Agent", desc: "Personalised ad copy for different Indian regions. Multilingual AI.", tip: "Use Gemini's multilingual capabilities to generate copy in Hindi, Kannada, Tamil, and English.", url: "https://ai.google.dev", badge: false, dur: "1 week", resources: [{ l: "Gemini API", u: "https://ai.google.dev" }, { l: "Google AI Studio (test free)", u: "https://aistudio.google.com" }] },
      { id: "4c", title: "Project 3: B.Com Tutor Agent", desc: "Grounded in accounting principles. Demonstrates RAG + domain expertise.", tip: "Ground it in ICAI study materials. No engineer can replicate this. It is your moat.", url: "https://icai.org/post/study-material", badge: false, dur: "1 week", resources: [{ l: "ICAI Study Materials", u: "https://icai.org/post/study-material" }, { l: "Vertex AI Vector Search", u: "https://cloud.google.com/vertex-ai/docs/vector-search/overview" }] },
      { id: "4d", title: "PromptWars Hackathon — Bengaluru", desc: "Meet Google Cloud Customer Success + Solutions managers. They hire B.Com grads.", tip: "Prepare a 60-second pitch: your background, what you built, the role you're targeting. Practice 10 times.", url: "https://developers.google.com/events", badge: false, dur: "1 day" },
      { id: "4e", title: "Mock Interviews & Applications", desc: "STAR method answers referencing your three projects. Apply to 10 targeted roles.", tip: "Target: Customer Success Manager (AI), Solutions Consultant, Business Analyst (AI/ML). Apply Accenture + TCS first.", url: "https://careers.google.com", badge: false, dur: "Ongoing", resources: [{ l: "Google Careers", u: "https://careers.google.com" }, { l: "LinkedIn Jobs AI India", u: "https://www.linkedin.com/jobs/search/?keywords=AI+Customer+Success+India" }] },
    ]
  }
];
