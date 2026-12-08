// Site content

export const profile = {
  name: "Kai Wakura",
  email: "kai.wakura5@gmail.com",
  linkedin: "https://www.linkedin.com/in/kai-wakura/",
  github: "https://github.com/kaiwakura",
  headshot: "/headshot.jpg" as string | null,
  url: "https://kaiwakura.me",
  eyebrow: "Seattle, WA · Product, Data & Software",
  greeting: "Hi, I'm Kai.",
  // Use **text** for bold
  bio: "I study **Informatics and Political Science** at UW. I'm interested in **AI** and I enjoy both sides of building products. I like figuring out what **users** really need and then writing the **code** to make it happen. I'm excited to keep learning and take on new opportunities.",
};

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  meta?: string;
  summary: string;
  liveUrl?: string;
  codeUrl?: string;
  highlights: { title: string; text: string }[];
  problem?: string;
  builtTitle?: string;
  built: string[];
  stack: string[];
};

// Main project (use **text** for bold in "built")
export const projects: Project[] = [
  {
    slug: "gymschedulebot",
    title: "GymScheduleBot",
    meta: "Live · Dec 2026",
    summary:
      "A web app that plans a week of muscle-building workouts around your Google Calendar and adjusts when your week changes.",
    liveUrl: "https://gymschedulebot-3-0.onrender.com/",
    codeUrl: "https://github.com/kaiwakura/GymScheduleBot-3.0",
    highlights: [
      { title: "Built solo, then rebuilt", text: "Launched in October 2026, rebuilt as 3.0 in Nov–Dec 2026" },
      { title: "Calendar-first", text: "Plans only in open time around classes, shifts, and events" },
      { title: "200+ automated tests", text: "Run automatically on every push" },
    ],
    problem:
      "Most workout plans assume the same free time every week, so they fall apart once a week gets busy. I wanted a planner that starts from your schedule instead and adapts when it changes.",
    built: [
      "**Calendar-aware scheduling.** A custom scheduler places workouts only in open time and keeps at least 48 hours of recovery between sessions for the same muscles.",
      "**AI Coach.** Google Gemini turns plain-English requests into structured changes, while tested code makes every scheduling decision, so plans stay predictable.",
      "**Personalized plans.** Training frequency, workout length, and preferred times shape a research-based plan, and the app explains how each change affects your week.",
      "**Privacy-focused Google integration.** Starts with read-only access and asks for write access only when you sync, limited to a dedicated GymScheduleBot calendar.",
    ],
    stack: ["Python", "FastAPI", "Jinja2", "JavaScript", "HTML/CSS", "Gemini API", "Google Calendar API", "OAuth 2.0", "pytest", "GitHub Actions", "Render"],
  },
  {
    slug: "visalens",
    title: "VisaLens",
    subtitle: "Machine Learning-Powered Visa Sponsorship Analytics",
    summary:
      "A machine learning-powered platform that helps international students identify companies with visa sponsorship potential. VisaLens integrates millions of government records and uses XGBoost to predict future employer sponsorship activity, while providing international student employment history and personalized career compatibility insights.",
    highlights: [
      { title: "0.894 ROC-AUC", text: "XGBoost classifier, 0.836 PR-AUC on held-out FY2026 data" },
      { title: "7.47M LCA records", text: "391,000+ searchable employers from federal datasets" },
      { title: "132 automated tests", text: "Behind a responsive, explainable app" },
    ],
    builtTitle: "Technical highlights",
    built: [
      "Trained an **XGBoost classification model** achieving **0.894 ROC-AUC** and **0.836 PR-AUC** on held-out FY2026 data.",
      "Integrated federal government datasets covering over **391,000 searchable employers** and **7.47 million LCA records**.",
      "Implemented **SHAP-based prediction explanations** and personalized career compatibility scoring.",
      "Developed a responsive application supported by **132 automated tests**.",
    ],
    stack: ["Python", "Machine Learning", "XGBoost", "Scikit-learn", "Pandas", "SHAP", "Streamlit", "Data Engineering"],
  },
];

export type SmallProject = { title: string; date?: string; course?: string; repo?: string; badge?: string; summary: string; points: string[]; stack: string[] };

