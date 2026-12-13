export interface InternshipDomainDetail {
  id: string;
  domain: string;
  title: string;
  duration: string;
  problemStatement: string;
  sprintStructure: string;
  reviewCadence: string;
  deliverables: string[];
  stack: string[];
  courseSlug: string;
}

export interface SprintWeek {
  week: string;
  title: string;
  summary: string;
  output: string;
}

export interface RubricCriterion {
  parameter: string;
  weight: string;
  percent: number;
  details: string;
}

export interface InternshipFaqItem {
  question: string;
  answer: string;
}

export const INTERNSHIP_DOMAIN_DETAILS: InternshipDomainDetail[] = [
  {
    id: "dom-web",
    domain: "Full-Stack Web",
    title: "Full-Stack Web & Frontend Engineering Internship",
    duration: "4–6 Weeks Applied Sprint",
    problemStatement:
      "Build a multi-view SaaS workspace and customer portal with responsive Tailwind layouts, client-side state, and authenticated REST API flows.",
    sprintStructure:
      "Week 1 UI Architecture -> Week 2 API & State -> Week 3 Responsive QA -> Week 4 Production Demo",
    reviewCadence: "Twice-weekly Git PR reviews & accessibility checks",
    deliverables: [
      "Responsive React / Angular SPA deployed with clean Git history",
      "Reusable form validation, error states, and REST integration",
      "Final architecture walkthrough presented to senior mentor",
    ],
    stack: ["HTML5 & CSS3", "JavaScript ES6+", "React.js", "Angular", "Git"],
    courseSlug: "full-stack-web-development",
  },
  {
    id: "dom-java",
    domain: "Java & Spring Boot",
    title: "Enterprise Java & Spring Boot Backend Internship",
    duration: "4–6 Weeks Applied Sprint",
    problemStatement:
      "Architect a layered order and inventory microservice handling DTO validation, role-based access, exception mapping, and MySQL persistence.",
    sprintStructure:
      "Week 1 ER & JPA Entities -> Week 2 Service Layer -> Week 3 JUnit & Security -> Week 4 Capstone Defense",
    reviewCadence: "Architecture walkthroughs & JUnit coverage audits",
    deliverables: [
      "RESTful Spring Boot API with Swagger/Postman collection",
      "Normalized MySQL schema with Spring Data JPA repositories",
      "JUnit 5 service tests & global exception handler",
    ],
    stack: ["Core Java", "Spring Boot", "Spring Data JPA", "MySQL", "JUnit 5"],
    courseSlug: "oops-and-enterprise-java",
  },
  {
    id: "dom-python",
    domain: "Python & Data Analytics",
    title: "Python, Power BI & Tableau Analytics Internship",
    duration: "4 Weeks Applied Sprint",
    problemStatement:
      "Clean raw multi-source retail datasets in Python/Pandas, model a star schema, and deliver executive KPI dashboards with DAX time intelligence.",
    sprintStructure:
      "Week 1 Data Cleaning -> Week 2 Star Schema & DAX -> Week 3 Tableau Story -> Week 4 Executive Pitch",
    reviewCadence: "Weekly DAX formula audits & executive storytelling reviews",
    deliverables: [
      "Automated Pandas EDA & anomaly-detection Python notebook",
      "Interactive Power BI executive suite with row-level security",
      "Multi-sheet Tableau dashboard with business recommendations",
    ],
    stack: ["Python", "Pandas", "Power BI & DAX", "Tableau", "SQL"],
    courseSlug: "python-and-bi-analytics-suite",
  },
  {
    id: "dom-android",
    domain: "Android Mobile",
    title: "Native Android App Development Internship",
    duration: "4–6 Weeks Applied Sprint",
    problemStatement:
      "Develop an offline-first mobile productivity application using Jetpack MVVM, Room local persistence, Retrofit sync, and Material components.",
    sprintStructure:
      "Week 1 Material UI -> Week 2 MVVM & Room -> Week 3 Retrofit Sync -> Week 4 Signed AAB Release",
    reviewCadence: "Screen-by-screen Material UI & lifecycle memory reviews",
    deliverables: [
      "Multi-screen Kotlin/Java app with ViewModel & LiveData",
      "Offline Room SQLite database synced via Retrofit REST",
      "Signed release AAB package & Play Console checklist",
    ],
    stack: ["Kotlin / Java", "Android Studio", "MVVM", "Room DB", "Retrofit"],
    courseSlug: "android-app-development",
  },
  {
    id: "dom-db",
    domain: "Database Engineering",
    title: "Relational Database & MySQL CLI Engineering Internship",
    duration: "3–4 Weeks Applied Sprint",
    problemStatement:
      "Design a normalized 3NF e-commerce and ERP database entirely from the MySQL CLI, eliminating slow full-table scans using composite B-Tree indexes.",
    sprintStructure:
      "Week 1 3NF Modeling -> Week 2 Joins & CTEs -> Week 3 Stored Procs & Triggers -> Week 4 EXPLAIN Audit",
    reviewCadence: "EXPLAIN plan & ACID transaction defense with senior mentor",
    deliverables: [
      "3NF ER diagram & DDL/DML scripts executed on MySQL CLI",
      "Stored procedures, views, triggers & ACID rollback blocks",
      "Before/after query latency benchmark report via EXPLAIN",
    ],
    stack: ["MySQL CLI", "3NF Modeling", "CTEs & Window Fns", "EXPLAIN Tuning"],
    courseSlug: "database-mastery-with-mysql-cli",
  },
];

