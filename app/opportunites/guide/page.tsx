"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, IconFrame } from "../../Components/UI";
import { useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────
type Category = "droit-societes" | "droit-travail" | "fiscalite" | "douanes" | "investissement" | "contentieux";
type Pays = "Madagascar" | "Maroc" | "comparatif";

interface GuideItem {
  id: string;
  title: string;
  category: Category;
  pays: Pays;
  summary: string;
  content: string;
  lastUpdate: string;
  author: string;
  icon: string;
}

// ── Mock data ──────────────────────────────────────────────────────────────
const guides: GuideItem[] = [
  {
    id: "guide-001",
    title: "Création d'entreprise à Madagascar",
    category: "droit-societes",
    pays: "Madagascar",
    summary: "Les différentes formes juridiques, démarches administratives et coûts pour créer son entreprise dans la Grande Île.",
    content: "Madagascar offre plusieurs formes juridiques pour les investisseurs : SARL (Société à Responsabilité Limitée), SA (Société Anonyme), Succursale, ou Bureau de Liaison. La procédure passe par l'IMEF (Institut Malagasy des Études Fiscales), le RCS (Registre du Commerce), et l'INSTAT pour le statistique. Les délais moyens sont de 15 à 30 jours ouvrés pour une immatriculation complète.",
    lastUpdate: "15 mars 2024",
    author: "Cabinet Fidariz",
    icon: "customs",
  },
  {
    id: "guide-002",
    title: "Code du travail marocain",
    category: "droit-travail",
    pays: "Maroc",
    summary: "Les droits et obligations des employeurs et salariés : contrats, durée du travail, congés, rupture et contentieux.",
    content: "Le Code du travail marocain (loi 65-99) régit les relations individuelles et collectives. Il définit les types de contrats (CDI, CDD, intérim), la durée légale (44h/semaine), les congés payés (1,5 jour par mois), la rupture (licenciement, démission) et les indemnités. Les entreprises de plus de 10 salariés doivent mettre en place un règlement intérieur.",
    lastUpdate: "02 jan. 2024",
    author: "Ministère du Travail Maroc",
    icon: "contacts",
  },
  {
    id: "guide-003",
    title: "Comparatif fiscal MADAGASCAR vs MAROC",
    category: "fiscalite",
    pays: "comparatif",
    summary: "Analyse comparative des impôts sur les sociétés, TVA, taxes locales et incitations fiscales dans les deux pays.",
    content: "Le taux d'IS à Madagascar est de 20% pour les sociétés (5% pour les jeunes entreprises de moins de 5 ans). Au Maroc, l'IS est de 20% également mais avec des tranches progressives. La TVA est à 20% dans les deux pays. Madagascar offre des zones franches (10 ans d'exonération) tandis que le Maroc propose la CIMR (Casablanca Finance City) et les ZFE (Zones Franches d'Exportation).",
    lastUpdate: "10 fév. 2024",
    author: "PwC Madagascar & Maroc",
    icon: "chart",
  },
  {
    id: "guide-004",
    title: "Procédures douanières et import/export",
    category: "douanes",
    pays: "comparatif",
    summary: "Régimes douaniers, documents requis, droits et taxes à l'importation et à l'exportation dans les deux pays.",
    content: "Les deux pays appliquent le Système Harmonisé (SH). À Madagascar, les droits d'importation varient de 0% à 30% selon la position tarifaire. Au Maroc, le Droit d'Importation (DI) moyenne 25%. Les documents communs : facture commerciale, connaissement, certificat d'origine, et déclaration d'importation. Des facilitateurs comme le GUCE (Guichet Unique) existent dans les deux pays.",
    lastUpdate: "28 déc. 2023",
    author: "Direction Générale des Douanes",
    icon: "leaf",
  },
  {
    id: "guide-005",
    title: "Investissements étrangers au Maroc",
    category: "investissement",
    pays: "Maroc",
    summary: "Cadre juridique, garanties, procédures d'agrément et zones spécifiques pour les IDE au Maroc.",
    content: "Le Maroc attire les investisseurs avec sa Charte de l'Investissement (loi 18-18). Les garanties incluent le transfert libre des capitaux, la protection de la propriété intellectuelle, et l'égalité de traitement. Les zones d'accélération industrielle (ZAI) offrent une exonération d'IS de 50% pendant 5 ans et une TVA à 0% sur les équipements importés.",
    lastUpdate: "20 jan. 2024",
    author: "AMDIE (Agence Marocaine de Développement des Investissements)",
    icon: "customs",
  },
  {
    id: "guide-006",
    title: "Protection des investissements à Madagascar",
    category: "investissement",
    pays: "Madagascar",
    summary: "Le code des investissements, les conventions de garantie et les mécanismes de protection juridique.",
    content: "Le code des investissements malgache (loi 2007-036) garantit les investisseurs : transfert des fonds, libre choix des fournisseurs, stabilité fiscale pour 5-10 ans. Les zones franches offrent une exonération totale d'IS et de TVA. La MGA (Malgache Garantie d'Assurance) et l'APIE (Agence de Promotion des Investissements) accompagnent les porteurs de projets.",
    lastUpdate: "05 mars 2024",
    author: "APIE Madagascar",
    icon: "contacts",
  },
  {
    id: "guide-007",
    title: "Contentieux commercial et arbitrage",
    category: "contentieux",
    pays: "comparatif",
    summary: "Les voies de recours, tribunaux de commerce, arbitrage international et médiation dans les deux pays.",
    content: "Les deux pays disposent de tribunaux de commerce et adhèrent au CIRDI. À Madagascar, le CAMM (Centre d'Arbitrage de Madagascar) traite les litiges. Au Maroc, le CCM (Centre de Conciliation et d'Arbitrage de Casablanca) propose des modes alternatifs. La médiation est encouragée pour les litiges commerciaux et les contrats B2B.",
    lastUpdate: "12 fév. 2024",
    author: "Barreau de Tananarive & Casablanca",
    icon: "chart",
  },
  {
    id: "guide-008",
    title: "Droit du travail malgache",
    category: "droit-travail",
    pays: "Madagascar",
    summary: "Le code du travail malgache : contrats, salaires, congés, licenciement et conventions collectives.",
    content: "Le code du travail malgache (loi 2003-044) fixe le SMIG à 200 000 Ar/mois (environ 45€). La durée légale est de 40h/semaine. Les contrats de travail peuvent être à durée indéterminée (CDI) ou déterminée (CDD). Le licenciement doit être motivé et donner droit à une indemnité. Les entreprises de plus de 20 salariés doivent mettre en place des délégués du personnel.",
    lastUpdate: "15 jan. 2024",
    author: "Ministère de la Fonction Publique Madagascar",
    icon: "contacts",
  },
];

const CATEGORY_CONFIG: Record<Category, { label: string; bg: string; text: string }> = {
  "droit-societes":   { label: "Droit des Sociétés",    bg: "bg-blue-100",  text: "text-blue-700"  },
  "droit-travail":    { label: "Droit du Travail",      bg: "bg-purple-100", text: "text-purple-700" },
  "fiscalite":        { label: "Fiscalité",             bg: "bg-amber-100", text: "text-amber-700" },
  "douanes":          { label: "Douanes & Commerce",    bg: "bg-cyan-100",  text: "text-cyan-700"  },
  "investissement":   { label: "Investissement",        bg: "bg-green-100", text: "text-green-700" },
  "contentieux":      { label: "Contentieux & Arbitrage", bg: "bg-red-100", text: "text-red-700" },
};

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "droit-societes", label: "Droit des Sociétés" },
  { value: "droit-travail", label: "Droit du Travail" },
  { value: "fiscalite", label: "Fiscalité" },
  { value: "douanes", label: "Douanes & Commerce" },
  { value: "investissement", label: "Investissement" },
  { value: "contentieux", label: "Contentieux & Arbitrage" },
];

