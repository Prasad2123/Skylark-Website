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
      ? "btn-navy inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold"
      : "inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#DDDAD2] bg-white px-5 py-3 text-sm font-semibold text-[#0F2040] transition-colors duration-150 hover:border-[#B88928]";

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
      <Download className="h-4 w-4 text-[#E5C36E]" />
      {label}
    </button>
  );
}
