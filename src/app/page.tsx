import type { Metadata } from "next";
import { CoreAdvantageStrip } from "@/components/home/CoreAdvantageStrip";
import { CourseExplorer } from "@/components/home/CourseExplorer";
import { HeroSection } from "@/components/home/HeroSection";
import { PlacementPreview } from "@/components/home/PlacementPreview";
import { ReviewsMarquee } from "@/components/home/ReviewsMarquee";

export const metadata: Metadata = {
  title: "Skylark Computer | Industry-Ready Tech Training & Placements Since 2007",
  description:
    "Established in 2007 in Pradhikaran, Nigdi, Pune. Explore industry-aligned coding, Java, Python BI, Web, Android & MySQL courses with domain internships and MNC placement coaching.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CourseExplorer />
      <CoreAdvantageStrip />
      <ReviewsMarquee />
      <PlacementPreview />
    </>
  );
}
