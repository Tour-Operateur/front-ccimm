"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, IconFrame } from "../../Components/UI";

// ── Types ──────────────────────────────────────────────────────────────────
type Status = "ouvert" | "cloture" | "attribue";
type Secteur = "Agro-industrie" | "Mines & Métaux" | "Textile" | "BTP & Travaux" | "Services" | "Technologie";

interface AppelOffre {
  id: string;
  ref: string;
  titre: string;
  secteur: Secteur;
  publie: string;
  cloture: string;
  budget: string;
  status: Status;
  description: string;
  pays: "Madagascar" | "Maroc";
}

// ── Mock data ──────────────────────────────────────────────────────────────
const appels: AppelOffre[] = [
  {
    id: "ao-001",
    ref: "AO/MAD/2024/001",
    titre: "Fourniture d'équipements agricoles pour coopératives rurales",
    secteur: "Agro-industrie",
    publie: "12 jan. 2024",
    cloture: "15 fév. 2024",
    budget: "€ 850 000",
    status: "ouvert",
    description: "Acquisition de matériels de transformation agro-alimentaire pour 12 coopératives dans les régions Vakinankaratra et Itasy.",
    pays: "Madagascar",
  },
  {
    id: "ao-002",
    ref: "AO/MAR/2024/015",
    titre: "Étude de marché secteur textile Casablanca-Settat",
    secteur: "Textile",
    publie: "05 jan. 2024",
    cloture: "20 fév. 2024",
    budget: "€ 120 000",
    status: "ouvert",
    description: "Mission de conseil pour l'analyse des opportunités d'exportation textile malgache vers le marché marocain.",
    pays: "Maroc",
  },
  {
    id: "ao-003",
    ref: "AO/MAD/2023/089",
    titre: "Construction entrepôts logistiques port de Toamasina",
    secteur: "BTP & Travaux",
    publie: "18 oct. 2023",
    cloture: "10 jan. 2024",
    budget: "€ 2 400 000",
    status: "attribue",
    description: "Réalisation de 4 entrepôts frigorifiques et d'un hangar de stockage sec au sein de la zone portuaire.",
    pays: "Madagascar",
  },
  {
    id: "ao-004",
    ref: "AO/MAR/2024/022",
    titre: "Plateforme numérique échanges commerciaux bilatéraux",
    secteur: "Technologie",
    publie: "20 jan. 2024",
    cloture: "28 fév. 2024",
    budget: "€ 340 000",
    status: "ouvert",
    description: "Développement d'une marketplace B2B dédiée aux transactions entre opérateurs malgaches et marocains.",
    pays: "Maroc",
  },
  {
    id: "ao-005",
    ref: "AO/MAD/2023/071",
    titre: "Extraction et traitement minerais de chrome",
    secteur: "Mines & Métaux",
    publie: "02 sep. 2023",
    cloture: "15 nov. 2023",
    budget: "€ 5 200 000",
    status: "cloture",
    description: "Partenariat technique pour l'exploitation d'un gisement de chrome dans la région d'Antsiranana.",
    pays: "Madagascar",
  },
  {
    id: "ao-006",
    ref: "AO/MAR/2024/008",
    titre: "Formation professionnelle en commerce international",
    secteur: "Services",
    publie: "08 jan. 2024",
    cloture: "05 mar. 2024",
    budget: "€ 75 000",
    status: "ouvert",
    description: "Programme de formation certifiante pour 60 professionnels malgaches aux pratiques du commerce international.",
    pays: "Maroc",
  },
];

const STATUS_CONFIG: Record<Status, { label: string; bg: string; text: string; dot: string }> = {
  ouvert:   { label: "Ouvert",    bg: "bg-green-100",  text: "text-green-700",  dot: "bg-green-500"  },
  cloture:  { label: "Clôturé",   bg: "bg-gray-100",   text: "text-gray-500",   dot: "bg-gray-400"   },
  attribue: { label: "Attribué",  bg: "bg-amber-100",  text: "text-amber-700",  dot: "bg-amber-500"  },
};

const SECTEURS: Secteur[] = ["Agro-industrie", "Mines & Métaux", "Textile", "BTP & Travaux", "Services", "Technologie"];

const SECTEUR_ICONS: Record<Secteur, string> = {
  "Agro-industrie": "leaf",
  "Mines & Métaux": "customs",
  "Textile":        "contacts",
  "BTP & Travaux":  "chart",
  "Services":       "contacts",
  "Technologie":    "chart",
};

