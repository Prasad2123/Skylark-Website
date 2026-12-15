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
    step: "01",
    title: "Counselor Call Within 2 Working Hours",
    description:
      "Our Nigdi campus academic advisor calls you to understand your current background, goals, and preferred batch slot.",
  },
  {
    step: "02",
    title: "Attend a Free Live Demo Class",
    description:
      "Sit in for a whiteboard dry-run and coding session with our trainers either at Sector-26 or in hybrid mode.",
  },
  {
    step: "03",
    title: "Baseline Check & Batch Onboarding",
    description:
      "Confirm the right starting track, get your printed dry-run workbook, and start your scheduled lab batch.",
  },
];

export const CAMPUS_LANDMARKS = [
  {
    label: "Campus Address",
    value: "ABC Junction, 03, Sector-26, Plot H-9, Pradhikaran, Nigdi, Pune - 411044",
  },
  {
    label: "Bus & PMPML Transit",
    value: "5 minutes from Nigdi Bhakti-Shakti Chowk and Nigdi Bus Terminus",
  },
  {
    label: "Rail Connectivity",
    value: "7 minutes from Akurdi Railway Station (Pune-Lonavala Suburban Line)",
  },
];

export const DEPARTMENT_DESKS: DepartmentDesk[] = [
  {
    title: "New Admissions & Demo Desk",
    timing: "Mon - Sat | 8:30 AM - 8:00 PM",
    contact: "+91 98220 54100",
    description:
      "Course guidance, batch schedules, free demo seat booking, and fee structure details.",
  },
  {
    title: "Internship & Certificate Verification Desk",
    timing: "Mon - Sat | 10:00 AM - 6:00 PM",
    contact: "admissions@skylarkcomputer.in",
    description:
      "Employer background checks, SKL-INT certificate ID checks, and college internship letters.",
  },
  {
    title: "Corporate Hiring & Placement Desk",
    timing: "Mon - Fri | 10:00 AM - 6:30 PM",
    contact: "+91 20 2765 4100",
    description:
      "Hiring partnerships, candidate shortlists, and scheduled technical interview drives.",
  },
];

export const CONTACT_FAQS: ContactFaqItem[] = [
  {
    question: "Can I visit the Nigdi campus directly without a prior appointment?",
    answer:
      "Yes. Walk-in counseling is open Monday through Saturday from 8:30 AM to 8:00 PM at Sector-26, Pradhikaran, Nigdi.",
  },
  {
    question: "Are demo lectures completely free with no obligation?",
    answer:
      "Yes. You can attend up to 2 live demo classes to check trainer clarity and lab facilities before deciding to join.",
  },
  {
    question: "Do you offer fee installments or batch timing changes?",
    answer:
      "Yes. Students can opt for installment plans and shift between morning, evening, or weekend batches if college or office schedules change.",
  },
];
