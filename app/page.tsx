import { CalendarSheetClient } from "@/components/CalendarSheetClient";

export default function Home() {
  return (
    <main className="flex min-h-[100dvh] items-start justify-center overflow-x-hidden overflow-y-auto px-3 py-2 sm:px-4 sm:py-3 md:items-center lg:px-6">
      <div className="page-backdrop" aria-hidden="true" />
      <section className="mx-auto flex w-full max-w-[1120px] items-center justify-center">
        <CalendarSheetClient />
      </section>
    </main>
  );
}
