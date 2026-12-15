export interface AlumniProfile {
  id: string;
  name: string;
  company: string;
  role: string;
  batchYear: string;
  courseCompleted: string;
  portraitImage: string;
  quote: string;
}

export const alumni: AlumniProfile[] = [
  {
    id: "alm-1",
    name: "Aditya Kulkarni",
    company: "TCS",
    role: "Systems Engineer",
    batchYear: "2024",
    courseCompleted: "OOPs & Enterprise Java",
    portraitImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    quote:
      "Skylark's focus on core Java logic and Spring Boot project layering prepared me for day-one project work at TCS.",
  },
  {
    id: "alm-2",
    name: "Pooja Deshpande",
    company: "Infosys",
    role: "Data & BI Specialist",
    batchYear: "2024",
    courseCompleted: "Python & BI Analytics Suite",
    portraitImage:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    quote:
      "Presenting Power BI dashboards during the internship sprint gave me the confidence to handle client reporting reviews at Infosys.",
  },
  {
    id: "alm-3",
    name: "Pranav Sawant",
    company: "Capgemini",
    role: "Full-Stack Associate",
    batchYear: "2023",
    courseCompleted: "Full-Stack Web Development",
    portraitImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    quote:
      "Writing clean JavaScript and React components with weekly trainer code reviews made the shift from college to production smooth.",
  },
  {
    id: "alm-4",
    name: "Tanvi Gokhale",
    company: "Persistent",
    role: "Software Engineer",
    batchYear: "2025",
    courseCompleted: "Frontend Engineering with Angular",
    portraitImage:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    quote:
      "Every trainer taught from practical production experience, helping me avoid common mistakes during technical interviews.",
  },
  {
    id: "alm-5",
    name: "Kunal Shinde",
    company: "Cognizant",
    role: "Programmer Analyst",
    batchYear: "2023",
    courseCompleted: "Database Mastery with MySQL CLI",
    portraitImage:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    quote:
      "Understanding B-Tree indexing and EXPLAIN plans directly inside the MySQL CLI helped me clear backend technical rounds quickly.",
  },
  {
    id: "alm-6",
    name: "Meera Nair",
    company: "Wipro",
    role: "Project Engineer",
    batchYear: "2025",
    courseCompleted: "Android App Development",
    portraitImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    quote:
      "From writing my first C++ loop to shipping a Room-backed Android app, Skylark guided both my coding habits and interview speaking.",
  },
];