// ── Component ──────────────────────────────────────────────────────────────
export default function AppelsOffrePage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroO = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const [statusFilter, setStatusFilter] = useState<Status | "tous">("tous");
  const [secteurFilter, setSecteurFilter] = useState<Secteur | "tous">("tous");
  const [paysFilter, setPaysFilter] = useState<"tous" | "Madagascar" | "Maroc">("tous");
  const [selected, setSelected] = useState<AppelOffre | null>(null);

  const filtered = appels.filter(a =>
    (statusFilter === "tous" || a.status === statusFilter) &&
    (secteurFilter === "tous" || a.secteur === secteurFilter) &&
    (paysFilter === "tous" || a.pays === paysFilter)
  );

  const openCount  = appels.filter(a => a.status === "ouvert").length;
  const totalBudget = appels
    .filter(a => a.status === "ouvert")
    .reduce((sum, a) => sum + parseFloat(a.budget.replace(/[^0-9.]/g, "")), 0);

  return (
    <div className="bg-white text-gray-900 min-h-screen">

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative overflow-hidden bg-white" style={{ minHeight: "70svh" }}>
        {/* Grid watermark */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(#C1121F 1px,transparent 1px),linear-gradient(90deg,#C1121F 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }} />
        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "linear-gradient(90deg,#C1121F,#1B4332)" }} />

        {/* Ghost letters */}
        <div
          className="absolute right-[-40px] top-[5%] select-none pointer-events-none opacity-[0.04]"
          style={{ fontSize: "clamp(180px,24vw,360px)", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.06em", color: "#C1121F" }}
          aria-hidden
        >AO</div>

        <motion.div
          style={{ y: heroY, opacity: heroO, minHeight: "70svh", paddingTop: "8rem", paddingBottom: "4rem" }}
          className="relative max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col justify-center"
        >
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-6 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Opportunités › Appels d'Offre
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight text-gray-900">
              Appels d'Offres<br />
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
              Consultez et répondez aux appels d'offre émis par les opérateurs 
              malgaches et marocains. Filtrez par secteur, statut ou pays d'origine 
              et téléchargez les dossiers de candidature.
            </p>
          </Reveal>
        </motion.div>
      </section>


      {/* ── MAIN CONTENT: FILTERS (LEFT) + CARDS (RIGHT) ── */}
      <section className="px-6 md:px-10 py-8 max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* ── FILTERS SIDEBAR (LEFT) ── */}
         

          {/* ── CARDS LIST (RIGHT) ── */}
          <div className="flex-1">
            <div className="space-y-4">
              {filtered.length === 0 && (
                <div className="text-center py-20 text-gray-400 text-sm border border-gray-200 bg-gray-50">
                  Aucun appel d'offre ne correspond à vos critères.
                </div>
              )}
              {filtered.map((ao, i) => {
                const sc = STATUS_CONFIG[ao.status];
                return (
                  <Reveal key={ao.id} delay={i * 80}>
                    <div
                      className="group border border-gray-200 hover:border-[#C1121F] transition-all bg-white cursor-pointer"
                      onClick={() => setSelected(selected?.id === ao.id ? null : ao)}
                    >
                      {/* Card header */}
                      <div className="flex items-start gap-4 p-6">
                        <div className="p-3 bg-gray-100 group-hover:bg-red-50 transition-colors rounded-none flex-shrink-0">
                          <IconFrame name={SECTEUR_ICONS[ao.secteur] as any} color="#C1121F" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="text-[10px] font-mono text-gray-400">{ao.ref}</span>
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-none ${sc.bg} ${sc.text}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                              {sc.label}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 font-medium rounded-none">
                              {ao.pays}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-none">
                              {ao.secteur}
                            </span>
                          </div>
                          <h3 className="text-base font-semibold text-gray-900 leading-snug">{ao.titre}</h3>
                        </div>
                        <div className="hidden md:flex flex-col items-end flex-shrink-0 gap-1 text-right">
                          <span className="text-lg font-bold text-[#C1121F]">{ao.budget}</span>
                        </div>
                      </div>

                      {/* Dates row */}
                      <div className="flex flex-wrap gap-6 px-6 pb-4 border-t border-gray-100 pt-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">Publié le</p>
                          <p className="text-sm text-gray-700 font-medium">{ao.publie}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">Clôture</p>
                          <p className={`text-sm font-medium ${ao.status === "ouvert" ? "text-red-600" : "text-gray-500"}`}>{ao.cloture}</p>
                        </div>
                        <div className="md:hidden ml-auto">
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">Budget</p>
                          <p className="text-sm font-bold text-[#C1121F]">{ao.budget}</p>
                        </div>
                        <div className="ml-auto flex items-center gap-3">
                          
                          <span className="text-gray-300">|</span>
                          <button
                            className="text-xs uppercase tracking-widest font-bold text-gray-600 hover:text-[#C1121F] transition-colors"
                            onClick={e => { e.stopPropagation(); setSelected(selected?.id === ao.id ? null : ao); }}
                          >
                            {selected?.id === ao.id ? "Fermer ▲" : "Détails ▼"}
                          </button>
                        </div>
                      </div>

                      {/* Expandable details */}
                      {selected?.id === ao.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="border-t border-gray-200 px-6 py-6 bg-gray-50"
                        >
                          <p className="text-sm text-gray-600 mb-6 leading-relaxed">{ao.description}</p>
                          <div className="flex flex-wrap gap-3">
                            <button className="px-5 py-2.5 bg-[#C1121F] text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors rounded-none">
                              Soumettre une offre
                            </button>
                            <button className="px-5 py-2.5 border border-gray-300 text-gray-700 text-xs font-bold uppercase tracking-widest hover:border-[#C1121F] hover:text-[#C1121F] transition-all rounded-none">
                              Télécharger le cahier des charges
                            </button>
                            <button className="px-5 py-2.5 border border-gray-300 text-gray-700 text-xs font-bold uppercase tracking-widest hover:border-gray-500 transition-all rounded-none">
                              Poser une question
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
           <div className="lg:w-72 flex-shrink-0">
            <Reveal delay={0}>
              <div className="sticky top-8 space-y-6">
                <div className="border border-gray-200 bg-white p-5">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">
                    Filtrer par
                  </h3>
                  
                  {/* Statut filter */}
                  <div className="mb-6">
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-3">Statut</p>
                    <div className="space-y-2">
                      {(["tous", "ouvert", "cloture", "attribue"] as const).map(s => (
                        <button
                          key={s}
                          onClick={() => setStatusFilter(s)}
                          className={`w-full px-3 py-2 text-xs font-semibold uppercase tracking-wider border transition-all rounded-none text-left ${
                            statusFilter === s
                              ? "bg-[#C1121F] text-white border-[#C1121F]"
                              : "bg-white text-gray-600 border-gray-200 hover:border-[#C1121F]"
                          }`}
                        >
                          {s === "tous" ? "Tous les statuts" : STATUS_CONFIG[s].label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pays filter */}
                  <div className="mb-6">
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-3">Pays</p>
                    <div className="space-y-2">
                      {(["tous", "Madagascar", "Maroc"] as const).map(p => (
                        <button
                          key={p}
                          onClick={() => setPaysFilter(p)}
                          className={`w-full px-3 py-2 text-xs font-semibold uppercase tracking-wider border transition-all rounded-none text-left ${
                            paysFilter === p
                              ? "bg-[#1B4332] text-white border-[#1B4332]"
                              : "bg-white text-gray-600 border-gray-200 hover:border-[#1B4332]"
                          }`}
                        >
                          {p === "tous" ? "Tous les pays" : p}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Secteur filter */}
                  <div className="mb-6">
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-3">Secteur</p>
                    <select
                      value={secteurFilter}
                      onChange={e => setSecteurFilter(e.target.value as any)}
                      className="w-full px-3 py-2 text-xs border border-gray-200 bg-white text-gray-700 rounded-none focus:outline-none focus:border-[#C1121F]"
                    >
                      <option value="tous">Tous les secteurs</option>
                      {SECTEURS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  {/* Reset filters */}
                  {(statusFilter !== "tous" || secteurFilter !== "tous" || paysFilter !== "tous") && (
                    <button
                      onClick={() => {
                        setStatusFilter("tous");
                        setSecteurFilter("tous");
                        setPaysFilter("tous");
                      }}
                      className="w-full text-center text-[10px] uppercase tracking-widest text-gray-400 hover:text-[#C1121F] transition-colors"
                    >
                      Réinitialiser les filtres
                    </button>
                  )}
                </div>

                {/* Results count */}
                <div className="border border-gray-200 bg-gray-50 p-5 text-center">
                  <p className="text-xs text-gray-500">
                    <span className="text-2xl font-bold text-[#C1121F] block mb-1">{filtered.length}</span>
                    résultat{filtered.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PUBLISH CTA ── */}
      <section className="px-6 md:px-10 py-20 max-w-[1200px] mx-auto mt-12 border-t border-gray-100">
        <Reveal delay={0}>
          <div className="bg-gray-900 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{
              backgroundImage: "linear-gradient(#C1121F 1px,transparent 1px),linear-gradient(90deg,#C1121F 1px,transparent 1px)",
              backgroundSize: "32px 32px",
            }} />
            <div className="relative">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Pour les entreprises</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Publiez votre appel d'offre</h2>
              <p className="text-gray-400 text-sm max-w-md">
                Vous cherchez des partenaires ou prestataires ? Diffusez votre appel d'offre 
                auprès des membres de la CCI et du réseau franco-marocain-malgache.
              </p>
            </div>
            <div className="relative flex flex-col gap-3 flex-shrink-0">
              <button className="px-8 py-3.5 bg-[#C1121F] text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors rounded-none whitespace-nowrap">
                Déposer un appel d'offre
              </button>
              <button className="px-8 py-3.5 border border-gray-600 text-gray-300 text-xs font-bold uppercase tracking-widest hover:border-white hover:text-white transition-all rounded-none whitespace-nowrap">
                En savoir plus
              </button>
            </div>
          </div>
        </Reveal>
      </section>

    </div>
  );
}