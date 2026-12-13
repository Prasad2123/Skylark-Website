"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  Award,
  Building2,
  CheckCircle2,
  Code2,
  Cpu,
  MessageSquare,
} from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { HOME_ROADMAP_STAGES } from "@/data/homeData";

const STAGE_ICONS = [Cpu, Code2, MessageSquare, Award, Building2];

export function CareerRoadmap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section className="border-t border-b border-[#E3E0D8] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
              ENGINEERING PROGRESSION SYSTEM
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold leading-[1.12] text-[#0A162E] sm:text-4xl">
              Your 5-Stage Roadmap from Beginner to MNC Engineer
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3D4B63] sm:text-base">
              Every Skylark student follows a structured engineering pipeline
              combining core logic, domain specialization, soft-skills mastery,
              and verified internship execution.
            </p>
          </div>
        </Reveal>

        <div ref={containerRef} className="relative mt-12">
          {/* Background & Scroll-Animated Deep Navy to Burnished Gold Vertical Progress Beam */}
          <div
            className="absolute bottom-6 left-5 top-6 w-[2px] bg-[#E3E0D8] sm:left-7"
            aria-hidden="true"
          />
          <motion.div
            style={
              prefersReduced
                ? { scaleY: 1 }
                : { scaleY: smoothProgress, originY: 0 }
            }
            className="absolute bottom-6 left-5 top-6 w-[2px] bg-gradient-to-b from-[#0C1B3A] via-[#C89B3C] to-[#E8C872] sm:left-7"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {HOME_ROADMAP_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx] ?? Code2;
              const isSelected = activeStage === idx;

              return (
                <Reveal key={stage.stageNumber} delayMs={idx * 65}>
                  <div className="relative pl-14 sm:pl-20">
                    {/* Deep Navy Circle Ringed in Gold */}
                    <button
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      aria-label={`Select Stage ${stage.stageNumber}: ${stage.title}`}
                      className={`absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs font-bold transition-all duration-300 sm:h-14 sm:w-14 sm:text-sm ${
                        isSelected
                          ? "bg-[#0C1B3A] text-[#E8C872] ring-2 ring-[#C89B3C] shadow-[0_10px_24px_rgba(6,14,31,0.32)]"
                          : "border border-[#C89B3C]/45 bg-[#0C1B3A]/90 text-white ring-2 ring-[#C89B3C]/30 hover:ring-[#C89B3C]"
                      }`}
                    >
                      {stage.stageNumber}
                    </button>

                    <div
                      onClick={() => setActiveStage(idx)}
                      onMouseEnter={() => setActiveStage(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveStage(idx);
                        }
                      }}
                      className={`cursor-pointer rounded-2xl border p-5 transition-all duration-300 sm:p-6 ${
                        isSelected
                          ? "border-[#C89B3C]/65 bg-[#FBF6E9]/65 shadow-card-hover"
                          : "border-[#E3E0D8] bg-[#F8F7F4] hover:border-[#C89B3C]/45 hover:bg-white hover:shadow-card"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E9D7AD] bg-white text-[#C89B3C]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-heading text-lg font-bold text-[#0A162E] sm:text-xl">
                              {stage.title}
                            </h3>
                            <p className="mt-1 text-sm text-[#3D4B63]">
                              {stage.subtitle}
                            </p>
                          </div>
                        </div>

                        <span className="rounded-full border border-[#E9D7AD] bg-[#FBF6E9] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7D5B14]">
                          {stage.milestoneTag}
                        </span>
                      </div>

                      <div className="mt-4 grid gap-2 border-t border-[#E3E0D8] pt-4 sm:grid-cols-3">
                        {stage.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#3D4B63]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C89B3C]" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
