export interface StudentReview {
  id: string;
  name: string;
  course: string;
  placedAt: string;
  quote: string;
}

export const reviews: StudentReview[] = [
  {
    id: "rev-1",
    name: "Aarav Deshmukh",
    course: "OOPs & Enterprise Java",
    placedAt: "Software Engineer at TCS",
    quote:
      "Dry-run tracing and Spring Boot lab sessions cleared my fundamentals. Mock interviews helped me stay calm in technical rounds.",
  },
  {
    id: "rev-2",
    name: "Snehal Kulkarni",
    course: "Python & BI Analytics Suite",
    placedAt: "BI Analyst at Infosys",
    quote:
      "From Pandas data cleaning to Power BI DAX models, every topic was taught with practical business datasets instead of slide theory.",
  },
  {
    id: "rev-3",
    name: "Rohan Patil",
    course: "Full-Stack Web Development",
    placedAt: "Frontend Developer at Persistent",
    quote:
      "Building React projects from scratch alongside weekly communication sessions gave me the practical proof interviewers asked for.",
  },
  {
    id: "rev-4",
    name: "Priya Sharma",
    course: "Logic Building with C++",
    placedAt: "Associate Developer at Capgemini",
    quote:
      "Before joining Skylark in Nigdi, pointers and nested loops felt difficult. Now I write clean code in timed coding tests.",
  },
  {
    id: "rev-5",
    name: "Omkar Joshi",
    course: "Database Mastery with MySQL CLI",
    placedAt: "Database Analyst at Cognizant",
    quote:
      "Practicing everything directly on the MySQL CLI and reading EXPLAIN query plans made database technical rounds straightforward.",
  },
  {
    id: "rev-6",
    name: "Neha Verma",
    course: "Frontend Engineering with Angular",
    placedAt: "UI Engineer at Wipro",
    quote:
      "The RxJS and reactive forms modules matched actual enterprise codebases. My domain internship certificate stood out on my resume.",
  },
  {
    id: "rev-7",
    name: "Siddharth Pawar",
    course: "Android App Development",
    placedAt: "Mobile Developer at Persistent",
    quote:
      "Trainers reviewed every screen and Retrofit API call personally. The lab discipline here is hard to find elsewhere in PCMC.",
  },
  {
    id: "rev-8",
    name: "Ananya Deshpande",
    course: "OOPs & Enterprise Java",
    placedAt: "Java Developer at Infosys",
    quote:
      "Weekly speaking practice and structured OOP assignments turned my placement nervousness into a confirmed offer.",
  },
];
