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
    stage: "STAGE 01",
    title: "ATS Technical Resume & GitHub Audit",
    description:
      "Craft single-page engineering resumes anchored around verified domain projects, measurable outcomes, and clean GitHub profiles.",
    deliverable: "Mentor-Reviewed Resume",
  },
  {
    stage: "STAGE 02",
    title: "DSA, Logic & SQL Query Drills",
    description:
      "Practice dry-run tracing, OOP edge cases, and terminal SQL joins modeled directly on TCS, Infosys, and Persistent assessments.",
    deliverable: "Weekly Timed Assessments",
  },
  {
    stage: "STAGE 03",
    title: "1-on-1 Mock Technical Interviews",
    description:
      "Face realistic 45-minute technical panels covering live coding, Spring/React architecture, and project defense.",
    deliverable: "Recorded Feedback Scorecard",
  },
  {
    stage: "STAGE 04",
    title: "HR Etiquette & Offer Readiness",
    description:
      "Master behavioral answers, corporate communication clarity, and confident role/compensation discussions.",
    deliverable: "Final HR Panel Clearance",
  },
];

export const RECRUITER_ADVANTAGES: RecruiterAdvantage[] = [
  {
    title: "Pre-Vetted Practical Coding",
    detail:
      "Every graduate has completed live lab drills, dry-run tracing, and mentor code audits—never just slide theory.",
  },
  {
    title: "Production Project Exposure",
    detail:
      "Candidates arrive fluent in Git workflows, REST APIs, relational schemas, or executive BI dashboards.",
  },
  {
    title: "Corporate Communication Readiness",
    detail:
      "Built-in presentation and mock-interview coaching minimizes onboarding friction for client-facing teams.",
  },
];

export const PLACEMENT_POLICIES: PlacementPolicyItem[] = [
  {
    title: "Unlimited Interview Readiness Alerts",
    summary:
      "Registered graduates receive curated off-campus, walk-in, and partner hiring drive notifications across Pune & Pimpri-Chinchwad.",
  },
  {
    title: "Mock Panel Retakes Until Confident",
    summary:
      "Students can retake technical and HR mock interviews with faculty mentors until weak areas are resolved.",
  },
  {
    title: "Resume & Portfolio Refresher Workshops",
    summary:
      "Ongoing access to resume clinics and alumni Q&A sessions even after completing your primary batch.",
  },
  {
    title: "Transparent Merit-Based Support",
    summary:
      "Eligibility requires 85%+ lab attendance, completed capstone submission, and participation in mock evaluations.",
  },
];
