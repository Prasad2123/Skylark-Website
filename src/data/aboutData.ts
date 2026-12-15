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
  "Our mission is to close the gap between college textbooks and real software work through daily lab coding, disciplined logic building, and weekly communication practice, helping every student improve 100% from where they start.";

export const ABOUT_VISION_STATEMENT =
  "To remain Pune's dependable, skill-first computer training institute, known for graduates who write clean code, reason through bugs patiently, and speak with clarity in technical interviews.";

export const CORE_OBJECTIVES: InstitutionalObjective[] = [
  {
    code: "OBJ-01",
    title: "Build Strong Programming Foundations",
    description:
      "Teach C++, object-oriented design, and relational database fundamentals thoroughly before moving to heavy frameworks.",
  },
  {
    code: "OBJ-02",
    title: "Focus on Practical Terminal & Lab Work",
    description:
      "Replace slide memorization with daily compiler runs, MySQL command-line queries, and step-by-step debugging.",
  },
  {
    code: "OBJ-03",
    title: "Include Communication Training in Every Batch",
    description:
      "Train every student to explain their logic, project schema, and code decisions clearly in technical demos and HR panels.",
  },
  {
    code: "OBJ-04",
    title: "Run Guided Domain Internships",
    description:
      "Give learners multi-week project execution and Git code-review experience before they attend company interviews.",
  },
  {
    code: "OBJ-05",
    title: "Keep Batches Small for Personal Attention",
    description:
      "Conduct individual code dry-runs, clear daily doubts at the desk, and track each student's progress directly.",
  },
  {
    code: "OBJ-06",
    title: "Maintain Active Alumni & Career Support",
    description:
      "Connect current students with Skylark graduates already working across Pune IT parks and software services firms.",
  },
];

export const SKYLARK_TIMELINE: JourneyMilestone[] = [
  {
    year: "2007",
    title: "Started in Pradhikaran, Nigdi, Pune",
    description:
      "Opened our first classroom focused on C, C++ logic building, and whiteboard dry-run tracing for Pimpri-Chinchwad college students.",
  },
  {
    year: "2012",
    title: "Enterprise Java & Terminal MySQL Tracks",
    description:
      "Added Core Java, Spring architecture, and command-line MySQL training aligned with hiring requirements across Pune IT hubs.",
  },
  {
    year: "2018",
    title: "Built-In Communication & Domain Internships",
    description:
      "Made weekly spoken English, mock interviews, and verified project internships a standard part of every technical course.",
  },
  {
    year: "2024+",
    title: "10,000+ Trained Across BI, Web & Hybrid Labs",
    description:
      "Expanded into Python, Power BI and Tableau analytics, React and Angular frontend engineering, Android, and hybrid Nigdi lab cohorts.",
  },
];

export const TEACHING_PHILOSOPHY: PhilosophyPillar[] = [
  {
    step: "01",
    title: "Concept Clarity First",
    description:
      "Understand how memory allocation, OOP contracts, and relational tables work instead of memorizing syntax.",
  },
  {
    step: "02",
    title: "Whiteboard Dry Runs",
    description:
      "Trace every loop, pointer, and API request step by step on paper and the board before typing code.",
  },
  {
    step: "03",
    title: "80% Lab Implementation",
    description:
      "Spend four out of five class hours writing, testing, and fixing real modules on individual lab workstations.",
  },
  {
    step: "04",
    title: "Code Review & Viva Defense",
    description:
      "Walk trainers through your finished project and answer follow-up questions the way a technical panel asks them.",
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
    bio: "Founded Skylark Computer in 2007 with a focus on dry-run logic tracing, clean OOP design, and helping hesitant beginners write dependable code.",
  },
  {
    id: "trn-2",
    name: "Sneha Kulkarni",
    role: "Lead Full-Stack & Angular Trainer",
    specialization: "JavaScript, React.js, TypeScript & Angular",
    experience: "10+ Yrs Web Engineering",
    photoUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80",
    bio: "Former senior frontend engineer mentoring students through component architecture, REST API handling, and practical Git review habits.",
  },
  {
    id: "trn-3",
    name: "Vikram Joshi",
    role: "Senior Data & Database Architect",
    specialization: "Python, Power BI, Tableau & MySQL CLI",
    experience: "12+ Yrs Analytics & DB Systems",
    photoUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=700&q=80",
    bio: "Guides students from command-line SQL normalization and EXPLAIN plans to building clean Power BI and Tableau reporting models.",
  },
  {
    id: "trn-4",
    name: "Aditi Patwardhan",
    role: "Communication & Placement Coach",
    specialization: "Technical Speaking, Mock Interviews & HR",
    experience: "9+ Yrs Corporate L&D",
    photoUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=80",
    bio: "Runs weekly speaking sessions, project presentation drills, and mock interview panels included across all Skylark batches.",
  },
];

export const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    title: "Dedicated Coding Workstations",
    spec: "1:1 Lab Access",
    description:
      "Lab systems pre-configured with IntelliJ IDEA, VS Code, Android Studio, MySQL CLI, Python, and Power BI.",
  },
  {
    title: "Daily Doubt & Dry-Run Desk",
    spec: "Faculty Desk Support",
    description:
      "Open mentoring hours at Pradhikaran campus for pointer tracing, bug fixing, and assignment reviews.",
  },
  {
    title: "Mock Interview & GD Room",
    spec: "Weekly Practice Panels",
    description:
      "Structured technical whiteboarding, group discussion tables, and direct feedback on verbal clarity.",
  },
  {
    title: "Printed Workbooks & Guides",
    spec: "Module Reference Notes",
    description:
      "Printed dry-run trace sheets, SQL command references, and topic-wise interview question sets.",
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
      "See how trainers walk through memory models, loop tracing, and live debugging in small batches.",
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
      "Watch students explain their database schemas, API routes, and UI behavior during mentor code reviews.",
  },
  {
    id: "vid-3",
    title: "Communication Practice & MNC Mock Interview Lab",
    category: "Placement Prep",
    duration: "02:50",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
    videoUrl: "/intro-demo.mp4",
    description:
      "How weekly presentation practice and mock panels prepare graduates for TCS, Infosys, and Persistent.",
  },
];
