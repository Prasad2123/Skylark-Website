export type CourseDomain =
  | "Programming & Core"
  | "Python & Data Analytics"
  | "Web & Mobile Engineering"
  | "Database Engineering";

export interface CourseModule {
  title: string;
  topics: string[];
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
      "Master algorithmic thinking, pointers, memory management, and foundational problem-solving in C++.",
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
          "Dynamic memory allocation with new & delete",
        ],
      },
      {
        title: "Object-Oriented C++ & STL",
        topics: [
          "Classes, constructors, inheritance, and polymorphism",
          "Templates, vectors, maps, and sorting algorithms",
          "Introductory Data Structures & technical interview prep",
        ],
      },
    ],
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
      "Covers Core Java, OOPs architecture, JDBC, Spring, and Spring Boot microservices for enterprise roles.",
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
          "Capstone enterprise backend project with deployment walkthrough",
        ],
      },
    ],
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
      "Covers Python programming, Pandas, Power BI, Tableau, and executive Data Visualization dashboards.",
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
      "Build responsive production web applications with HTML5, CSS3, modern JavaScript, and React.js.",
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
      "Architect scalable enterprise single-page applications using TypeScript, RxJS, and Angular.",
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
      "Design and publish native Android apps with Kotlin/Java, Material UI, REST APIs, and local storage.",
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
      "Hands-on command-line MySQL mastery covering schema normalization, complex joins, and query optimization.",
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
    includesCommunicationSkills: true,
    includesInternshipAndCertificate: true,
    syllabusFileName: "database-mastery-mysql-cli-syllabus.pdf",
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}
