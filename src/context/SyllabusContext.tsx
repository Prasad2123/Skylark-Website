"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";
import { Course } from "@/data/courses";

const SESSION_UNLOCK_KEY = "skylark_syllabus_unlocked";

interface SyllabusContextValue {
  activeCourse: Course | null;
  isSessionUnlocked: boolean;
  openSyllabusModal: (course: Course) => void;
  closeSyllabusModal: () => void;
  markSessionUnlocked: () => void;
}

const SyllabusContext = createContext<SyllabusContextValue | undefined>(
  undefined
);

export function triggerSyllabusFileDownload(slug: string) {
  const url = `/api/syllabus/${encodeURIComponent(slug)}`;
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${slug}-syllabus.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

export function SyllabusProvider({ children }: { children: ReactNode }) {
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [isSessionUnlocked, setIsSessionUnlocked] = useState(false);

  const openSyllabusModal = useCallback((course: Course) => {
    let unlocked = false;
    try {
      unlocked = window.sessionStorage.getItem(SESSION_UNLOCK_KEY) === "true";
    } catch {
      unlocked = false;
    }

    setIsSessionUnlocked(unlocked);
    setActiveCourse(course);

    if (unlocked) {
      triggerSyllabusFileDownload(course.slug);
    }
  }, []);

  const closeSyllabusModal = useCallback(() => {
    setActiveCourse(null);
  }, []);

  const markSessionUnlocked = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_UNLOCK_KEY, "true");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setIsSessionUnlocked(true);
  }, []);

  return (
    <SyllabusContext.Provider
      value={{
        activeCourse,
        isSessionUnlocked,
        openSyllabusModal,
        closeSyllabusModal,
        markSessionUnlocked,
      }}
    >
      {children}
    </SyllabusContext.Provider>
  );
}

export function useSyllabusModal() {
  const ctx = useContext(SyllabusContext);
  if (!ctx) {
    throw new Error("useSyllabusModal must be used inside SyllabusProvider");
  }
  return ctx;
}
