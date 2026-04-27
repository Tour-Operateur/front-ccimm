"use client";

import { motion } from "framer-motion";

export type Member = {
  name: string;
  sector: string;
  image?: string;
  description?: string;
  joinedYear?: number;
  country?: string;
  employees?: string;
  projects?: number;
};

export default function MemberCard({ member }: { member: Member }) {
  const initials = member.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="group flex h-full flex-col border border-[#1B4332]/10 bg-white p-6 shadow-[0_10px_30px_rgba(27,67,50,0.06)] transition-all duration-300 hover:border-[#1B4332]/25 hover:shadow-[0_16px_40px_rgba(27,67,50,0.12)]"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#1B4332]/10 bg-[#1B4332]/5 text-lg font-bold tracking-[0.14em] text-[#1B4332]">
            {initials || member.name.charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C1121F]">
              Entreprise membre
            </p>
            <h3 className="text-xl font-bold leading-tight text-[#1B4332] transition-colors duration-300 group-hover:text-[#163828]">
              {member.name}
            </h3>
            {member.country && (
              <p className="mt-2 text-sm text-gray-500">{member.country}</p>
            )}
          </div>
        </div>

        <span className="shrink-0 rounded-full bg-[#1B4332]/8 px-3 py-1 text-xs font-medium text-[#1B4332]">
          {member.sector}
        </span>
      </div>

      {member.description && (
        <p className="mt-5 flex-1 text-sm leading-7 text-gray-600">
          {member.description}
        </p>
      )}

      <div className="mt-6 flex items-center justify-between border-t border-[#1B4332]/10 pt-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">
            Secteur
          </p>
          <p className="mt-1 text-sm font-medium text-gray-700">
            {member.sector}
          </p>
        </div>

        <button className="inline-flex items-center gap-2 text-sm font-medium text-[#1B4332] transition-colors duration-200 hover:text-[#C1121F]">
          Voir la fiche
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </motion.article>
  );
}
