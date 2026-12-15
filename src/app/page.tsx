import type { Metadata } from "next";
import { BatchSchedule } from "@/components/home/BatchSchedule";
import { CareerRoadmap } from "@/components/home/CareerRoadmap";
import { CourseExplorer } from "@/components/home/CourseExplorer";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { PedagogyBento } from "@/components/home/PedagogyBento";
import { PlacementPreview } from "@/components/home/PlacementPreview";
import { ReviewsMarquee } from "@/components/home/ReviewsMarquee";

export const metadata: Metadata = {
  title:
    "Skylark Computer | Practical Software & Coding Training Since 2007",
  description:
    "Established in 2007 in Pradhikaran, Nigdi, Pune. Explore practical C++, Java, Python BI, Web, Android, and MySQL CLI courses with domain internships and mock interview preparation.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CourseExplorer />
      <CareerRoadmap />
      <PedagogyBento />
      <BatchSchedule />
      <PlacementPreview />
      <ReviewsMarquee />
      <FaqSection />
    </>
  );
}
