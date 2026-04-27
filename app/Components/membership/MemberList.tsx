"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import MemberCard, { type Member } from "./MemberCard";

const ITEMS_PER_PAGE = 4;

const members: Member[] = [
  {
    name: "Atlas Group",
    sector: "Import / Export",
    description:
      "Leader du commerce bilateral de produits agricoles avec une forte presence a l'international.",
    joinedYear: 2018,
    country: "Maroc",
    employees: "250+",
    projects: 12,
  },
  {
    name: "Madagascar Industries",
    sector: "Industrie",
    description:
      "Specialisee dans la transformation industrielle et l'agro-industrie pour les marches regionaux.",
    joinedYear: 2019,
    country: "Madagascar",
    employees: "180+",
    projects: 8,
  },
  {
    name: "Tech Solutions Africa",
    sector: "Technologie",
    description:
      "Solutions numeriques dediees a la transformation digitale des entreprises africaines.",
    joinedYear: 2020,
    country: "Maroc",
    employees: "120+",
    projects: 15,
  },
  {
    name: "Banque Bilaterale",
    sector: "Finance",
    description:
      "Services financiers specialises pour les investissements et echanges entre Madagascar et le Maroc.",
    joinedYear: 2017,
    country: "Madagascar",
    employees: "300+",
    projects: 20,
  },
  {
    name: "Logisud Transit",
    sector: "Logistique",
    description:
      "Organisation de flux import-export, transit portuaire et accompagnement douanier pour les PME.",
    joinedYear: 2021,
    country: "Maroc",
    employees: "90+",
    projects: 11,
  },
  {
    name: "Green Habitat Conseil",
    sector: "BTP / Immobilier",
    description:
      "Cabinet de conseil en amenagement, immobilier d'entreprise et construction durable.",
    joinedYear: 2022,
    country: "Madagascar",
    employees: "45+",
    projects: 6,
  },
];

