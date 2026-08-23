// ─────────────────────────────────────────────
//  EDIT THIS FILE to personalize your portfolio
// ─────────────────────────────────────────────

export const personal = {
  initials: "SB",
  name: "Stephanie Bernades",
  role: "Backend-Focused Software Engineer",
  location: "New York City",
  university: "Hunter College, CUNY",
  tagline: "Computer Science student building cloud-native systems, event-driven data pipelines, and full-stack applications.",
  bio1: "I build backend systems designed for environments where reliability isn't optional — serverless event-driven pipelines, cloud infrastructure automation, and data layers that handle real financial workloads. I placed 1st at a Deutsche Bank hackathon building a credit score POC with predictive analytics, and I care about systems that are correct, auditable, and built to scale beyond the prototype.",
  bio2: "My strengths are Python, AWS, backend and API development, and turning complex operational workflows into testable, maintainable software. Through internships, coursework, and personal projects, I have worked with React, Next.js, TypeScript, PostgreSQL, Docker, CI/CD, and infrastructure as code.",
  photo: "/profile.jpg",
  github: "https://github.com/StephB-97",
  linkedin: "https://www.linkedin.com/in/stephanie-bernades/",
  resume: "/Resume-Stephanie-Bernades-Intern2027.pdf",
  email: "sbernades1011@gmail.com",
  stats: [
    { value: "3", label: "Engineering Roles" },
    { value: "2",  label: "Cloud Native Projects" },
    { value: "Dec 2027",  label: "Expected Graduation" },
  ],
};

export const education = {
  school: "Hunter College, CUNY",
  degree: "Bachelor of Arts, Computer Science",
  location: "New York City, NY",
  dates: "Expected: December 2027",
  coursework: "Data Structures & Algorithms · Database Management · Practical Web Development (MERN, Docker, CI/CD)",
};

export const experience = [
  {
    role: "Software Engineering Intern, Revenue Operations",
    company: "Progyny, Inc.",
    location: "New York City, NY",
    dates: "Jun 2026 – August 2026",
    bullets: [
      "Reverse-engineered a daily encrypted eligibility pipeline on Airflow, AWS S3, and Salesforce, then authored a stakeholder-reviewed spec for its event-driven Dagster migration, covering idempotency, retries, file ordering, security, and monitoring.",
      "Translated the architecture into 10+ Jira stories with dependencies, acceptance criteria, and failure scenarios, enabling cross-functional engineers to continue without repeating discovery.",
      "Built a reusable Python/Dagster foundation in an enterprise monorepo with 6 environment-configurable controls and reusable S3 resources; validated against 800+ automated tests, CI/security checks, and a successful development deployment.",
      "Implemented a Dagster asset and sensor for latest-file detection and stale-run prevention, plus secure in-memory PGP decryption, CSV parsing, and validation of 3 required fields, establishing a protected ingestion path without persisting decrypted data.",
    ],
  },
  {
    role: "Software Engineering Intern, Technology Development",
    company: "Tradeweb Markets LLC (ICD)",
    location: "New York City, NY",
    dates: "Jun 2025 – Aug 2025",
    bullets: [
      "Architected a serverless validation engine using AWS Lambda and EventBridge to automate financial cross-checks on live settlement data, reducing manual data quality issues by 68%.",
      "Engineered a full-stack React/Python Admin Console backed by PostgreSQL and AWS RDS, eliminating direct database access for staff and strengthening data governance.",
      "Integrated Liquibase into Pulumi IaC for auditable schema versioning on Amazon Aurora, enforced via GitHub Actions CI/CD.",
    ],
  },
  {
    role: "Front End Apprentice",
    company: "Bassaar",
    location: "Ciudad de Panamá, Panama",
    dates: "Jun 2023 – Aug 2023",
    bullets: [
      "Built React components from Figma designs and integrated RESTful APIs, syncing views with live backend financial records.",
    ],
  },
];

type Certification = {
  name: string;
  issuer: string;
  date: string;
};

export const certifications: Certification[] = [
  
];

export const projects = [
  {
    title: "Portfolio Management Dashboard",
    desc: "Full-stack investment platform with real-time market data, AI-powered news sentiment analysis (VADER NLP), event-driven portfolio intelligence across 5 financial event categories, and Modern Portfolio Theory optimization. Persistent user data on AWS DynamoDB with Firebase auth.",
    tags: ["Python", "Streamlit", "AWS DynamoDB", "Firebase", "VADER NLP", "SciPy", "yFinance", "Plotly"],
    liveDemo: "https://portfolio-management-dashboard.streamlit.app",
    github: "https://github.com/StephB-97/Portfolio-Management-Dashboard",
  },
  {
    title: "PawPals",
    desc: "Pet social discovery platform with swipe-based and map-based matching, AI-generated pet profiles, and community events. Built with a Next.js frontend, FastAPI AI microservice, PostgreSQL + PostGIS for geospatial queries, and Redis caching — containerized with Docker and deployed on Vercel + AWS.",
    tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "OpenAI API", "Docker", "Redis", "Mapbox"],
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
  {
    title: "Real-Time Market Data Pipeline",
    status: "Coming Soon",
    desc: "A scaled-down simulation of real-time market data infrastructure used across institutional trading and risk systems. It ingests live tick data, aggregates OHLC price bars with windowed stream processing, and distributes updates to a live dashboard while preserving idempotency and fault tolerance. Built to explore event-driven ingestion, exactly-once processing, and resilient consumers at a smaller scale.",
    tags: ["Kafka", "Java", "Kafka Streams", "TimescaleDB", "WebSockets", "React"],
    liveDemo: "",
    github: "",
  },
];

export const skills = [
  {
    category: "Systems & Backend",
    items: "Python · Node.js · FastAPI · REST APIs · Event-Driven Architecture"
  },
  {
    category: "Cloud Infrastructure",
    items: "AWS (Lambda · DynamoDB · RDS · EventBridge) · Docker · Pulumi · GitHub Actions · Vercel"
  },
  {
    category: "Data & Intelligence",
    items: "PostgreSQL · PostGIS · Redis · MongoDB · Pandas · VADER NLP · SciPy (MPT)"
  },
  {
    category: "Frontend & Visualization",
    items: "React · Next.js · TypeScript · Tailwind CSS · Plotly · Streamlit"
  },
  {
    category: "Languages",
    items: "Python · TypeScript · JavaScript (ES6) · SQL · C++ · HTML/CSS"
  },
];