// Small project cards
export const smallProjects: SmallProject[] = [
  {
    title: "Is a UW Dorm Really That Expensive?",
    date: "November 2026",
    repo: "https://github.com/kaiwakura/uw-dorm-costs",
    summary:
      "I saw an Instagram post claiming UW has the most expensive dorms in the country, so I tested it. I compared UW Seattle with 500+ U.S. public universities using IPEDS, HUD rent, and CPI data to see whether the cost comes from Seattle's rent or from UW charging more.",
    points: [
      "UW's room charge ranks 2nd of 82 public R1 schools, and room and board grew 26% faster than inflation from 2014 to 2024",
      "Regression shows local rent explains about a third of dorm prices (R² = 0.36, 537 schools)",
    ],
    stack: ["Python", "pandas", "statsmodels", "seaborn"],
  },
  {
    title: "Weather and Visitation at Mount Rainier",
    date: "August 2026",
    course: "INFO 201 · Team of 3",
    repo: "https://github.com/kaiwakura/mount-rainier-weather",
    summary:
      "An INFO 201 team project asking whether weather at Paradise relates to monthly visits to Mount Rainier National Park in 2025, joining a year of hourly NWAC weather data with NPS visitor counts.",
    points: [
      "My part: cleaned and summarized the hourly weather data into monthly averages, built the weather charts, worked on the joined analysis, and outlined the presentation",
      "Visits peak June to August, rising with daily high temperature and falling as precipitation increases, while humidity shows no seasonal link",
    ],
    stack: ["R", "tidyverse", "ggplot2", "Quarto"],
  },
];

export type Job = { title: string; org?: string; logo?: string; when: string; bullets: string[] };

// Experience (use **text** for bold)
export const experience: Job[] = [
  {
    title: "Transportation Contracting Intern",
    org: "Seattle Department of Transportation",
    logo: "/sdot-logo.png",
    when: "Jun 2025 – Sep 2026",
    bullets: [
      "Designed a standardized contract request form that generates signature-ready PDFs, replacing inconsistent requests that slowed processing.",
      "Managed **300+** active consultant contracts and answered up to **50** contract inquiries a day.",
      "Onboarded and mentored 2 new interns on contract processes and City systems.",
    ],
  },
  {
    title: "Undergraduate Research Assistant",
    org: "UW Linguistics Fieldwork Lab",
    logo: "/uw-logo.png",
    when: "Apr 2025 – Sep 2025",
    bullets: [
      "Prepared pile-sort data from **32** participants on Panãra emotion words for a PhD researcher.",
      "Wrote R scripts to clean, analyze, and visualize how the emotion words were grouped.",
    ],
  },
  {
    title: "Website Designer Intern",
    org: "Asahi Electronics Lab. · Osaka, Japan",
    logo: "/asahi-logo.png",
    when: "Jun 2023 – Aug 2023",
    bullets: [
      "Updated the company website's layout and design with HTML and CSS.",
      "Translated website content into English for international customers.",
    ],
  },
  {
    title: "Leadership",
    when: "2021 – 2026",
    bullets: [
      "**President, Creative Hub.** Led a project-based student organization that brings together students from different skills and backgrounds to work on technical and creative projects, and oversaw all of its activities.",
      "**Student Senator, ASUW.** Debated and voted on policy affecting 36,000+ UW undergraduates.",
      "**Alumni Lead, Delta Tau Delta.** Ran quarterly events and outreach to 500+ alumni.",
      "**Event Coordinator, Come As You Are.** Led English-language summer events for 20+ children in Osaka.",
    ],
  },
];

export const education: { school: string; degree: string; logo?: string; when?: string; details?: string; coursework: string[] }[] = [
  {
    school: "University of Washington, Seattle",
    degree: "B.S. Informatics & B.A. Political Science",
    logo: "/uw-logo.png",
    coursework: [
      "Product & Information Systems Management",
      "Design Methods",
      "Research Methods",
      "Client-Side Development",
      "Data Programming",
      "Databases & Data Modeling",
      "Core Methods in Data Science",
      "Social Data Science Statistics",
    ],
  },
];

// Certificates (hidden when empty)
// Example: { name: "Google Project Management Certificate", issuer: "Coursera", when: "2027", url: "https://..." }
export const certificates: { name: string; issuer: string; when: string; url?: string }[] = [];

// Skills
export const skills = [
  { group: "Programming Languages", items: ["Python", "R", "SQL", "JavaScript", "HTML/CSS"] },
  { group: "Product & Business", items: ["Project management", "Process improvement", "Stakeholder management"] },
  { group: "Data & Research", items: ["Data analysis", "Data visualization", "Regression analysis", "Policy research"] },
  { group: "Languages", items: ["English (native)", "Japanese (native)"] },
];
