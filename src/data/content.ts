// ─────────────────────────────────────────────
//  EDIT THIS FILE to personalize your portfolio
// ─────────────────────────────────────────────

export const personal = {
  initials: "SB",
  name: "Stephanie Bernades",
  role: "Backend-Focused Software Engineer",
  location: "New York City",
  university: "Hunter College, CUNY",
  tagline: "Computer Science student building data pipelines, cloud infrastructure, and backend APIs.",
  bio1: "I'm a Computer Science student at Hunter College with two software engineering internships. At Progyny, I planned a healthcare data pipeline's migration to Dagster and built its first asset and job. At Tradeweb, I proposed a data-quality console and helped build its Python API, database changelogs, and cloud infrastructure from an empty repository.",
  bio2: "I work mainly in Python and AWS, and I care about software that is tested, traceable, and easy for the next engineer to pick up. I also won 1st place at the 2024 Deutsche Bank Hackathon, where I built the Streamlit frontend for a credit-score proof of concept. Before my internships, I taught technology to grades 1–8 in English and Spanish.",
  photo: "/profile.jpg",
  github: "https://github.com/StephB-97",
  linkedin: "https://www.linkedin.com/in/stephanie-bernades/",
  resume: "/Resume-Stephanie-Bernades-Intern2027.pdf",
  email: "sbernades1011@gmail.com",
  stats: [
    { value: "2", label: "Software Engineering Internships" },
    { value: "1st Place", label: "Deutsche Bank Hackathon 2024" },
    { value: "Dec 2027", label: "Expected Graduation" },
  ],
};

export const education = {
  school: "Hunter College – The City University of New York",
  degree: "Bachelor of Arts in Computer Science",
  location: "New York City, NY",
  dates: "Expected Dec 2027",
  coursework: "Data Structures · Databases · Matrix Algebra · Cloud Computing · LLM Foundations & AI Safety · Operating Systems · CS Theory · Web Development",
};

export const experience = [
  {
    role: "Software Engineering Intern",
    company: "Progyny",
    location: "New York City, NY",
    dates: "Jun 2026 – Aug 2026",
    tech: "Python, Dagster, Apache Airflow, AWS (S3, ECR), Pydantic, pytest, GitHub Actions",
    bullets: [
      "Translated an existing daily healthcare data pipeline into a Dagster migration specification, adding new reliability features, including error handling and prevention of stale-file and duplicate file processing; refined through team design reviews and scoped into 10 implementation stories with a senior engineer.",
      "Extended existing AWS S3 configuration code in a shared Python monorepo with environment-specific settings, enabling the pipeline to run unchanged across DEV and PROD, and deployed it to DEV through CI/CD with QA verification.",
      "Developed the pipeline’s first Dagster asset and job with typed configuration, file-traceability metadata and six automated tests, refining it through code review and delivering a working foundation for the remaining migration work.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Tradeweb",
    location: "New York City, NY",
    dates: "Jun 2025 – Aug 2025",
    tech: "Python, AWS Lambda, Liquibase, Pulumi",
    bullets: [
      "Investigated a transaction workflow where data errors required manual database corrections, identifying human error as the main cause, and authored an architecture proposal for a data-quality console that lets staff resolve flagged records without direct database access.",
      "Built the console’s codebase from an empty repository in collaboration with the team, developing a code-reviewed Python AWS Lambda API and Liquibase changelogs to version schema changes and manage database permissions, creating a controlled, auditable data layer.",
      "Provisioned the console’s initial cloud infrastructure with Pulumi, leaving the database, architecture, and API in place for the next phase of data ingestion and testing.",
    ],
  },
  {
    role: "Technology Teacher",
    company: "Explorers Christian Academy",
    location: "Panama City, Panama",
    dates: "Jan 2021 – Dec 2021",
    tech: "",
    bullets: [
      "Taught Cambridge CS curriculum, grades 1–8, in English and Spanish.",
    ],
  },
];

export const awards = [
  {
    title: "1st place, Deutsche Bank Hackathon 2024",
    desc: "Built the Streamlit frontend for a credit-score proof of concept backed by a teammate-built ML model; placed 1st of 5 teams.",
  },
];

type Certification = {
  name: string;
  issuer: string;
  date: string;
};

export const certifications: Certification[] = [
  
];

type Project = {
  title: string;
  status?: string;
  desc: string;
  tags: string[];
  liveDemo: string;
  github: string;
};

export const projects: Project[] = [
  {
    title: "Portfolio Management Dashboard",
    desc: "Personal project, Summer 2024. A Streamlit investment dashboard with real-time market data, rule-based sentiment analysis using VADER NLP across 5 financial categories, and a SciPy-based Modern Portfolio Theory optimizer, backed by AWS DynamoDB and Firebase.",
    tags: ["Python", "Streamlit", "AWS DynamoDB", "Firebase", "VADER NLP", "SciPy", "yFinance", "Plotly"],
    liveDemo: "https://portfolio-management-dashboard.streamlit.app",
    github: "https://github.com/StephB-97/Portfolio-Management-Dashboard",
  },
  {
    title: "PawPals Web Application",
    desc: "Class project, Spring 2025. A dog playdate web app built by a four-person team. I built the backend API routes: TypeScript and Next.js CRUD endpoints for owner and pet profiles, a Clerk authentication webhook, and Prisma and Redis client integration.",
    tags: ["TypeScript", "Next.js", "Clerk", "Prisma", "Redis"],
    liveDemo: "https://paw-pals-app.vercel.app",
    github: "https://github.com/StephB-97/PawPals-App",
  },
  {
    title: "Rentals App",
    desc: "Full-stack rental property platform where users can browse, create, edit, and delete listings with image uploads. Features user authentication, session management, server-side form validation, and a RESTful MVC architecture built with Node.js and Express.",
    tags: ["Node.js", "Express", "MongoDB", "EJS", "Cloudinary", "Bootstrap"],
    liveDemo: "https://rentals-app-tzkl.onrender.com/",
    github: "https://github.com/StephB-97/Rentals-App",
  },
];

export const skills = [
  {
    category: "Languages (proficient)",
    items: "Python · C++",
  },
  {
    category: "Languages (familiar)",
    items: "HTML · CSS · JavaScript · TypeScript · SQL · Java",
  },
  {
    category: "Cloud & DevOps",
    items: "AWS (S3 · Lambda) · Docker · GitHub Actions · CI/CD",
  },
  {
    category: "Tools",
    items: "Git · GitHub · Jira",
  },
  {
    category: "Spoken Languages",
    items: "English (native level) · Spanish (native)",
  },
];
