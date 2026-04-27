"use client";

import { motion } from "motion/react";
import { Calendar, MapPin, CalendarPlus } from "lucide-react";
import { Event, badgeStyles } from "./data";

// ── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Formats a human-readable date string to the Google Calendar
 * "YYYYMMDD" (all-day) or "YYYYMMDDTHHmmssZ" (timed) format.
 *
 * This helper accepts ISO-8601 strings (e.g. "2025-06-14" or
 * "2025-06-14T09:00:00") as well as French-style "DD/MM/YYYY" dates.
 * Fall back to today if the string cannot be parsed.
 */
function toGCalDate(raw: string): string {
  let d: Date | null = null;

  // Try "DD/MM/YYYY" French format
  const frMatch = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (frMatch) {
    d = new Date(
      Number(frMatch[3]),
      Number(frMatch[2]) - 1,
      Number(frMatch[1])
    );
  } else {
    const parsed = new Date(raw);
    if (!isNaN(parsed.getTime())) d = parsed;
  }

  if (!d) d = new Date();

  const pad = (n: number) => String(n).padStart(2, "0");
  const year = d.getFullYear();
  const month = pad(d.getMonth() + 1);
  const day = pad(d.getDate());

  // All-day event: just the date
  return `${year}${month}${day}`;
}

/**
 * Builds a Google Calendar "add event" URL for the given event.
 * The end date is set to the following day (all-day convention).
 */
function buildGCalUrl(event: Event): string {
  const start = toGCalDate(event.date);

  // Increment day for the exclusive end date required by Google Calendar
  const startDate = new Date(
    Number(start.slice(0, 4)),
    Number(start.slice(4, 6)) - 1,
    Number(start.slice(6, 8))
  );
  startDate.setDate(startDate.getDate() + 1);
  const endPad = (n: number) => String(n).padStart(2, "0");
  const end = `${startDate.getFullYear()}${endPad(startDate.getMonth() + 1)}${endPad(startDate.getDate())}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${start}/${end}`,
    details: event.description,
    location: event.location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function EventCard({
  event,
  index,
}: {
  event: Event;
  index: number;
}) {
  const calUrl = buildGCalUrl(event);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col bg-white overflow-hidden
                 shadow-[0_2px_16px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.13)]
                 transition-shadow duration-300 cursor-pointer"
    >
      {/* ── Image ── */}
      <div className="relative overflow-hidden h-[220px] shrink-0">
        <motion.img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.04 }}
        />

        {/* Badge */}
        <span
          className={`absolute top-3 right-3 px-2.5 py-1 text-[11px] font-bold
                      tracking-[0.1em] uppercase rounded-sm ${badgeStyles[event.badge]}`}
        >
          {event.badge}
        </span>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 px-5 pt-4 pb-6 gap-3">
        {/* Meta */}
        <div className="flex items-center gap-4 text-[13px] text-gray-500">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-[#C1121F] shrink-0" strokeWidth={2} />
            {event.date}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-[#C1121F] shrink-0" strokeWidth={2} />
            {event.location}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[18px] font-bold leading-[1.25] text-gray-900 tracking-tight">
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-[14px] text-gray-500 leading-relaxed flex-1">
          {event.description}
        </p>

        {/* ── Google Calendar CTA ── */}
        <motion.a
          href={calUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ajouter "${event.title}" à Google Agenda`}
          className="mt-2 inline-flex items-center justify-center gap-2
                     px-4 py-2.5 rounded-sm
                     bg-white border border-[#C1121F] text-[#C1121F]
                     text-[13px] font-semibold tracking-wide
                     hover:bg-[#C1121F] hover:text-white
                     focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                     focus-visible:outline-[#C1121F]
                     transition-colors duration-200 no-underline
                     group/cal"
          whileTap={{ scale: 0.97 }}
        >
          <CalendarPlus
            size={15}
            strokeWidth={2}
            className="shrink-0 transition-transform duration-200
                       group-hover/cal:scale-110"
          />
          Ajouter à L'Agenda
        </motion.a>
      </div>

      {/* Bottom accent bar */}
      <div
        className="h-[3px] w-0 group-hover:w-full transition-all duration-500"
        style={{ background: "linear-gradient(90deg, #C1121F, #1B4332)" }}
      />
    </motion.article>
  );
}