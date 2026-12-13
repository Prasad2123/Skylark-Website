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
      "The dry-run sessions and Spring Boot architecture labs built real clarity. Mock interviews helped me clear my technical rounds confidently.",
  },
  {
    id: "rev-2",
    name: "Snehal Kulkarni",
    course: "Python & BI Analytics Suite",
    placedAt: "BI Analyst at Infosys",
    quote:
      "From Pandas cleaning to Power BI DAX models, every topic was taught with practical business cases instead of rote slides.",
  },
  {
    id: "rev-3",
    name: "Rohan Patil",
    course: "Full-Stack Web Development",
    placedAt: "Frontend Developer at Persistent Systems",
    quote:
      "Building React projects from scratch alongside communication coaching gave me the exact edge hiring managers look for.",
  },
  {
    id: "rev-4",
    name: "Priya Sharma",
    course: "Logic Building with C++",
    placedAt: "Associate Developer at Capgemini",
    quote:
      "Before joining Skylark in Nigdi, pointers and loops felt intimidating. Today I write clean, structured code in every assessment.",
  },
  {
    id: "rev-5",
    name: "Omkar Joshi",
    course: "Database Mastery with MySQL CLI",
    placedAt: "Database Analyst at Cognizant",
    quote:
      "Practicing everything directly on the MySQL CLI and reading EXPLAIN query plans made database interviews effortless.",
  },
  {
    id: "rev-6",
    name: "Neha Verma",
    course: "Frontend Engineering with Angular",
    placedAt: "UI Engineer at Wipro",
    quote:
      "The RxJS and reactive forms modules mirror actual enterprise codebases. My domain internship certificate stood out on my resume.",
  },
  {
    id: "rev-7",
    name: "Siddharth Pawar",
    course: "Android App Development",
    placedAt: "Mobile App Developer at Persistent Systems",
    quote:
      "My trainers reviewed every screen and API call personally. The industry exposure here is unmatched in Pimpri-Chinchwad.",
  },
  {
    id: "rev-8",
    name: "Ananya Deshpande",
    course: "OOPs & Enterprise Java",
    placedAt: "Java Developer at Infosys",
    quote:
      "Weekly communication practice and structured OOP assignments turned my campus placement fear into a confirmed MNC offer.",
  },
];
