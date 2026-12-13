export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  photoUrl: string;
  bio: string;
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

export const TRAINERS: TrainerProfile[] = [
  {
    id: "trn-1",
    name: "Prof. Rajesh Deshmukh",
    role: "Founder & Principal Mentor",
    specialization: "C++, Core Logic & Enterprise Java",
    experience: "19+ Years Industry & Teaching Experience",
    photoUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=80",
    bio: "Founded Skylark Computer in 2007 with a focus on dry-run logic mastery, clean OOP architecture, and transforming hesitant beginners into confident software engineers.",
  },
  {
    id: "trn-2",
    name: "Sneha Kulkarni",
    role: "Lead Full-Stack & Angular Trainer",
    specialization: "JavaScript, React.js, TypeScript & Angular",
    experience: "10+ Years Production Web Engineering",
    photoUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80",
    bio: "Former senior frontend engineer mentoring students through component architecture, clean REST integration, and production code review workflows.",
  },
  {
    id: "trn-3",
    name: "Vikram Joshi",
    role: "Senior Data & Database Architect",
    specialization: "Python, Power BI, Tableau & MySQL CLI",
    experience: "12+ Years Analytics & Database Systems",
    photoUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=700&q=80",
    bio: "Guides students from command-line SQL normalization and EXPLAIN plans to building executive Power BI and Tableau analytics suites.",
  },
  {
    id: "trn-4",
    name: "Aditi Patwardhan",
    role: "Communication & Placement Coach",
    specialization: "Technical Articulation, Mock Interviews & HR Prep",
    experience: "9+ Years Corporate L&D Coaching",
    photoUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=80",
    bio: "Leads weekly soft-skills modules, capstone demo presentations, and MNC mock interview panels embedded across every Skylark program.",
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
