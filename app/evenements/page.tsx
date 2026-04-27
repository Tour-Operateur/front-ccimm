"use client";

import EventHero from "./EventHero";
import EventCards from "./EventCards";

export default function EventPage() {
  return (
    <main className="bg-gray-50 px-6 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <EventHero />
        <EventCards />
      </div>
    </main>
  );
}
