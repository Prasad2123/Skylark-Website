export interface InstitutionalObjective {
  code: string;
  title: string;
  description: string;
}

export interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
}

export interface PhilosophyPillar {
  step: string;
  title: string;
  description: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  photoUrl: string;
  bio: string;
}

export interface CampusFacility {
  title: string;
  spec: string;
  description: string;
}

export interface ShowcaseVideo {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  description: string;
}

export const ABOUT_MISSION_STATEMENT =
  "Our mission is to bridge the gap between academic theory and real software engineering through hands-on coding labs, disciplined logic building, and integrated communication mastery—upgrading every student 100% from where they stand today.";

export const ABOUT_VISION_STATEMENT =
  "To be Pune's most trusted, skill-first computer engineering institution—known for developing ethical problem solvers, confident communicators, and day-one industry-ready software professionals.";

export const CORE_OBJECTIVES: InstitutionalObjective[] = [
  {
    code: "OBJ-01",
    title: "Build Strong Programming Foundations",
    description:
      "Master C++, OOP architecture, and relational database fundamentals thoroughly before jumping into high-level frameworks.",
  },
  {
    code: "OBJ-02",
    title: "Deliver 100% Industry-Relevant Practical Training",
    description:
      "Replace passive rote memorization with daily terminal commands, IDE debugging, and live software execution.",
  },
  {
    code: "OBJ-03",
    title: "Integrate Communication & Corporate Readiness",
    description:
      "Ensure every technical learner articulates solutions clearly in technical demos, group discussions, and HR panels.",
  },
  {
    code: "OBJ-04",
    title: "Provide Real Domain Internship Exposure",
    description:
      "Give students verifiable multi-week project execution and Git code-review experience before their first job interview.",
  },
  {
    code: "OBJ-05",
    title: "Maintain Personalized Small-Batch Mentorship",
    description:
      "Deliver individual code dry-runs, attentive doubt resolution, and structured progress tracking for every learner.",
  },
  {
    code: "OBJ-06",
    title: "Foster Lifelong Career & Alumni Support",
    description:
      "Connect current students with 10,000+ placed Skylark seniors working across leading MNCs in Pune and across India.",
  },
];

export const SKYLARK_TIMELINE: JourneyMilestone[] = [
  {
    year: "2007",
    title: "Founded in Pradhikaran, Nigdi, Pune",
    description:
      "Established our first coding classroom focused on C, C++ logic building and step-by-step dry-run tracing.",
  },
  {
    year: "2012",
    title: "Enterprise Java & Terminal MySQL Expansion",
    description:
      "Launched Core Java, Spring architecture, and command-line MySQL engineering tracks aligned with Pune IT hubs.",
  },
  {
    year: "2018",
    title: "Built-In Communication & Domain Internships",
    description:
      "Integrated weekly mock interviews, corporate presentation drills, and verified internship projects into every track.",
  },
  {
    year: "2024+",
    title: "10,000+ Trained · BI, Full-Stack Web & Hybrid Labs",
    description:
      "Expanded into Python, Power BI/Tableau suites, React/Angular engineering, Android, and hybrid Nigdi campus labs.",
  },
];

export const TEACHING_PHILOSOPHY: PhilosophyPillar[] = [
  {
    step: "01",
    title: "Concept Clarity",
    description:
      "Understand the why behind memory allocation, OOP contracts, and relational design instead of copying syntax.",
  },
  {
    step: "02",
    title: "Live Whiteboard & Dry Runs",
    description:
      "Trace every loop, pointer, and API lifecycle line by line on the board before touching the keyboard.",
  },
  {
    step: "03",
    title: "Hands-On Lab Implementation",
    description:
      "Spend 80% of learning hours building, breaking, and debugging real modules on dedicated lab workstations.",
  },
  {
    step: "04",
    title: "Code Review & Communication Presentation",
    description:
      "Defend your architecture in mentor code audits and articulate your solution like a corporate engineer.",
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: "trn-1",
    name: "Prof. Rajesh Deshmukh",
    role: "Founder & Principal Mentor",
    specialization: "C++, Core Logic & Enterprise Java",
    experience: "19+ Yrs Industry & Teaching",
    photoUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=80",
    bio: "Founded Skylark Computer in 2007 with a focus on dry-run logic mastery, clean OOP architecture, and transforming hesitant beginners into confident engineers.",
  },
  {
    id: "trn-2",
    name: "Sneha Kulkarni",
    role: "Lead Full-Stack & Angular Trainer",
    specialization: "JavaScript, React.js, TypeScript & Angular",
    experience: "10+ Yrs Production Web Eng",
    photoUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80",
    bio: "Former senior frontend engineer mentoring students through component architecture, clean REST integration, and production code review workflows.",
  },
  {
    id: "trn-3",
    name: "Vikram Joshi",
    role: "Senior Data & Database Architect",
    specialization: "Python, Power BI, Tableau & MySQL CLI",
    experience: "12+ Yrs Analytics & DB Systems",
    photoUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=700&q=80",
    bio: "Guides students from command-line SQL normalization and EXPLAIN plans to building executive Power BI and Tableau analytics suites.",
  },
  {
    id: "trn-4",
    name: "Aditi Patwardhan",
    role: "Communication & Placement Coach",
    specialization: "Technical Articulation, Mock Interviews & HR",
    experience: "9+ Yrs Corporate L&D",
    photoUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=80",
    bio: "Leads weekly soft-skills modules, capstone demo presentations, and MNC mock interview panels embedded across every Skylark program.",
  },
];

export const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    title: "High-Performance Coding Labs",
    spec: "1:1 Workstation Access",
    description:
      "Dedicated lab machines pre-configured with IntelliJ IDEA, VS Code, Android Studio, MySQL CLI, and Power BI.",
  },
  {
    title: "Doubt & Dry-Run Desk",
    spec: "Daily Faculty Support",
    description:
      "Open mentoring hours at Pradhikaran campus for pointer tracing, debugging bugs, and assignment walkthroughs.",
  },
  {
    title: "Mock Interview & GD Studio",
    spec: "Weekly Corporate Panels",
    description:
      "Structured technical whiteboarding, group discussion tables, and recorded presentation feedback.",
  },
  {
    title: "Reference Library & Guides",
    spec: "Curated Engineering Notes",
    description:
      "Printed dry-run workbooks, SQL cheat sheets, and curated interview question banks for every module.",
  },
];

export const SHOWCASE_VIDEOS: ShowcaseVideo[] = [
  {
    id: "vid-1",
    title: "Inside Skylark's Nigdi Coding Lab & Dry-Run Sessions",
    category: "Classroom Walkthrough",
    duration: "02:15",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
    videoUrl: "/intro-demo.mp4",
    description:
      "See how trainers break down memory models, logic tracing, and real debugging with small batch sizes.",
  },
  {
    id: "vid-2",
    title: "Spring Boot & Full-Stack Internship Capstone Reviews",
    category: "Project Workshop",
    duration: "03:40",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    videoUrl: "/intro-demo.mp4",
    description:
      "Watch students defend their database schemas, API routes, and UI flows during live mentor code reviews.",
  },
  {
    id: "vid-3",
    title: "Communication Coaching & MNC Mock Interview Lab",
    category: "Placement Prep",
    duration: "02:50",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
    videoUrl: "/intro-demo.mp4",
    description:
      "How weekly presentation drills and structured mock panels prepare graduates for TCS, Infosys, and Persistent.",
  },
];
