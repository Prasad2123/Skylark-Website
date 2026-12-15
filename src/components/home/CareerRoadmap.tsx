"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { HOME_ROADMAP_STAGES } from "@/data/homeData";

export function CareerRoadmap() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section className="border-b border-[#DDDAD2] bg-[#F1EFEA] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              02 / TRAINING PROGRESSION
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
              Five Stages from First Program to Technical Interview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
              Every Skylark batch follows a clear sequence: first logic tracing,
              then your chosen technology stack, weekly communication drills,
              an audited internship project, and final interview preparation.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-[#DDDAD2] border-y border-[#DDDAD2] bg-white">
          {HOME_ROADMAP_STAGES.map((stage, idx) => {
            const isSelected = activeStage === idx;
            return (
              <div
                key={stage.stageNumber}
                onClick={() => setActiveStage(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveStage(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isSelected}
                className={`cursor-pointer border-l-[3px] p-5 transition-colors duration-150 sm:p-6 ${
                  isSelected
                    ? "border-l-[#B88928] bg-[#F9F8F5]"
                    : "border-l-transparent bg-white hover:bg-[#F9F8F5]"
                }`}
              >
                <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
                  <div className="flex items-baseline gap-4 lg:col-span-5">
                    <span
                      className={`font-mono text-2xl font-bold ${
                        isSelected ? "text-[#B88928]" : "text-[#0F2040]"
                      }`}
                    >
                      {stage.stageNumber}
                    </span>
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                        {stage.milestoneTag}
                      </p>
                      <h3 className="mt-0.5 font-heading text-lg font-bold text-[#0D172A]">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#334155]">
                        {stage.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="grid gap-2.5 sm:grid-cols-3 lg:col-span-7 lg:pt-1">
                    {stage.deliverables.map((item) => (
                      <li
                        key={item}
                        className="border-l border-[#DDDAD2] pl-3 text-xs leading-relaxed text-[#334155]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
