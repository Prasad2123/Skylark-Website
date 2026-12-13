"use client";

import { Download } from "lucide-react";
import { useSyllabusModal } from "@/context/SyllabusContext";
import { Course } from "@/data/courses";

interface DownloadSyllabusButtonProps {
  course: Course;
  label?: string;
  variant?: "coral" | "outline";
}

export function DownloadSyllabusButton({
  course,
  label = "Download Course Syllabus",
  variant = "coral",
}: DownloadSyllabusButtonProps) {
  const { openSyllabusModal } = useSyllabusModal();

  const buttonClasses =
    variant === "coral"
      ? "inline-flex w-full items-center justify-center gap-2 rounded-lg bg-coral px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-coral-hover active:scale-[0.98]"
      : "inline-flex w-full items-center justify-center gap-2 rounded-lg border border-navy bg-white px-5 py-3 text-sm font-semibold text-navy transition-all duration-200 hover:bg-navy hover:text-white active:scale-[0.98]";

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
      <Download
        className={`h-4 w-4 ${variant === "coral" ? "text-white" : "text-coral"}`}
      />
      {label}
    </button>
  );
}
