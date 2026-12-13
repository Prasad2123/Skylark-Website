"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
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
    <section className="border-t border-[#E3E0D8] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7D5B14]">
                UPCOMING LIVE COHORTS
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold leading-[1.15] text-[#0A162E] sm:text-4xl">
                Upcoming Live Batches &amp; Demo Schedule
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#3D4B63] sm:text-base">
                Pick a morning, evening, or weekend cohort that fits your
                college or work routine and attend 2 free live demo lectures.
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
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? "border-[#C89B3C]/60 bg-[#0C1B3A] text-white shadow-sm"
                        : "border-[#E3E0D8] bg-[#F8F7F4] text-[#3D4B63] hover:border-[#C89B3C] hover:text-[#0A162E]"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleBatches.map((batch, idx) => (
            <Reveal key={batch.id} delayMs={(idx % 3) * 60}>
              <article className="card-editorial flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E3E0D8] bg-[#F8F7F4] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0A162E]">
                      <Calendar className="h-3.5 w-3.5 text-[#C89B3C]" />
                      {batch.startDate}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        batch.seatStatus === "Filling Fast"
                          ? "border-[#E9D7AD] bg-[#FBF6E9] text-[#7D5B14]"
                          : "border-[#E3E0D8] bg-[#F8F7F4] text-[#0C1B3A]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          batch.seatStatus === "Filling Fast"
                            ? "bg-[#C89B3C]"
                            : "bg-emerald-600"
                        }`}
                      />
                      {batch.seatStatus}
                    </span>
                  </div>

                  <Link
                    href={`/courses/${batch.courseSlug}`}
                    prefetch={true}
                    className="mt-4 block font-heading text-lg font-bold text-[#0A162E] transition-colors hover:text-[#0C1B3A]"
                  >
                    {batch.courseTitle}
                  </Link>

                  <div className="mt-3 space-y-2 text-xs text-[#3D4B63]">
                    <p className="flex items-center gap-2 font-mono font-medium">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#C89B3C]" />
                      <span>
                        {batch.slotType} · {batch.timing}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0C1B3A]" />
                      <span>{batch.mode} · Pradhikaran, Nigdi</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#F1EFEA] pt-4">
                  <Link
                    href={`/contact?course=${encodeURIComponent(batch.courseSlug)}#register`}
                    prefetch={true}
                    className="btn-navy btn-gold-sheen group inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                  >
                    <span>Book Free Demo</span>
                    <ArrowRight className="h-4 w-4 text-[#E8C872] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
