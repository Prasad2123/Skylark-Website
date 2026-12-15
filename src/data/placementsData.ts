export interface PlacementPipelineStage {
  stage: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface RecruiterAdvantage {
  title: string;
  detail: string;
}

export interface PlacementPolicyItem {
  title: string;
  summary: string;
}

export const PLACEMENT_PIPELINE_STAGES: PlacementPipelineStage[] = [
  {
    stage: "01",
    title: "Technical Resume & GitHub Review",
    description:
      "Build a clean one-page resume anchored around working domain projects, clear tech stacks, and active GitHub repositories.",
    deliverable: "Trainer-Checked Resume",
  },
  {
    stage: "02",
    title: "DSA, Logic & SQL Query Drills",
    description:
      "Solve timed dry-run tracing problems, OOP edge cases, and terminal SQL joins modeled on TCS, Infosys, and Persistent tests.",
    deliverable: "Weekly Timed Tests",
  },
  {
    stage: "03",
    title: "1-on-1 Mock Technical Panels",
    description:
      "Sit through realistic 45-minute technical interviews covering live coding, Spring or React architecture, and project defense.",
    deliverable: "Written Feedback Notes",
  },
  {
    stage: "04",
    title: "HR Rounds & Interview Readiness",
    description:
      "Practice clear behavioral answers, project challenge stories, and steady communication before actual hiring drives.",
    deliverable: "Final Panel Clearance",
  },
];

export const RECRUITER_ADVANTAGES: RecruiterAdvantage[] = [
  {
    title: "Checked Practical Coding Habits",
    detail:
      "Every candidate completes daily lab drills, whiteboard dry-run tracing, and mentor code reviews, not just classroom slides.",
  },
  {
    title: "Working Project Experience",
    detail:
      "Graduates arrive comfortable with Git workflows, REST APIs, normalized SQL schemas, or Power BI reporting.",
  },
  {
    title: "Clear Technical Communication",
    detail:
      "Weekly speaking sessions and mock panels help freshers explain their work calmly to team leads and clients.",
  },
];

export const PLACEMENT_POLICIES: PlacementPolicyItem[] = [
  {
    title: "Active Interview & Walk-In Alerts",
    summary:
      "Registered students receive verified off-campus, walk-in, and partner hiring drive notifications across Pune and Pimpri-Chinchwad.",
  },
  {
    title: "Mock Panel Retakes Until Ready",
    summary:
      "Students can retake technical and HR mock interviews with faculty trainers until weak topics are fixed.",
  },
  {
    title: "Ongoing Resume & Alumni Clinics",
    summary:
      "Continued access to resume updates and Saturday alumni Q&A sessions even after completing your primary batch.",
  },
  {
    title: "Clear Attendance & Project Standards",
    summary:
      "Placement referrals require 85%+ lab attendance, a reviewed capstone repository, and completed mock evaluations.",
  },
];
