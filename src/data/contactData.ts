export interface AdmissionsProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface DepartmentDesk {
  title: string;
  timing: string;
  contact: string;
  description: string;
}

export interface ContactFaqItem {
  question: string;
  answer: string;
}

export const ADMISSIONS_STEPS: AdmissionsProcessStep[] = [
  {
    step: "STEP 01",
    title: "Counselor Call within 2 Working Hours",
    description:
      "Our Nigdi campus academic advisor calls you to understand your current skill level, goals, and preferred batch timing.",
  },
  {
    step: "STEP 02",
    title: "Attend a Free Live Demo Lecture",
    description:
      "Experience our whiteboard dry-run teaching style and interact with industry trainers in person or hybrid mode.",
  },
  {
    step: "STEP 03",
    title: "Skill Assessment & Batch Onboarding",
    description:
      "Receive a personalized learning track, lab workstation credentials, and complete syllabus onboarding.",
  },
];

export const CAMPUS_LANDMARKS = [
  {
    label: "Exact Landmark",
    value: "ABC Junction, 03, Sector-26, Plot H-9, Pradhikaran, Nigdi, Pune - 411044",
  },
  {
    label: "Bus & PMPML Transit",
    value: "5 minutes from Nigdi Bhakti-Shakti Chowk & Nigdi Bus Terminus",
  },
  {
    label: "Rail Connectivity",
    value: "7 minutes from Akurdi Railway Station (Pune–Lonavala Suburban Line)",
  },
];

export const DEPARTMENT_DESKS: DepartmentDesk[] = [
  {
    title: "New Admissions & Demo Desk",
    timing: "Mon – Sat · 8:30 AM – 8:00 PM",
    contact: "+91 98220 54100",
    description:
      "Course counseling, batch availability, free demo seat booking, and fee structure inquiries.",
  },
  {
    title: "Internship & Certificate Verification Desk",
    timing: "Mon – Sat · 10:00 AM – 6:00 PM",
    contact: "admissions@skylarkcomputer.in",
    description:
      "Employer background checks, SKL-INT certificate ID validation, and college internship letters.",
  },
  {
    title: "Corporate Hiring & Placement Desk",
    timing: "Mon – Fri · 10:00 AM – 6:30 PM",
    contact: "+91 20 2765 4100",
    description:
      "Campus hiring partnerships, candidate shortlists, and scheduled technical interview drives.",
  },
];

export const CONTACT_FAQS: ContactFaqItem[] = [
  {
    question: "Can I visit the Nigdi campus directly without a prior appointment?",
    answer:
      "Yes. Walk-in academic counseling is open Monday through Saturday from 8:30 AM to 8:00 PM at Sector-26, Pradhikaran, Nigdi.",
  },
  {
    question: "Are demo lectures completely free with zero obligation?",
    answer:
      "Yes. You can attend up to 2 live demo lectures to evaluate trainer clarity and lab infrastructure before deciding to enroll.",
  },
  {
    question: "Do you offer flexible fee installments or batch switching?",
    answer:
      "Yes. Students can choose convenient installment plans and switch between morning, evening, or weekend cohorts if college schedules change.",
  },
];