export default function MembersList() {
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("Tous les secteurs");
  const [currentPage, setCurrentPage] = useState(1);

  const sectors = [
    "Tous les secteurs",
    ...new Set(members.map((member) => member.sector)),
  ];

  const filteredMembers = members.filter((member) => {
    const query = search.trim().toLowerCase();
    const matchesSector =
      sector === "Tous les secteurs" || member.sector === sector;
    const matchesSearch =
      query.length === 0 ||
      [member.name, member.sector, member.country, member.description]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(query));

    return matchesSector && matchesSearch;
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [search, sector]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMembers.length / ITEMS_PER_PAGE),
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedMembers = filteredMembers.slice(
    (safeCurrentPage - 1) * ITEMS_PER_PAGE,
    safeCurrentPage * ITEMS_PER_PAGE,
  );
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <section
      id="members"
      className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white px-6 py-20 lg:py-24"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute left-10 top-10 h-32 w-32 rounded-full bg-[#1B4332]"></div>
        <div className="absolute bottom-10 right-10 h-48 w-48 rounded-full bg-[#C1121F]"></div>
        <div className="absolute left-1/3 top-1/2 h-24 w-24 rounded-full bg-[#1B4332]"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#1B4332]/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#C1121F] animate-pulse"></span>
            <span className="text-sm font-semibold text-[#1B4332]">
              ANNUAIRE DES MEMBRES
            </span>
          </div>

          <h2 className="mb-6 text-4xl font-bold text-[#1B4332] md:text-5xl lg:text-6xl">
            Les entreprises membres de la CCI
          </h2>
          <p className="mx-auto mb-8 max-w-4xl text-xl leading-relaxed text-gray-600">
            Consultez l&apos;annuaire des entreprises adherentes, identifiez les
            expertises presentes dans le reseau et trouvez plus facilement les
            partenaires adaptes a vos besoins.
          </p>

          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="border border-gray-100 bg-white p-4 shadow-sm">
              <div className="text-2xl font-bold text-[#1B4332]">
                {members.length}
              </div>
              <div className="text-sm text-gray-600">Entreprises membres</div>
            </div>
            <div className="border border-gray-100 bg-white p-4 shadow-sm">
              <div className="text-2xl font-bold text-[#1B4332]">
                {sectors.length - 1}
              </div>
              <div className="text-sm text-gray-600">Secteurs representes</div>
            </div>
            <div className="border border-gray-100 bg-white p-4 shadow-sm">
              <div className="text-2xl font-bold text-[#1B4332]">2</div>
              <div className="text-sm text-gray-600">Pays connectes</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 grid gap-4 border border-[#1B4332]/12 bg-white p-5 shadow-[0_14px_40px_rgba(27,67,50,0.08)] md:grid-cols-[minmax(0,1.6fr)_280px_auto] md:items-end"
        >
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[#1B4332]">
              Rechercher une entreprise
            </span>
            <div className="flex items-center gap-3 border border-gray-300 bg-white px-4 py-3 transition-colors focus-within:border-[#1B4332]">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="m21 21-4.35-4.35m1.85-5.15a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Nom, secteur, pays, activite..."
                className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[#1B4332]">
              Filtrer par secteur
            </span>
            <select
              value={sector}
              onChange={(event) => setSector(event.target.value)}
              className="w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition-colors focus:border-[#1B4332]"
            >
              {sectors.map((sectorOption) => (
                <option key={sectorOption} value={sectorOption}>
                  {sectorOption}
                </option>
              ))}
            </select>
          </label>

          <div className="border border-[#1B4332]/20 bg-[#1B4332]/4 px-4 py-4 text-sm text-gray-600">
            <span className="block text-2xl font-bold text-[#1B4332]">
              {filteredMembers.length}
            </span>
            resultat{filteredMembers.length > 1 ? "s" : ""} affiche
            {filteredMembers.length > 1 ? "s" : ""}
          </div>
        </motion.div>

        {filteredMembers.length > 0 ? (
          <>
            <div className="mb-8 flex items-center justify-between border-b border-[#1B4332]/10 pb-4 text-sm text-gray-500">
              <p>
                Page {safeCurrentPage} sur {totalPages}
              </p>
              <p>
                {filteredMembers.length} entreprise
                {filteredMembers.length > 1 ? "s" : ""} trouvee
                {filteredMembers.length > 1 ? "s" : ""}
              </p>
            </div>

            <div className="mb-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {paginatedMembers.map((member, i) => (
                <motion.div
                  key={`${member.name}-${member.sector}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="group"
                >
                  <MemberCard member={member} />
                </motion.div>
              ))}
            </div>

            {totalPages > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-20 flex flex-wrap items-center justify-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                  disabled={safeCurrentPage === 1}
                  className="border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#1B4332]/5 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Prec.
                </button>

                <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
                  {pageNumbers.map((pageNumber) => {
                    const isActive = pageNumber === safeCurrentPage;

                    return (
                      <button
                        key={pageNumber}
                        type="button"
                        onClick={() => setCurrentPage(pageNumber)}
                        aria-current={isActive ? "page" : undefined}
                        className={
                          isActive
                            ? "min-h-11 min-w-11 border border-[#1B4332] bg-[#1B4332] px-4 py-3 text-sm font-semibold text-white"
                            : "min-h-11 min-w-11 border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#1B4332]/5"
                        }
                      >
                        {pageNumber}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((page) => Math.min(totalPages, page + 1))
                  }
                  disabled={safeCurrentPage === totalPages}
                  className="border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#1B4332]/5 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Suiv.
                </button>
              </motion.div>
            )}
          </>
        ) : (
          <div className="mb-20 border border-dashed border-[#1B4332]/20 bg-white px-6 py-16 text-center shadow-sm">
            <p className="text-xl font-semibold text-[#1B4332]">
              Aucun membre ne correspond a votre recherche.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Essayez un autre mot-cle ou reinitialisez le filtre secteur pour
              voir l&apos;ensemble de l&apos;annuaire.
            </p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <div className="relative overflow-hidden bg-gradient-to-r from-[#1B4332] to-[#1B4332]/90 p-12 text-white">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10">
              <h3 className="mb-6 text-3xl font-bold md:text-4xl">
                Vous souhaitez rejoindre l&apos;annuaire ?
              </h3>
              <p className="mx-auto mb-8 max-w-3xl text-xl text-gray-200">
                Valorisez votre entreprise aupres de la communaute CCI et
                developpez votre visibilite aupres d&apos;un reseau qualifie
                d&apos;acteurs economiques.
              </p>

              <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
                <a href="#membership-form">
                  <button className="flex items-center gap-3 bg-[#C1121F] px-10 py-4 font-semibold text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#C1121F]/90">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                    Postuler maintenant
                  </button>
                </a>
                <button className="flex items-center gap-3 border-2 border-white px-10 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#1B4332]">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  En savoir plus
                </button>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-8 text-center md:grid-cols-3">
                <div>
                  <div className="mb-2 text-3xl font-bold">48h</div>
                  <div className="text-sm text-gray-300">Delai de reponse</div>
                </div>
                <div>
                  <div className="mb-2 text-3xl font-bold">100%</div>
                  <div className="text-sm text-gray-300">Visibilite membre</div>
                </div>
                <div>
                  <div className="mb-2 text-3xl font-bold">24/7</div>
                  <div className="text-sm text-gray-300">Support dedie</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
