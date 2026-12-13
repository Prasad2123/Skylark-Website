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
    title: "C++ Logic & Dry Runs",
    subtitle: "Algorithmic thinking, memory tracing & clean problem solving",
    milestoneTag: "FOUNDATION",
    deliverables: [
      "Step-by-step dry-run tracing on loops & pointers",
      "25+ structured logic & pattern problems",
      "Strong base for campus coding assessments",
    ],
  },
  {
    stageNumber: "02",
    title: "Domain Tech Stack",
    subtitle: "Java/Spring Boot, Python/BI, React/Angular, Android & MySQL CLI",
    milestoneTag: "SPECIALIZATION",
    deliverables: [
      "Architecture-first teaching by practitioners",
      "80% practical hands-on lab execution",
      "Daily code audits & Git version discipline",
    ],
  },
  {
    stageNumber: "03",
    title: "Communication & Mock GDs",
    subtitle: "Weekly English articulation, technical demos & group discussions",
    milestoneTag: "INCLUDED FREE",
    deliverables: [
      "Structured corporate presentation drills",
      "Group discussion fluency & confidence",
      "Clear technical project walkthroughs",
    ],
  },
  {
    stageNumber: "04",
    title: "Live Domain Internship",
    subtitle: "End-to-end production sprint with verified completion credential",
    milestoneTag: "PROOF OF WORK",
    deliverables: [
      "Multi-module capstone with PR code reviews",
      "Database indexing & API testing checkpoints",
      "Verifiable Skylark Internship Certificate",
    ],
  },
  {
    stageNumber: "05",
    title: "MNC Placement & Alumni Referrals",
    subtitle: "ATS resume engineering, mock technical panels & alumni Q&As",
    milestoneTag: "CAREER LAUNCH",
    deliverables: [
      "Targeted prep for TCS, Infosys & Persistent",
      "1-on-1 HR & behavioral interview rehearsals",
      "Guidance from 10,000+ placed Skylark seniors",
    ],
  },
];

export const UPCOMING_LIVE_BATCHES: LiveBatchItem[] = [
  {
    id: "hb-java",
    courseTitle: "OOPs & Enterprise Java (Spring Boot)",
    courseSlug: "oops-and-enterprise-java",
    startDate: "22 Dec 2026",
    timing: "8:30 AM – 10:30 AM",
    slotType: "Weekday Morning",
    mode: "Classroom + Hybrid",
    seatStatus: "Filling Fast",
  },
  {
    id: "hb-python",
    courseTitle: "Python & BI Analytics Suite",
    courseSlug: "python-and-bi-analytics-suite",
    startDate: "04 Jan 2027",
    timing: "10:30 AM – 12:30 PM",
    slotType: "Weekday Morning",
    mode: "Classroom + Hybrid",
    seatStatus: "Seats Open",
  },
  {
    id: "hb-web",
    courseTitle: "Full-Stack Web Development (React.js)",
    courseSlug: "full-stack-web-development",
    startDate: "26 Dec 2026",
    timing: "6:00 PM – 8:00 PM",
    slotType: "Weekday Evening",
    mode: "Classroom + Hybrid",
    seatStatus: "Filling Fast",
  },
  {
    id: "hb-angular",
    courseTitle: "Frontend Engineering with Angular",
    courseSlug: "frontend-engineering-with-angular",
    startDate: "06 Jan 2027",
    timing: "6:30 PM – 8:30 PM",
    slotType: "Weekday Evening",
    mode: "Classroom + Hybrid",
    seatStatus: "Seats Open",
  },
  {
    id: "hb-mysql",
    courseTitle: "Database Mastery with MySQL CLI",
    courseSlug: "database-mastery-with-mysql-cli",
    startDate: "09 Jan 2027",
    timing: "Sat–Sun · 10:00 AM – 1:00 PM",
    slotType: "Weekend Batches",
    mode: "Weekend Hybrid Cohort",
    seatStatus: "Filling Fast",
  },
  {
    id: "hb-android",
    courseTitle: "Android App Development",
    courseSlug: "android-app-development",
    startDate: "10 Jan 2027",
    timing: "Sat–Sun · 2:00 PM – 5:00 PM",
    slotType: "Weekend Batches",
    mode: "Weekend Classroom Lab",
    seatStatus: "Seats Open",
  },
];

export const HOME_ADMISSIONS_FAQS: HomeFaqItem[] = [
  {
    question: "Can I attend a free demo lecture before enrolling?",
    answer:
      "Yes. You can attend 2 free live demo sessions at our Pradhikaran, Nigdi campus or online hybrid lab before confirming admission.",
  },
  {
    question: "Is the Communication & Soft-Skills module charged separately?",
    answer:
      "No. Weekly communication sessions, group discussions, resume clinics, and mock technical/HR interviews are included with every program.",
  },
  {
    question: "What if I am from a non-IT branch or weak in coding logic?",
    answer:
      "Our instructors start from dry-run logic tracing on whiteboards so even non-IT learners build strong algorithmic confidence step by step.",
  },
  {
    question: "Do all courses include a verified Domain Internship?",
    answer:
      "Yes. Every program concludes with a guided live project sprint, mentor Git code reviews, and a verifiable Skylark Domain Internship Certificate.",
  },
  {
    question: "Are batch timings manageable alongside college or a full-time job?",
    answer:
      "Yes. We schedule dedicated Weekday Morning, Weekday Evening, and Weekend cohorts so college students and working professionals can attend smoothly.",
  },
  {
    question: "Where is Skylark Computer located in Pune?",
    answer:
      "Our campus is at ABC Junction, 03, Sector-26, Plot H-9, Pradhikaran, Nigdi, Pune - 411044, five minutes from Nigdi Chowk and Akurdi Station.",
  },
];
