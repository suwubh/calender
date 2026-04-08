"use client";

import dynamic from "next/dynamic";

function CalendarSheetFallback() {
  return (
    <div className="mx-auto w-full max-w-[40.5rem]">
      <div className="min-h-[39.25rem] rounded-[1.2rem] border border-[rgba(88,70,54,0.12)] bg-[rgba(255,250,244,0.82)] p-3 shadow-[0_32px_70px_rgba(77,58,41,0.18)]">
        <div className="h-[11rem] rounded-[1rem] bg-gradient-to-b from-[#f7e2c8] to-[#fff9f1]" />
        <div className="mt-3 grid gap-3 md:grid-cols-[minmax(11.8rem,0.72fr)_minmax(0,1.28fr)]">
          <div className="rounded-[1rem] bg-[rgba(255,255,255,0.44)] p-3">
            <div className="h-3 w-16 rounded-full bg-[rgba(79,61,47,0.12)]" />
            <div className="mt-2 h-5 w-28 rounded-full bg-[rgba(39,31,25,0.12)]" />
            <div className="mt-4 h-32 rounded-[0.8rem] bg-[rgba(255,255,255,0.7)]" />
            <div className="mt-4 rounded-[0.8rem] bg-[rgba(255,255,255,0.7)] p-3">
              <div className="h-3 w-24 rounded-full bg-[rgba(79,61,47,0.12)]" />
              <div className="mt-3 h-20 rounded-[0.7rem] bg-[rgba(255,255,255,0.85)]" />
            </div>
          </div>
          <div className="rounded-[1rem] bg-[rgba(255,255,255,0.44)] p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="h-3 w-20 rounded-full bg-[rgba(79,61,47,0.12)]" />
                <div className="mt-2 h-5 w-32 rounded-full bg-[rgba(39,31,25,0.12)]" />
              </div>
              <div className="flex gap-2">
                <span className="h-9 w-9 rounded-full bg-[rgba(255,255,255,0.85)]" />
                <span className="h-9 w-9 rounded-full bg-[rgba(255,255,255,0.85)]" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-1.5">
              {Array.from({ length: 7 }, (_, index) => (
                <span
                  key={`weekday-${index}`}
                  className="h-3 rounded-full bg-[rgba(67,52,41,0.12)]"
                />
              ))}
            </div>
            <div className="mt-3 grid grid-cols-7 gap-1.5">
              {Array.from({ length: 42 }, (_, index) => (
                <span
                  key={`day-${index}`}
                  className="aspect-[1/1.18] rounded-[0.8rem] bg-[rgba(255,255,255,0.78)]"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const CalendarSheet = dynamic(
  () => import("@/components/CalendarSheet").then((module) => module.CalendarSheet),
  {
    ssr: false,
    loading: () => <CalendarSheetFallback />,
  },
);

export function CalendarSheetClient() {
  return <CalendarSheet />;
}
