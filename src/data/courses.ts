export type CourseDomain =
  | "Programming & Core"
  | "Python & Data Analytics"
  | "Web & Mobile Engineering"
  | "Database Engineering";

export interface CourseModule {
  title: string;
  topics: string[];
}

export interface CourseProject {
  title: string;
  summary: string;
  tech: string[];
}

export interface SkillTransformation {
  before: string;
  after: string;
}

export interface Course {
  slug: string;
  title: string;
  domain: CourseDomain;
  shortHighlight: string;
  shortTagline: string;
  duration: string;
  mode: string;
  handsOnProjects: string;
  thumbnailImage: string;
  detailBannerImage: string;
  modules: CourseModule[];
  skillOutcomes: SkillTransformation[];
  projects: CourseProject[];
  tools: string[];
  careerRoles: string[];
  includesCommunicationSkills: true;
  includesInternshipAndCertificate: true;
  syllabusFileName: string;
}

export const COURSE_DOMAINS: CourseDomain[] = [
  "Programming & Core",
  "Python & Data Analytics",
  "Web & Mobile Engineering",
  "Database Engineering",
];

export const courses: Course[] = [
  {
    slug: "logic-building-with-cpp",
    title: "Logic Building with C++",
    domain: "Programming & Core",
    shortHighlight: "C++ + Pointers + OOPs & STL",
    shortTagline:
      "Build solid algorithmic thinking, pointer memory fluency, and core problem-solving habits in C++.",
    duration: "10 Weeks",
    mode: "Classroom & Hybrid (Nigdi, Pune)",
    handsOnProjects: "25+ Logic Drills & 2 Mini Projects",
    thumbnailImage:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
    detailBannerImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
    modules: [
      {
        title: "Programming Fundamentals & Flow Control",
        topics: [
          "Data types, operators, and bitwise logic",
          "Conditional branching, loops, and dry-run tracing",
          "Pattern problems and mathematical logic drills",
        ],
      },
      {
        title: "Functions, Arrays & Pointers",
        topics: [
          "Call by value vs. call by reference",
          "1D/2D arrays, strings, and pointer arithmetic",
          "Dynamic memory allocation with new and delete",
        ],
      },
      {
        title: "Object-Oriented C++ & STL",
        topics: [
          "Classes, constructors, inheritance, and polymorphism",
          "Templates, vectors, maps, and sorting algorithms",
          "Introductory Data Structures and technical interview prep",
        ],
      },
    ],
    skillOutcomes: [
      { before: "Struggling to trace nested loops or recursion", after: "Write dry-run verified C++ solutions independently" },
      { before: "Confused by pointers and dynamic memory leaks", after: "Reason clearly about stack/heap memory, references, and STL containers" },
      { before: "Hesitant in coding tests and viva questions", after: "Explain time and space trade-offs in technical interviews" },
    ],
    projects: [
      {
        title: "CLI Student Records & Grade Engine",
        summary: "Memory-safe pointer and file-backed CRUD system with binary search indexing.",
        tech: ["C++", "Pointers", "File I/O"],
      },
      {
        title: "STL Algorithm & Sorting Benchmark Tool",
        summary: "Compare quicksort, mergesort, and STL containers on large input sets.",
        tech: ["C++ STL", "Vectors", "Algorithms"],
      },
      {
        title: "OOP Banking & Transaction Simulator",
        summary: "Polymorphic account hierarchy with custom exception handling and audit logs.",
        tech: ["OOPs", "Inheritance", "C++17"],
      },
    ],
    tools: ["C++17", "GCC / MinGW", "VS Code", "Pointers & Memory", "STL Containers", "Git"],
    careerRoles: ["Software Engineer Trainee", "Systems Programmer", "Campus Placement Candidate", "Competitive Coding Base"],
    includesCommunicationSkills: true,
    includesInternshipAndCertificate: true,
    syllabusFileName: "logic-building-with-cpp-syllabus.pdf",
  },
  {
    slug: "oops-and-enterprise-java",
    title: "OOPs & Enterprise Java",
    domain: "Programming & Core",
    shortHighlight: "Java + Spring + Spring Boot",
    shortTagline:
      "Covers Core Java, OOP architecture, JDBC, Spring, and Spring Boot REST APIs for backend roles.",
    duration: "16 Weeks",
    mode: "Classroom & Hybrid (Nigdi, Pune)",
    handsOnProjects: "3 Enterprise Backend Projects",
    thumbnailImage:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
    detailBannerImage:
      "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1400&q=80",
    modules: [
      {
        title: "Core Java & Deep OOPs",
        topics: [
          "JVM internals, encapsulation, inheritance, and interfaces",
          "Exception handling, multithreading, and Collections Framework",
          "Java 8+ streams, lambdas, and functional patterns",
        ],
      },
      {
        title: "JDBC, Servlets & Database Integration",
        topics: [
          "Relational persistence with JDBC and connection pooling",
          "MVC architecture and clean layered backend design",
          "Unit testing with JUnit and Maven build lifecycles",
        ],
      },
      {
        title: "Spring Framework & Spring Boot",
        topics: [
          "Dependency Injection, IoC container, and Spring Data JPA",
          "Building RESTful APIs, validation, and global error handling",
          "Capstone backend project with deployment walkthrough",
        ],
      },
    ],
    skillOutcomes: [
      { before: "Knowing Java syntax without OOP architecture clarity", after: "Design clean layered Spring Boot services and REST APIs" },
      { before: "Unsure how databases connect cleanly to Java backends", after: "Persist relational schemas via JDBC, JPA, and connection pools" },
      { before: "Nervous about Java technical interviews", after: "Defend Collections, multithreading, and JUnit tests confidently" },
    ],
    projects: [
      {
        title: "Inventory & Order Management REST API",
        summary: "Layered Spring Boot service with DTO validation, pagination, and MySQL JPA.",
        tech: ["Spring Boot", "Spring Data JPA", "MySQL"],
      },
      {
        title: "Role-Based Campus Portal Backend",
        summary: "Multi-role authentication, exception handling, and JUnit integration tests.",
        tech: ["Java 17", "MVC", "JUnit 5"],
      },
      {
        title: "JDBC Analytics Reporting Utility",
        summary: "High-throughput batch importer using connection pooling and prepared statements.",
        tech: ["Core Java", "JDBC", "Maven"],
      },
    ],
    tools: ["Java 17+", "Spring Boot", "Spring Data JPA", "Maven", "MySQL", "Postman", "JUnit"],
    careerRoles: ["Java Backend Developer", "Software Engineer (MNC)", "Spring Boot API Developer", "Associate Systems Engineer"],
    includesCommunicationSkills: true,
    includesInternshipAndCertificate: true,
    syllabusFileName: "oops-enterprise-java-syllabus.pdf",
  },
  {
    slug: "python-and-bi-analytics-suite",
    title: "Python & BI Analytics Suite",
    domain: "Python & Data Analytics",
    shortHighlight: "Python + Pandas + Power BI + Tableau",
    shortTagline:
      "Covers Python programming, Pandas data cleaning, Power BI DAX modeling, and Tableau executive dashboards.",
    duration: "14 Weeks",
    mode: "Classroom & Hybrid (Nigdi, Pune)",
    handsOnProjects: "4 Live BI Dashboards & EDA Suites",
    thumbnailImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    detailBannerImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    modules: [
      {
        title: "Python for Data Engineering",
        topics: [
          "Python syntax, data structures, and file automation",
          "NumPy arrays and Pandas DataFrames for data cleaning",
          "Exploratory Data Analysis (EDA) on real business datasets",
        ],
      },
      {
        title: "Power BI & DAX Modeling",
        topics: [
          "Power Query ETL pipelines and star-schema modeling",
          "Calculated columns, measures, and time-intelligence DAX",
          "Interactive KPI dashboards and row-level security",
        ],
      },
      {
        title: "Tableau & Data Storytelling",
        topics: [
          "Visual best practices, calculated fields, and parameters",
          "Multi-sheet executive dashboards and story presentations",
          "End-to-end analytics capstone with business presentation",
        ],
      },
    ],
    skillOutcomes: [
      { before: "Working only with manual spreadsheets", after: "Automate messy CSV and SQL cleaning pipelines in Python and Pandas" },
      { before: "Building static basic charts without business context", after: "Architect star-schema Power BI and Tableau KPI dashboards with DAX" },
      { before: "Difficulty explaining metrics to stakeholders", after: "Present clear data findings in mock BI client reviews" },
    ],
    projects: [
      {
        title: "Retail Sales & Margin Executive Suite",
        summary: "Star-schema Power BI dashboard with time-intelligence DAX and drill-through KPIs.",
        tech: ["Power BI", "DAX", "Power Query"],
      },
      {
        title: "Customer Churn EDA & Python Pipeline",
        summary: "Automated Pandas data cleaning, anomaly checks, and cohort retention notebook.",
        tech: ["Python", "Pandas", "NumPy"],
      },
      {
        title: "Supply Chain Bottleneck Storyboard",
        summary: "Multi-sheet interactive Tableau workbook with dynamic parameter forecasting.",
        tech: ["Tableau", "Calculated Fields", "SQL"],
      },
    ],
    tools: ["Python 3", "Pandas", "NumPy", "Power BI", "DAX", "Tableau", "Excel / CSV ETL"],
    careerRoles: ["Business Intelligence Analyst", "Data Analyst", "Power BI Developer", "Reporting Specialist"],
    includesCommunicationSkills: true,
    includesInternshipAndCertificate: true,
    syllabusFileName: "python-bi-analytics-suite-syllabus.pdf",
  },
  {
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development",
    domain: "Web & Mobile Engineering",
    shortHighlight: "HTML5 + CSS3 + Modern JS + React.js",
    shortTagline:
      "Build responsive web applications from scratch using semantic HTML5, CSS3, modern JavaScript, and React.js.",
    duration: "16 Weeks",
    mode: "Classroom & Hybrid (Nigdi, Pune)",
    handsOnProjects: "4 Responsive Web Apps & Capstone",
    thumbnailImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    detailBannerImage:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1400&q=80",
    modules: [
      {
        title: "Semantic HTML5 & Modern CSS3",
        topics: [
          "Accessible markup, Flexbox, and CSS Grid layouts",
          "Responsive design systems and Tailwind CSS workflows",
          "Cross-browser compatibility and performance basics",
        ],
      },
      {
        title: "Modern JavaScript (ES6+) & DOM",
        topics: [
          "Closures, promises, async/await, and Fetch API",
          "Browser storage, form validation, and modular JS",
          "Git version control and collaborative workflows",
        ],
      },
      {
        title: "React.js & Full-Stack Integration",
        topics: [
          "Components, hooks, state management, and routing",
          "REST API consumption, authentication flows, and deployment",
          "Production portfolio capstone project review",
        ],
      },
    ],
    skillOutcomes: [
      { before: "Copy-pasting CSS without responsive grid mastery", after: "Write accessible semantic HTML5, Flexbox, Grid, and Tailwind layouts" },
      { before: "Confused by async JavaScript and React state bugs", after: "Build modular React.js SPAs with clean hooks and REST flows" },
      { before: "Zero live portfolio projects for recruiters", after: "Ship deployed GitHub web apps reviewed by senior mentors" },
    ],
    projects: [
      {
        title: "SaaS Task & Team Workspace App",
        summary: "Responsive React SPA with custom hooks, filterable boards, and REST persistence.",
        tech: ["React.js", "Tailwind CSS", "REST API"],
      },
      {
        title: "E-Commerce Storefront & Cart Engine",
        summary: "Dynamic catalog filtering, state persistence, and accessible checkout validation.",
        tech: ["JavaScript ES6+", "React Router", "HTML5"],
      },
      {
        title: "Developer Portfolio & Case Study Hub",
        summary: "Responsive grid layout with clean UI structure and deployment pipeline.",
        tech: ["CSS Grid", "Flexbox", "Git"],
      },
    ],
    tools: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript ES6+", "React.js", "REST APIs", "Git & GitHub"],
    careerRoles: ["Frontend Developer", "Full-Stack Web Associate", "React UI Engineer", "Web Application Developer"],
    includesCommunicationSkills: true,
    includesInternshipAndCertificate: true,
    syllabusFileName: "full-stack-web-development-syllabus.pdf",
  },
  {
    slug: "frontend-engineering-with-angular",
    title: "Frontend Engineering with Angular",
    domain: "Web & Mobile Engineering",
    shortHighlight: "TypeScript + RxJS + Enterprise Angular",
    shortTagline:
      "Architect structured single-page web applications using TypeScript, RxJS observables, and Angular.",
    duration: "12 Weeks",
    mode: "Classroom & Hybrid (Nigdi, Pune)",
    handsOnProjects: "3 Enterprise SPA Modules",
    thumbnailImage:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=900&q=80",
    detailBannerImage:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    modules: [
      {
        title: "TypeScript & Angular Architecture",
        topics: [
          "Strong typing, interfaces, generics, and decorators",
          "Standalone components, directives, and custom pipes",
          "Dependency injection and modular folder structure",
        ],
      },
      {
        title: "Reactive Forms, Routing & RxJS",
        topics: [
          "Observables, subjects, and essential RxJS operators",
          "Template-driven vs. reactive forms with custom validators",
          "Lazy loading, route guards, and HTTP interceptors",
        ],
      },
      {
        title: "Enterprise UI & Testing",
        topics: [
          "State patterns, Angular Material, and REST integration",
          "Unit testing with Jasmine/Karma and production builds",
          "Enterprise admin dashboard capstone project",
        ],
      },
    ],
    skillOutcomes: [
      { before: "Unfamiliar with TypeScript strict enterprise patterns", after: "Structure typed standalone Angular modules, guards, and interceptors" },
      { before: "Struggling with async streams and nested callbacks", after: "Compose clean RxJS pipelines and custom reactive form validators" },
      { before: "No unit testing or enterprise admin UI experience", after: "Deliver Jasmine-tested Angular Material dashboards" },
    ],
    projects: [
      {
        title: "Enterprise HR & Payroll Admin Console",
        summary: "Lazy-loaded Angular modules with route guards, interceptors, and Angular Material.",
        tech: ["Angular", "TypeScript", "Angular Material"],
      },
      {
        title: "Live Search & Reactive Stream Explorer",
        summary: "Debounced RxJS observable pipelines handling concurrent REST requests cleanly.",
        tech: ["RxJS", "Observables", "HttpClient"],
      },
      {
        title: "Multi-Step Onboarding Reactive Form",
        summary: "Typed reactive forms with custom async validators and Jasmine unit specs.",
        tech: ["Reactive Forms", "Jasmine", "Karma"],
      },
    ],
    tools: ["TypeScript", "Angular", "RxJS", "Angular Material", "Reactive Forms", "Jasmine / Karma"],
    careerRoles: ["Angular Frontend Engineer", "UI Developer (Enterprise)", "TypeScript SPA Developer", "Associate Software Engineer"],
    includesCommunicationSkills: true,
    includesInternshipAndCertificate: true,
    syllabusFileName: "frontend-engineering-angular-syllabus.pdf",
  },
  {
    slug: "android-app-development",
    title: "Android App Development",
    domain: "Web & Mobile Engineering",
    shortHighlight: "Kotlin/Java + MVVM + Room & Retrofit",
    shortTagline:
      "Design and publish native Android apps with Kotlin or Java, Material UI, Retrofit APIs, and Room storage.",
    duration: "14 Weeks",
    mode: "Classroom & Hybrid (Nigdi, Pune)",
    handsOnProjects: "2 Play-Ready Native Android Apps",
    thumbnailImage:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80",
    detailBannerImage:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=80",
    modules: [
      {
        title: "Android Studio & UI Foundations",
        topics: [
          "Activities, fragments, lifecycle management, and intents",
          "ConstraintLayout, RecyclerView, and Material Design components",
          "Responsive layouts across screen densities",
        ],
      },
      {
        title: "Architecture, Room & Networking",
        topics: [
          "MVVM architecture with ViewModel and LiveData",
          "Offline persistence with Room/SQLite database",
          "REST API integration using Retrofit and JSON parsing",
        ],
      },
      {
        title: "Device APIs & Play Store Readiness",
        topics: [
          "Permissions, notifications, and background work",
          "Debugging, APK/AAB signing, and Play Console checklist",
          "Complete consumer Android app capstone",
        ],
      },
    ],
    skillOutcomes: [
      { before: "Only building single-screen tutorial Android layouts", after: "Structure multi-screen Material UI apps with clean Jetpack MVVM" },
      { before: "Apps crashing on rotation or lacking offline sync", after: "Persist data offline with Room SQLite and sync via Retrofit" },
      { before: "Unsure how release builds reach Play Console", after: "Sign production AAB bundles and pass QA checklists" },
    ],
    projects: [
      {
        title: "Offline-First Expense & Budget Tracker",
        summary: "Room SQLite persistence with MVVM ViewModel, LiveData, and Material charts.",
        tech: ["Kotlin", "Room DB", "MVVM"],
      },
      {
        title: "Campus Notice & Live Feed App",
        summary: "Retrofit REST integration, RecyclerView diffing, and background push alerts.",
        tech: ["Retrofit", "RecyclerView", "Material UI"],
      },
      {
        title: "Play-Ready Utility App Release",
        summary: "Signed AAB bundle with permission handling, adaptive icons, and crash-free QA.",
        tech: ["Android Studio", "AAB Signing", "Jetpack"],
      },
    ],
    tools: ["Kotlin / Java", "Android Studio", "Jetpack MVVM", "Room SQLite", "Retrofit", "Material Design"],
    careerRoles: ["Android App Developer", "Mobile Software Engineer", "Kotlin Developer", "Project Engineer (Mobile)"],
    includesCommunicationSkills: true,
    includesInternshipAndCertificate: true,
    syllabusFileName: "android-app-development-syllabus.pdf",
  },
  {
    slug: "database-mastery-with-mysql-cli",
    title: "Database Mastery with MySQL CLI",
    domain: "Database Engineering",
    shortHighlight: "MySQL CLI + Joins + Query Tuning",
    shortTagline:
      "Hands-on command-line MySQL training covering schema normalization, complex joins, and EXPLAIN query tuning.",
    duration: "8 Weeks",
    mode: "Classroom & Hybrid (Nigdi, Pune)",
    handsOnProjects: "2 Production Schema & Tuning Labs",
    thumbnailImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    detailBannerImage:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1400&q=80",
    modules: [
      {
        title: "Relational Design & MySQL CLI",
        topics: [
          "1NF, 2NF, 3NF normalization and ER schema modeling",
          "DDL/DML fluency directly inside the MySQL terminal",
          "Primary keys, foreign keys, constraints, and cascading rules",
        ],
      },
      {
        title: "Joins, Subqueries & Aggregations",
        topics: [
          "INNER, LEFT, RIGHT, and self-joins on multi-table schemas",
          "GROUP BY, HAVING, CTEs, and window functions",
          "Stored procedures, views, and database triggers",
        ],
      },
      {
        title: "Indexing, Transactions & Query Tuning",
        topics: [
          "B-Tree indexes, EXPLAIN plans, and slow-query diagnosis",
          "ACID properties, transaction isolation, and backups",
          "Real-world e-commerce and ERP database capstone",
        ],
      },
    ],
    skillOutcomes: [
      { before: "Relying only on GUI tools for basic SQL queries", after: "Execute 3NF schema modeling and complex joins fluently on MySQL CLI" },
      { before: "Writing slow queries without understanding indexes", after: "Diagnose bottlenecks with EXPLAIN plans and composite B-Tree indexes" },
      { before: "Avoiding stored procedures, triggers, and transactions", after: "Implement ACID-safe ledger procedures and automated backups" },
    ],
    projects: [
      {
        title: "Normalized Multi-Vendor E-Commerce Schema",
        summary: "3NF relational design with cascading foreign keys, triggers, and order audit views.",
        tech: ["MySQL CLI", "3NF", "Triggers"],
      },
      {
        title: "Slow-Query Diagnosis & Index Tuning Lab",
        summary: "Composite B-Tree index optimization verified via EXPLAIN execution plans.",
        tech: ["EXPLAIN", "B-Tree Indexes", "CTEs"],
      },
      {
        title: "ERP Financial Ledger Stored Procedures",
        summary: "ACID transaction blocks with rollback safety and automated SQL dump backups.",
        tech: ["Stored Procedures", "ACID", "mysqldump"],
      },
    ],
    tools: ["MySQL CLI", "Relational ER Modeling", "Joins & CTEs", "Window Functions", "EXPLAIN Tuning", "Stored Procedures"],
    careerRoles: ["Database Analyst", "SQL / Backend Engineer", "BI Data Modeler", "Programmer Analyst"],
    includesCommunicationSkills: true,
    includesInternshipAndCertificate: true,
    syllabusFileName: "database-mastery-mysql-cli-syllabus.pdf",
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}