// ── Component ──────────────────────────────────────────────────────────────
export default function GuideJuridiquePage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroO = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const [categoryFilter, setCategoryFilter] = useState<Category | "tous">("tous");
  const [paysFilter, setPaysFilter] = useState<"tous" | "Madagascar" | "Maroc" | "comparatif">("tous");
  const [selected, setSelected] = useState<GuideItem | null>(null);

  const filtered = guides.filter(g =>
    (categoryFilter === "tous" || g.category === categoryFilter) &&
    (paysFilter === "tous" || g.pays === paysFilter)
  );

  const categoriesCount = {
    total: guides.length,
    madagascar: guides.filter(g => g.pays === "Madagascar").length,
    maroc: guides.filter(g => g.pays === "Maroc").length,
    comparatif: guides.filter(g => g.pays === "comparatif").length,
  };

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
        >LEX</div>

        <motion.div
          style={{ y: heroY, opacity: heroO, minHeight: "70svh", paddingTop: "8rem", paddingBottom: "4rem" }}
          className="relative max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col justify-center"
        >
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-6 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Opportunitéss › Guide Juridique & Fiscal
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight text-gray-900">
              Guide Juridique &<br />
              <span className="text-[#C1121F]">Fiscal</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
              Accédez à l'ensemble des textes, codes et procédures juridiques et fiscales 
              à Madagascar et au Maroc. Analyses comparatives, mises à jour réglementaires 
              et conseils d'experts.
            </p>
          </Reveal>
        </motion.div>
      </section>

      {/* ── KPIs ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200 rounded-none">
          {[
            { label: "Guides disponibles",    value: `${categoriesCount.total}`,     change: "+8",  icon: "chart"    },
            { label: "Focus Madagascar",      value: `${categoriesCount.madagascar}`, change: "Mises à jour", icon: "customs"  },
            { label: "Focus Maroc",           value: `${categoriesCount.maroc}`,      change: "Récentes",    icon: "contacts" },
            { label: "Études comparatives",   value: `${categoriesCount.comparatif}`, change: "Bilatéral",    icon: "leaf"     },
          ].map((stat, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="bg-white p-8 text-center hover:bg-gray-50 transition-colors rounded-none">
                <div className="flex justify-center mb-4">
                  <IconFrame name={stat.icon as any} color="#C1121F" />
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-gray-500 mb-3">{stat.label}</div>
                <div className="inline-block px-2 py-1 text-[10px] font-bold bg-green-100 text-green-700 rounded-none">
                  {stat.change}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── MAIN CONTENT: FILTERS (LEFT) + CARDS (RIGHT) ── */}
      <section className="px-6 md:px-10 py-8 max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* ── FILTERS SIDEBAR (LEFT) ── */}
          <div className="lg:w-72 flex-shrink-0">
            <Reveal delay={0}>
              <div className="sticky top-8 space-y-6">
                <div className="border border-gray-200 bg-white p-5">
                  
                  
                  {/* Category filter */}
                  <div className="mb-6">
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-3">Thématique</p>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      <button
                        onClick={() => setCategoryFilter("tous")}
                        className={`w-full px-3 py-2 text-xs font-semibold uppercase tracking-wider border transition-all rounded-none text-left ${
                          categoryFilter === "tous"
                            ? "bg-[#C1121F] text-white border-[#C1121F]"
                            : "bg-white text-gray-600 border-gray-200 hover:border-[#C1121F]"
                        }`}
                      >
                        Toutes les thématiques
                      </button>
                      {CATEGORIES.map(cat => (
                        <button
                          key={cat.value}
                          onClick={() => setCategoryFilter(cat.value)}
                          className={`w-full px-3 py-2 text-xs font-semibold uppercase tracking-wider border transition-all rounded-none text-left ${
                            categoryFilter === cat.value
                              ? "bg-[#C1121F] text-white border-[#C1121F]"
                              : "bg-white text-gray-600 border-gray-200 hover:border-[#C1121F]"
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Country filter */}
                  <div className="mb-6">
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-3">Pays</p>
                    <div className="space-y-2">
                      {(["tous", "Madagascar", "Maroc", "comparatif"] as const).map(p => (
                        <button
                          key={p}
                          onClick={() => setPaysFilter(p)}
                          className={`w-full px-3 py-2 text-xs font-semibold uppercase tracking-wider border transition-all rounded-none text-left ${
                            paysFilter === p
                              ? "bg-[#1B4332] text-white border-[#1B4332]"
                              : "bg-white text-gray-600 border-gray-200 hover:border-[#1B4332]"
                          }`}
                        >
                          {p === "tous" ? "Tous les pays" : p === "comparatif" ? "Études comparatives" : p}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Reset filters */}
                  {(categoryFilter !== "tous" || paysFilter !== "tous") && (
                    <button
                      onClick={() => {
                        setCategoryFilter("tous");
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
                    guide{filtered.length !== 1 ? "s" : ""} disponible{filtered.length !== 1 ? "s" : ""}
                  </p>
                </div>

              </div>
            </Reveal>
          </div>

          {/* ── CARDS LIST (RIGHT) ── */}
          <div className="flex-1">
            <div className="space-y-4">
              {filtered.length === 0 && (
                <div className="text-center py-20 text-gray-400 text-sm border border-gray-200 bg-gray-50">
                  Aucun guide ne correspond à vos critères.
                </div>
              )}
              {filtered.map((guide, i) => {
                const catConf = CATEGORY_CONFIG[guide.category];
                return (
                  <Reveal key={guide.id} delay={i * 80}>
                    <div
                      className="group border border-gray-200 hover:border-[#C1121F] transition-all bg-white cursor-pointer"
                      onClick={() => setSelected(selected?.id === guide.id ? null : guide)}
                    >
                      {/* Card header */}
                      <div className="flex items-start gap-4 p-6">
                        <div className="p-3 bg-gray-100 group-hover:bg-red-50 transition-colors rounded-none flex-shrink-0">
                          <IconFrame name={guide.icon as any} color="#C1121F" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-none ${catConf.bg} ${catConf.text}`}>
                              {catConf.label}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 font-medium rounded-none">
                              {guide.pays === "comparatif" ? "Étude comparative" : guide.pays}
                            </span>
                          </div>
                          <h3 className="text-base font-semibold text-gray-900 leading-snug">{guide.title}</h3>
                          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{guide.summary}</p>
                        </div>
                        <div className="hidden md:flex flex-col items-end flex-shrink-0 gap-1 text-right">
                          <span className="text-xs text-gray-400">Mis à jour</span>
                          <span className="text-sm font-medium text-gray-700">{guide.lastUpdate}</span>
                        </div>
                      </div>

                      {/* Meta row */}
                      <div className="flex flex-wrap gap-6 px-6 pb-4 border-t border-gray-100 pt-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">Auteur / Source</p>
                          <p className="text-sm text-gray-700">{guide.author}</p>
                        </div>
                        <div className="md:hidden ml-auto">
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">Mis à jour</p>
                          <p className="text-sm font-medium text-gray-700">{guide.lastUpdate}</p>
                        </div>
                        <div className="ml-auto flex items-center gap-3">
                          <button
                            className="text-xs uppercase tracking-widest font-bold text-[#C1121F] hover:underline"
                            onClick={e => { e.stopPropagation(); }}
                          >
                            Télécharger PDF
                          </button>
                          <span className="text-gray-300">|</span>
                          <button
                            className="text-xs uppercase tracking-widest font-bold text-gray-600 hover:text-[#C1121F] transition-colors"
                            onClick={e => { e.stopPropagation(); setSelected(selected?.id === guide.id ? null : guide); }}
                          >
                            {selected?.id === guide.id ? "Fermer ▲" : "Lire la suite ▼"}
                          </button>
                        </div>
                      </div>

                      {/* Expandable details */}
                      {selected?.id === guide.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="border-t border-gray-200 px-6 py-6 bg-gray-50"
                        >
                          <p className="text-sm text-gray-600 mb-6 leading-relaxed">{guide.content}</p>
                          <div className="flex flex-wrap gap-3">
                            <button className="px-5 py-2.5 bg-[#C1121F] text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors rounded-none">
                              Télécharger le guide complet
                            </button>
                            <button className="px-5 py-2.5 border border-gray-300 text-gray-700 text-xs font-bold uppercase tracking-widest hover:border-[#C1121F] hover:text-[#C1121F] transition-all rounded-none">
                              Voir les textes officiels
                            </button>
                            <button className="px-5 py-2.5 border border-gray-300 text-gray-700 text-xs font-bold uppercase tracking-widest hover:border-gray-500 transition-all rounded-none">
                              Contacter un expert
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
        </div>
      </section>

      {/* ── CTA / NEWSLETTER ── */}
      <section className="px-6 md:px-10 py-20 max-w-[1200px] mx-auto mt-12 border-t border-gray-100">
        <Reveal delay={0}>
          <div className="bg-gray-900 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{
              backgroundImage: "linear-gradient(#C1121F 1px,transparent 1px),linear-gradient(90deg,#C1121F 1px,transparent 1px)",
              backgroundSize: "32px 32px",
            }} />
            <div className="relative">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Veille juridique</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Restez informé des évolutions légales</h2>
              <p className="text-gray-400 text-sm max-w-md">
                Recevez chaque mois notre newsletter sur les réformes fiscales, nouvelles lois 
                et opportunités juridiques à Madagascar et au Maroc.
              </p>
            </div>
            <div className="relative flex flex-col gap-3 flex-shrink-0">
              <button className="px-8 py-3.5 bg-[#C1121F] text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors rounded-none whitespace-nowrap">
                S'abonner à la newsletter
              </button>
              <button className="px-8 py-3.5 border border-gray-600 text-gray-300 text-xs font-bold uppercase tracking-widest hover:border-white hover:text-white transition-all rounded-none whitespace-nowrap">
                Consultation personnalisée
              </button>
            </div>
          </div>
        </Reveal>
      </section>

    </div>
  );
}