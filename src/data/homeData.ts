export interface HomeRoadmapStage {
  stageNumber: string;
  title: string;
  subtitle: string;
  milestoneTag: string;
  deliverables: string[];
}

export type BatchSlotFilter =
  | "All Slots"
  | "Weekday Morning"
  | "Weekday Evening"
  | "Weekend Batches";

export interface LiveBatchItem {
  id: string;
  courseTitle: string;
  courseSlug: string;
  startDate: string;
  timing: string;
  slotType: Exclude<BatchSlotFilter, "All Slots">;
  mode: string;
  seatStatus: "Filling Fast" | "Seats Open";
}

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const HOME_ROADMAP_STAGES: HomeRoadmapStage[] = [
  {
    stageNumber: "01",
    title: "C++ Logic & Whiteboard Dry Runs",
    subtitle: "Memory tracing, control flow, and structured problem solving",
    milestoneTag: "Foundation",
    deliverables: [
      "Line-by-line dry-run tracing on loops, arrays, and pointers",
      "25+ logic and pattern assignments checked on lab machines",
      "Clear base for campus aptitude and technical coding rounds",
    ],
  },
  {
    stageNumber: "02",
    title: "Core Stack Specialization",
    subtitle: "Java/Spring Boot, Python/BI, React/Angular, Android, and MySQL CLI",
    milestoneTag: "Specialization",
    deliverables: [
      "Concept-first instruction by working software trainers",
      "80% lab coding hours with real compilers and terminal SQL",
      "Regular Git commits and mentor code reviews",
    ],
  },
  {
    stageNumber: "03",
    title: "Communication & Mock Group Discussions",
    subtitle: "Weekly spoken English practice, technical demos, and GDs",
    milestoneTag: "Included in Fee",
    deliverables: [
      "Explaining your own code and database tables clearly in English",
      "Small-group discussion practice with structured feedback",
      "Guided project walkthroughs before mock interviews",
    ],
  },
  {
    stageNumber: "04",
    title: "Guided Domain Internship",
    subtitle: "Multi-week project build with code audit and verified certificate",
    milestoneTag: "Project Proof",
    deliverables: [
      "End-to-end application built from scratch in your chosen track",
      "Database indexing, API testing, and edge-case verification",
      "Verifiable Skylark Domain Internship Certificate",
    ],
  },
  {
    stageNumber: "05",
    title: "Technical Panels & Alumni Referrals",
    subtitle: "Resume review, mock interviews, and guidance from placed seniors",
    milestoneTag: "Placement Prep",
    deliverables: [
      "Targeted preparation for TCS, Infosys, Capgemini, and Persistent",
      "1-on-1 technical and HR mock rounds with faculty feedback",
      "Direct Q&A sessions with Skylark alumni working in Pune IT firms",
    ],
  },
];

export const UPCOMING_LIVE_BATCHES: LiveBatchItem[] = [
  {
    id: "hb-java",
    courseTitle: "OOPs & Enterprise Java (Spring Boot)",
    courseSlug: "oops-and-enterprise-java",
    startDate: "22 Dec 2026",
    timing: "8:30 AM - 10:30 AM",
    slotType: "Weekday Morning",
    mode: "Classroom & Hybrid",
    seatStatus: "Filling Fast",
  },
  {
    id: "hb-python",
    courseTitle: "Python & BI Analytics Suite",
    courseSlug: "python-and-bi-analytics-suite",
    startDate: "04 Jan 2027",
    timing: "10:30 AM - 12:30 PM",
    slotType: "Weekday Morning",
    mode: "Classroom & Hybrid",
    seatStatus: "Seats Open",
  },
  {
    id: "hb-web",
    courseTitle: "Full-Stack Web Development (React.js)",
    courseSlug: "full-stack-web-development",
    startDate: "26 Dec 2026",
    timing: "6:00 PM - 8:00 PM",
    slotType: "Weekday Evening",
    mode: "Classroom & Hybrid",
    seatStatus: "Filling Fast",
  },
  {
    id: "hb-angular",
    courseTitle: "Frontend Engineering with Angular",
    courseSlug: "frontend-engineering-with-angular",
    startDate: "06 Jan 2027",
    timing: "6:30 PM - 8:30 PM",
    slotType: "Weekday Evening",
    mode: "Classroom & Hybrid",
    seatStatus: "Seats Open",
  },
  {
    id: "hb-mysql",
    courseTitle: "Database Mastery with MySQL CLI",
    courseSlug: "database-mastery-with-mysql-cli",
    startDate: "09 Jan 2027",
    timing: "Sat & Sun, 10:00 AM - 1:00 PM",
    slotType: "Weekend Batches",
    mode: "Weekend Hybrid",
    seatStatus: "Filling Fast",
  },
  {
    id: "hb-android",
    courseTitle: "Android App Development",
    courseSlug: "android-app-development",
    startDate: "10 Jan 2027",
    timing: "Sat & Sun, 2:00 PM - 5:00 PM",
    slotType: "Weekend Batches",
    mode: "Weekend Classroom Lab",
    seatStatus: "Seats Open",
  },
];

export const HOME_ADMISSIONS_FAQS: HomeFaqItem[] = [
  {
    question: "Can I attend a free demo lecture before enrolling?",
    answer:
      "Yes. You can sit in for 2 live demo classes at our Pradhikaran, Nigdi campus or join online in hybrid mode before confirming admission.",
  },
  {
    question: "Is the Communication and Soft-Skills module charged separately?",
    answer:
      "No. Weekly spoken English practice, group discussions, resume feedback, and mock technical and HR rounds are part of every course.",
  },
  {
    question: "What if I am from a non-IT branch or struggle with coding logic?",
    answer:
      "We begin with whiteboard dry-run tracing so students from mechanical, civil, commerce, or early college semesters understand how memory and loops actually execute before writing larger programs.",
  },
  {
    question: "Do all courses include a verified Domain Internship?",
    answer:
      "Yes. Every program ends with a guided live project sprint, mentor code reviews, and a verifiable Skylark Domain Internship Certificate.",
  },
  {
    question: "Are batch timings manageable alongside college or a full-time job?",
    answer:
      "Yes. We run Weekday Morning, Weekday Evening, and Weekend batches so engineering students and working professionals can attend without clashes.",
  },
  {
    question: "Where is Skylark Computer located in Pune?",
    answer:
      "Our campus is at ABC Junction, 03, Sector-26, Plot H-9, Pradhikaran, Nigdi, Pune - 411044, five minutes from Nigdi Bhakti-Shakti Chowk and seven minutes from Akurdi Station.",
  },
];
