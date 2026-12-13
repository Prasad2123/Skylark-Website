"use client";

import { Download } from "lucide-react";
import { useSyllabusModal } from "@/context/SyllabusContext";
import { Course } from "@/data/courses";

interface DownloadSyllabusButtonProps {
  course: Course;
  label?: string;
  variant?: "primary" | "outline";
}

export function DownloadSyllabusButton({
  course,
  label = "Download Course Syllabus",
  variant = "primary",
}: DownloadSyllabusButtonProps) {
  const { openSyllabusModal } = useSyllabusModal();

  const buttonClasses =
    variant === "primary"
      ? "btn-navy btn-gold-sheen inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
      : "inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0C1B3A]/25 bg-white px-5 py-3 text-sm font-semibold text-[#0C1B3A] transition-all duration-200 hover:border-[#C89B3C] hover:bg-[#FBF6E9] active:scale-[0.97]";

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        openSyllabusModal(course);
      }}
      className={buttonClasses}
    >
      <Download className="h-4 w-4" />
      {label}
    </button>
  );
}
