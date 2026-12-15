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
    duration: "4 to 6 Weeks",
    problemStatement:
      "Build a multi-view workspace and customer portal with responsive CSS layouts, client-side state handling, and authenticated REST API flows.",
    sprintStructure:
      "Week 1: UI Structure | Week 2: API & State | Week 3: Responsive QA | Week 4: Final Demo",
    reviewCadence: "Twice-weekly Git pull-request reviews and layout checks",
    deliverables: [
      "Responsive React or Angular SPA pushed with clean Git commit history",
      "Form validation, error handling, and REST API integration",
      "Final code walkthrough presented to a senior trainer",
    ],
    stack: ["HTML5 & CSS3", "JavaScript ES6+", "React.js", "Angular", "Git"],
    courseSlug: "full-stack-web-development",
  },
  {
    id: "dom-java",
    domain: "Java & Spring Boot",
    title: "Enterprise Java & Spring Boot Backend Internship",
    duration: "4 to 6 Weeks",
    problemStatement:
      "Build a layered order and inventory backend service handling DTO validation, role-based access, exception mapping, and MySQL persistence.",
    sprintStructure:
      "Week 1: ER & JPA Entities | Week 2: Service Layer | Week 3: JUnit & Security | Week 4: Final Review",
    reviewCadence: "Code structure reviews and JUnit coverage checks",
    deliverables: [
      "RESTful Spring Boot API tested with Postman collections",
      "Normalized MySQL schema connected via Spring Data JPA repositories",
      "JUnit 5 service tests and centralized exception handling",
    ],
    stack: ["Core Java", "Spring Boot", "Spring Data JPA", "MySQL", "JUnit 5"],
    courseSlug: "oops-and-enterprise-java",
  },
  {
    id: "dom-python",
    domain: "Python & Data Analytics",
    title: "Python, Power BI & Tableau Analytics Internship",
    duration: "4 Weeks",
    problemStatement:
      "Clean raw multi-source retail datasets in Python and Pandas, build a star schema, and deliver KPI dashboards with DAX time intelligence.",
    sprintStructure:
      "Week 1: Data Cleaning | Week 2: Star Schema & DAX | Week 3: Tableau Story | Week 4: Final Pitch",
    reviewCadence: "Weekly DAX formula audits and dashboard clarity checks",
    deliverables: [
      "Automated Pandas EDA and anomaly-check Python notebook",
      "Interactive Power BI workbook with row-level security",
      "Multi-sheet Tableau dashboard with written business findings",
    ],
    stack: ["Python", "Pandas", "Power BI & DAX", "Tableau", "SQL"],
    courseSlug: "python-and-bi-analytics-suite",
  },
  {
    id: "dom-android",
    domain: "Android Mobile",
    title: "Native Android App Development Internship",
    duration: "4 to 6 Weeks",
    problemStatement:
      "Develop an offline-first mobile productivity application using Jetpack MVVM, Room local persistence, Retrofit sync, and Material components.",
    sprintStructure:
      "Week 1: Material UI | Week 2: MVVM & Room | Week 3: Retrofit Sync | Week 4: Signed AAB Build",
    reviewCadence: "Screen-by-screen Material UI and lifecycle memory checks",
    deliverables: [
      "Multi-screen Kotlin or Java app with ViewModel and LiveData",
      "Offline Room SQLite database synced via Retrofit REST calls",
      "Signed release AAB bundle and Play Console pre-release checklist",
    ],
    stack: ["Kotlin / Java", "Android Studio", "MVVM", "Room DB", "Retrofit"],
    courseSlug: "android-app-development",
  },
  {
    id: "dom-db",
    domain: "Database Engineering",
    title: "Relational Database & MySQL CLI Engineering Internship",
    duration: "3 to 4 Weeks",
    problemStatement:
      "Design a normalized 3NF e-commerce and ERP database directly from the MySQL CLI, fixing slow full-table scans with composite B-Tree indexes.",
    sprintStructure:
      "Week 1: 3NF Modeling | Week 2: Joins & CTEs | Week 3: Stored Procs & Triggers | Week 4: EXPLAIN Audit",
    reviewCadence: "EXPLAIN plan and ACID transaction defense with senior trainer",
    deliverables: [
      "3NF ER diagram and DDL/DML scripts executed on MySQL CLI",
      "Stored procedures, views, triggers, and ACID rollback blocks",
      "Before and after query latency benchmark report via EXPLAIN",
    ],
    stack: ["MySQL CLI", "3NF Modeling", "CTEs & Window Fns", "EXPLAIN Tuning"],
    courseSlug: "database-mastery-with-mysql-cli",
  },
];

export const SPRINT_EXECUTION_WEEKS: SprintWeek[] = [
  {
    week: "WEEK 01",
    title: "Specification & Schema Design",
    summary:
      "Break down the problem statement, draw ER diagrams or component trees, and set up your Git repository.",
    output: "Approved Spec & Repo",
  },
  {
    week: "WEEK 02",
    title: "Core Module & API Build",
    summary:
      "Write backend services, data cleaning scripts, or UI views following clean naming and folder conventions.",
    output: "Working Core Features",
  },
  {
    week: "WEEK 03",
    title: "Testing, Tuning & Code Review",
    summary:
      "Add unit tests, inspect SQL EXPLAIN plans or network calls, and fix issues flagged during trainer review.",
    output: "Trainer Audit Sign-Off",
  },
  {
    week: "WEEK 04",
    title: "Final Demo, Docs & Certificate",
    summary:
      "Present a live walkthrough of your application, finish the README guide, and receive your verified certificate.",
    output: "Verified ID Credential",
  },
];

export const EVALUATION_RUBRIC: RubricCriterion[] = [
  {
    parameter: "Code Quality & Structure",
    weight: "35%",
    percent: 35,
    details:
      "Clear naming, proper separation of layers, exception handling, and readable functions.",
  },
  {
    parameter: "Problem Solving & Debugging",
    weight: "25%",
    percent: 25,
    details:
      "Edge-case handling, sensible SQL or algorithm choices, and independent bug tracing.",
  },
  {
    parameter: "Documentation & Git Discipline",
    weight: "20%",
    percent: 20,
    details:
      "Meaningful commit messages, working setup steps in README, and clear API or schema notes.",
  },
  {
    parameter: "Live Walkthrough & Viva",
    weight: "20%",
    percent: 20,
    details:
      "Explaining your design decisions clearly during the live demo and Q&A.",
  },
];

export const INTERNSHIP_FAQS: InternshipFaqItem[] = [
  {
    question: "Who is eligible for Skylark's domain-specific internships?",
    answer:
      "Every student enrolled in a Skylark technical course moves into the guided domain internship once core syllabus modules are completed.",
  },
  {
    question: "Are the certificates accepted by Pune colleges and HR teams?",
    answer:
      "Yes. Each certificate lists exact sprint dates, technology stack, project title, and a unique verification ID checked by Savitribai Phule Pune University colleges and corporate HR teams.",
  },
  {
    question: "Do I write my own project or share one file with a group?",
    answer:
      "You maintain your own repository from start to finish so you can explain every line in an interview, while senior trainers conduct weekly code reviews.",
  },
  {
    question: "Can I list the internship project on GitHub and my resume?",
    answer:
      "Yes. You graduate with a documented GitHub repository and working project demo ready to show technical interviewers.",
  },
];
