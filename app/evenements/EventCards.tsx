"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import EventCard from "./EventCard";
import { events } from "./data";


export default function EventCards() {
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState("Tous");

  const filters = useMemo(
    () => ["Tous", ...new Set(events.map((event) => event.type))],
    []
  );

  const filteredEvents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return events.filter((event) => {
      const matchesType = activeType === "Tous" || event.type === activeType;

      if (!matchesType) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const haystack = [
        event.type,
        event.title,
        event.description,
        event.location,
        event.date,
        event.badge,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [activeType, query]);

  return (
    <div className="mx-auto max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 border border-[#d9e2dc] bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full lg:max-w-md">
            <label
              htmlFor="event-search"
              className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6f8178]"
            >
              Recherche
            </label>
            <div className="flex items-center gap-3 border border-[#d9e2dc] bg-[#fbfcfb] px-4 py-3 transition-colors focus-within:border-[#1B4332]">
              <Search size={16} className="shrink-0 text-[#C1121F]" strokeWidth={2} />
              <input
                id="event-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un evenement, une ville, un mot-cle..."
                className="w-full bg-transparent text-sm text-[#1B4332] outline-none placeholder:text-[#8a9992]"
              />
            </div>
          </div>

          <div className="flex-1">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6f8178]">
              Type d'evenement
            </p>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => {
                const isActive = filter === activeType;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveType(filter)}
                    className={`border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                      isActive
                        ? "border-[#1B4332] bg-[#1B4332] text-white"
                        : "border-[#d9e2dc] bg-white text-[#1B4332] hover:border-[#C1121F] hover:text-[#C1121F]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e6ece8] pt-4">
          <p className="text-sm text-[#576962]">
            {filteredEvents.length} evenement{filteredEvents.length > 1 ? "s" : ""} affiche
            {filteredEvents.length > 1 ? "s" : ""}
          </p>
          {(activeType !== "Tous" || query.trim()) && (
            <button
              type="button"
              onClick={() => {
                setActiveType("Tous");
                setQuery("");
              }}
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C1121F] transition-colors hover:text-[#1B4332]"
            >
              Reinitialiser les filtres
            </button>
          )}
        </div>
      </motion.div>

      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      ) : (
        <div className="border border-[#d9e2dc] bg-white px-6 py-10 text-center text-sm text-[#576962]">
          Aucun evenement ne correspond a votre recherche pour le moment.
        </div>
      )}
    </div>
  );
}