export const SPRINT_EXECUTION_WEEKS: SprintWeek[] = [
  {
    week: "WEEK 01",
    title: "Requirement & Schema Design",
    summary:
      "Analyze problem statements, draft ER diagrams or component trees, and initialize your Git feature repository.",
    output: "Approved Spec & Repo Setup",
  },
  {
    week: "WEEK 02",
    title: "Core Feature & API Implementation",
    summary:
      "Build modular backend services, analytics pipelines, or responsive UI views with clean coding standards.",
    output: "Working Core Modules",
  },
  {
    week: "WEEK 03",
    title: "Testing, Optimization & Peer Review",
    summary:
      "Write unit checks, inspect SQL EXPLAIN plans or network payloads, and resolve senior mentor PR feedback.",
    output: "Mentor Code Audit Pass",
  },
  {
    week: "WEEK 04",
    title: "Final Demo, Docs & Certificate Issue",
    summary:
      "Present a live architecture walkthrough, publish README documentation, and earn your verified certificate.",
    output: "Verified ID Credential",
  },
];

export const EVALUATION_RUBRIC: RubricCriterion[] = [
  {
    parameter: "Code Quality & Clean Architecture",
    weight: "35%",
    percent: 35,
    details:
      "Modular naming, separation of concerns, error handling, and adherence to language idioms.",
  },
  {
    parameter: "Problem Solving & Debugging",
    weight: "25%",
    percent: 25,
    details:
      "Logical edge-case coverage, efficient SQL/algorithm choices, and independent bug diagnosis.",
  },
  {
    parameter: "Project Documentation & Git Hygiene",
    weight: "20%",
    percent: 20,
    details:
      "Meaningful commit history, structured README setup guide, and clean schema/API docs.",
  },
  {
    parameter: "Live Project Presentation",
    weight: "20%",
    percent: 20,
    details:
      "Clear verbal explanation of trade-offs, live feature demo, and confident Q&A defense.",
  },
];

export const INTERNSHIP_FAQS: InternshipFaqItem[] = [
  {
    question: "Who is eligible for Skylark's domain-specific internships?",
    answer:
      "Every student enrolled in a Skylark technical track automatically transitions into the guided domain internship after completing core modules.",
  },
  {
    question: "Are the certificates valid for college credit and MNC interviews?",
    answer:
      "Yes. Certificates include exact sprint dates, technology stack, project title, and a unique verification ID accepted by Pune colleges and corporate HR teams.",
  },
  {
    question: "Do I build a solo project or collaborate with mentors?",
    answer:
      "You own your repository end-to-end so you can explain every line in interviews, while senior industry trainers conduct weekly sprint reviews.",
  },
  {
    question: "Can I host my capstone project on GitHub and resume?",
    answer:
      "Absolutely. Every intern graduates with a documented GitHub repository and live demo walkthrough link ready for technical recruiters.",
  },
];
