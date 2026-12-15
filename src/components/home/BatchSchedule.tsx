"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { BatchSlotFilter, UPCOMING_LIVE_BATCHES } from "@/data/homeData";

const SLOT_FILTERS: BatchSlotFilter[] = [
  "All Slots",
  "Weekday Morning",
  "Weekday Evening",
  "Weekend Batches",
];

export function BatchSchedule() {
  const [selectedSlot, setSelectedSlot] =
    useState<BatchSlotFilter>("All Slots");

  const visibleBatches = useMemo(() => {
    if (selectedSlot === "All Slots") return UPCOMING_LIVE_BATCHES;
    return UPCOMING_LIVE_BATCHES.filter((b) => b.slotType === selectedSlot);
  }, [selectedSlot]);

  return (
    <section className="border-b border-[#DDDAD2] bg-[#F9F8F5] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="border-l-2 border-[#B88928] pl-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                04 / BATCH CALENDAR
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0D172A] sm:text-3xl">
                Upcoming Batch Schedule &amp; Demo Dates
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#334155] sm:text-base">
                Pick a morning, evening, or weekend cohort that fits your
                college or office schedule and sit in for 2 free demo lectures.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SLOT_FILTERS.map((slot) => {
                const active = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                      active
                        ? "border-[#0F2040] bg-[#0F2040] text-white"
                        : "border-[#DDDAD2] bg-white text-[#334155] hover:border-[#B88928] hover:text-[#0D172A]"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 overflow-hidden rounded-md border border-[#DDDAD2] bg-white">
          {/* Desktop / Tablet Scannable Schedule Table */}
          <table className="hidden w-full border-collapse text-left md:table">
            <thead>
              <tr className="border-b border-[#DDDAD2] bg-[#F1EFEA] font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                <th className="px-5 py-3.5">Course</th>
                <th className="px-5 py-3.5">Start Date</th>
                <th className="px-5 py-3.5">Timing</th>
                <th className="px-5 py-3.5">Mode &amp; Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDDAD2] text-sm">
              {visibleBatches.map((batch) => (
                <tr
                  key={batch.id}
                  className="transition-colors duration-150 hover:bg-[#F9F8F5]"
                >
                  <td className="px-5 py-4">
                    <Link
                      href={`/courses/${batch.courseSlug}`}
                      prefetch={true}
                      className="font-heading font-bold text-[#0D172A] hover:text-[#9E731D]"
                    >
                      {batch.courseTitle}
                    </Link>
                  </td>
                  <td className="px-5 py-4 font-mono text-xs font-semibold text-[#0D172A]">
                    {batch.startDate}
                  </td>
                  <td className="px-5 py-4 font-mono text-xs text-[#334155]">
                    {batch.slotType} | {batch.timing}
                  </td>
                  <td className="px-5 py-4 text-xs text-[#334155]">
                    {batch.mode} ·{" "}
                    <span
                      className={
                        batch.seatStatus === "Filling Fast"
                          ? "font-semibold text-[#9E731D]"
                          : "font-semibold text-[#0F2040]"
                      }
                    >
                      {batch.seatStatus}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/contact?course=${encodeURIComponent(batch.courseSlug)}#register`}
                      prefetch={true}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0F2040] transition-colors hover:text-[#9E731D]"
                    >
                      <span>Book Demo</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#B88928]" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile Hairline List */}
          <div className="divide-y divide-[#DDDAD2] md:hidden">
            {visibleBatches.map((batch) => (
              <div key={batch.id} className="space-y-2 p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-semibold text-[#0D172A]">
                    Starts {batch.startDate}
                  </span>
                  <span
                    className={
                      batch.seatStatus === "Filling Fast"
                        ? "font-semibold text-[#9E731D]"
                        : "font-semibold text-[#0F2040]"
                    }
                  >
                    {batch.seatStatus}
                  </span>
                </div>
                <Link
                  href={`/courses/${batch.courseSlug}`}
                  prefetch={true}
                  className="block font-heading text-base font-bold text-[#0D172A]"
                >
                  {batch.courseTitle}
                </Link>
                <p className="font-mono text-xs text-[#64748B]">
                  {batch.slotType} | {batch.timing}
                </p>
                <p className="text-xs text-[#334155]">
                  {batch.mode} · Pradhikaran, Nigdi
                </p>
                <div className="pt-1">
                  <Link
                    href={`/contact?course=${encodeURIComponent(batch.courseSlug)}#register`}
                    prefetch={true}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0F2040]"
                  >
                    <span>Book Free Demo</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B88928]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
