export interface InternshipTrack {
  id: string;
  domain: string;
  title: string;
  duration: string;
  deliverable: string;
  stack: string[];
  courseSlug: string;
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const INTERNSHIP_WORKFLOW: WorkflowStep[] = [
  {
    stepNumber: "01",
    title: "Learn Core Tech",
    description:
      "Master foundational logic, clean syntax, and architecture patterns through daily hands-on classroom and lab sessions.",
  },
  {
    stepNumber: "02",
    title: "Live Industry Project",
    description:
      "Transition from exercises to building a realistic multi-module application or BI suite with Git version control.",
  },
  {
    stepNumber: "03",
    title: "Communication & Code Review",
    description:
      "Present sprint demos, receive line-by-line trainer code reviews, and refine technical interview articulation.",
  },
  {
    stepNumber: "04",
    title: "Verified Internship Certificate",
    description:
      "Complete final evaluation and earn an industry-recognized, verifiable Skylark Computer Internship Certificate.",
  },
];

export const INTERNSHIP_TRACKS: InternshipTrack[] = [
  {
    id: "int-web",
    domain: "Web Engineering",
    title: "Full-Stack Web & Frontend Engineering",
    duration: "4–6 Weeks Applied Sprint",
    deliverable: "Production-ready responsive web application with REST integration",
    stack: ["HTML5 & CSS3", "JavaScript ES6+", "React.js", "Angular"],
    courseSlug: "full-stack-web-development",
  },
  {
    id: "int-java",
    domain: "Java / Spring",
    title: "Enterprise Java & Spring Boot Backend",
    duration: "4–6 Weeks Applied Sprint",
    deliverable: "Layered RESTful microservice backend with MySQL persistence & tests",
    stack: ["Core Java", "JDBC", "Spring Boot", "Spring Data JPA"],
    courseSlug: "oops-and-enterprise-java",
  },
  {
    id: "int-python",
    domain: "Python / Data Analytics",
    title: "Python, Power BI & Tableau Analytics",
    duration: "4 Weeks Applied Sprint",
    deliverable: "End-to-end ETL cleaning pipeline & executive BI KPI dashboard",
    stack: ["Python", "Pandas", "Power BI & DAX", "Tableau"],
    courseSlug: "python-and-bi-analytics-suite",
  },
  {
    id: "int-android",
    domain: "Android Mobile",
    title: "Native Android App Development",
    duration: "4–6 Weeks Applied Sprint",
    deliverable: "Multi-screen MVVM Android app with Room offline DB & Retrofit API",
    stack: ["Kotlin / Java", "Material UI", "MVVM", "Room & Retrofit"],
    courseSlug: "android-app-development",
  },
  {
    id: "int-database",
    domain: "Database Systems",
    title: "Relational Database & MySQL CLI Engineering",
    duration: "3–4 Weeks Applied Sprint",
    deliverable: "Normalized ERP/e-commerce database with tuned queries & procedures",
    stack: ["MySQL CLI", "3NF Modeling", "Joins & CTEs", "EXPLAIN Tuning"],
    courseSlug: "database-mastery-with-mysql-cli",
  },
];
