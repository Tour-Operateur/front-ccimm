"use client";

import { type ReactNode, useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";

// ─── Fade Up ─────────────────────────────────────────────────────
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Counter ─────────────────────────────────────────────────────
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  useEffect(() => {
    if (!inView) return;
    let v = 0;
    const step = Math.ceil(target / (1600 / 16));
    const t = setInterval(() => {
      v += step;
      if (v >= target) { setCount(target); clearInterval(t); }
      else setCount(v);
    }, 16);
    return () => clearInterval(t);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── DATA ────────────────────────────────────────────────────────
const pillars = [
  {
    id: "01",
    color: "#C1121F",
    label: "Mission",
    title: "Faciliter les échanges économiques bilatéraux",
    paragraphs: [
      "La CCIMM a pour mission principale de promouvoir et développer les relations commerciales, industrielles et économiques entre Madagascar et le Maroc. Elle constitue un cadre institutionnel reconnu pour les entreprises des deux pays souhaitant s'implanter ou se développer sur le corridor économique Madagascar–Maroc.",
      "À travers ses programmes d'appui-conseil, ses missions économiques et son réseau diplomatique, la CCIMM accompagne ses membres à chaque étape de leur développement international.",
    ],
    actions: [
      "Faciliter les échanges commerciaux bilatéraux",
      "Organiser des missions économiques et B2B",
      "Fournir des services d'appui-conseil aux membres",
      "Promouvoir les investissements croisés",
    ],
  },
  {
    id: "02",
    color: "#1B4332",
    label: "Vision",
    title: "Devenir la référence du corridor Sud-Sud",
    paragraphs: [
      "Notre vision est de positionner la CCIMM comme la plateforme institutionnelle de référence pour toutes les entreprises opérant sur l'axe Madagascar–Maroc, alignée avec les standards des plus grandes Chambres de Commerce mondiales.",
      "D'ici 2030, la CCIMM ambitionne de tripler le volume des échanges facilités, d'intégrer 300 membres actifs et de lancer 10 missions économiques bilatérales par an.",
    ],
    actions: [
      "300 membres actifs d'ici 2030",
      "10 missions économiques par an",
      "Tripler les échanges facilités",
      "Alignement sur les standards CCI internationaux",
    ],
  },
];

const kpis = [
  { value: 120, suffix: "+", label: "Membres actifs",       color: "#C1121F" },
  { value: 35,  suffix: "+", label: "Événements organisés", color: "#1B4332" },
  { value: 15,  suffix: "M€",label: "Échanges facilités",   color: "#C1121F" },
  { value: 2,   suffix: "",  label: "Pays partenaires",      color: "#1B4332" },
];

const timeline = [
  { year: "2020", event: "Fondation de la CCIMM", desc: "Création officielle de la Chambre de Commerce et d'Industrie Madagascar–Maroc." },
  { year: "2021", event: "Premier Forum Bilatéral", desc: "Organisation du premier Forum Économique Madagascar–Maroc à Antananarivo." },
  { year: "2022", event: "Statuts & Accréditation", desc: "Adoption des statuts officiels et reconnaissance institutionnelle par les deux pays." },
  { year: "2023", event: "35+ Événements", desc: "Franchissement du cap des 35 événements et missions commerciales organisés." },
  { year: "2024", event: "120+ Membres", desc: "Dépassement du seuil de 120 membres actifs issus des deux corridors." },
  { year: "2030", event: "Objectif Stratégique", desc: "300 membres actifs, 10 missions annuelles, partenaire de référence du Sud-Sud.", highlight: true },
];

// ─── COMPONENT ───────────────────────────────────────────────────
export default function MissionVisionPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroO = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <div className="bg-white text-gray-900 antialiased" style={{ fontFamily: "'Sora','DM Sans',system-ui,sans-serif" }}>

      {/* ══ HERO ══════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative overflow-hidden bg-white" style={{ minHeight: "80svh" }}>
        {/* Grid texture */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(#1B4332 1px,transparent 1px),linear-gradient(90deg,#1B4332 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }} />

        {/* Top rule */}
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "linear-gradient(90deg,#C1121F,#1B4332)" }} />

        {/* Background watermark */}
        <div
          className="absolute right-[-40px] top-[5%] select-none pointer-events-none opacity-[0.04]"
          style={{ fontSize: "clamp(180px,26vw,380px)", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.06em", color: "#1B4332" }}
          aria-hidden
        >MV</div>

        <motion.div
          style={{ 
            y: heroY, 
            opacity: heroO,
            minHeight: "80svh", 
            paddingTop: "8rem", 
            paddingBottom: "4rem" 
          }}
          className="relative max-w-[1240px] mx-auto px-8 lg:px-12 flex flex-col justify-center"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-12"
          >
            <span className="block w-8 h-[2px]" style={{ background: "#C1121F" }} />
            <span className="text-[11px] tracking-[0.22em] uppercase font-semibold text-gray-400">
              CCIMM — Mission & Vision
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_380px] gap-16 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-gray-900 mb-8"
              >
                Notre{" "}
                <span style={{ color: "#C1121F" }}>Mission</span>
                {" "}& notre{" "}
                <span style={{ color: "#1B4332" }}>Vision</span>
                <br />
                pour le corridor Sud-Sud
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="text-[1.05rem] leading-[1.85] text-gray-500 max-w-[520px]"
              >
                La CCIMM agit comme pont institutionnel entre Madagascar et le Maroc,
                catalysant les échanges commerciaux, les investissements et la coopération
                économique bilatérale dans une dynamique Sud-Sud.
              </motion.p>
            </div>

            {/* KPI grid */}
            <div className="grid grid-cols-2 gap-3">
              {kpis.map((k, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.93 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-none p-6 border"
                  style={{
                    borderColor: `${k.color}22`,
                    background: `${k.color}05`,
                  }}
                >
                  <div className="absolute top-0 right-0 w-12 h-12 opacity-10"
                    style={{ background: `radial-gradient(circle at top right,${k.color},transparent 70%)` }} />
                  <div className="text-[2.2rem] font-bold tracking-tight leading-none mb-1.5" style={{ color: k.color }}>
                    <Counter target={k.value} suffix={k.suffix} />
                  </div>
                  <div className="text-[10px] text-gray-400 tracking-[0.14em] uppercase font-medium">{k.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-100" />
      </section>

      {/* ══ MISSION + VISION cards ════════════════════════════════ */}
      <section className="py-28 px-8 lg:px-12 bg-[#F8F9F8]">
        <div className="max-w-[1240px] mx-auto">
          <FadeUp className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-[2px]" style={{ background: "#C1121F" }} />
              <span className="text-[11px] tracking-[0.22em] uppercase font-semibold text-gray-400">Nos engagements</span>
            </div>
            <h2 className="text-[2.2rem] font-bold tracking-tight text-gray-900">Mission & Vision détaillées</h2>
          </FadeUp>

          <div className="grid lg:grid-cols-2 gap-6">
            {pillars.map((p, pi) => (
              <FadeUp key={pi} delay={pi * 0.1}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: "0 24px 60px rgba(0,0,0,0.08)" }}
                  transition={{ duration: 0.28 }}
                  className="bg-white rounded-none border border-gray-200/80 overflow-hidden h-full flex flex-col"
                  style={{ borderTop: `3px solid ${p.color}` }}
                >
                  <div className="p-10 flex-1">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-8">
                      <div>
                        <p
                          className="text-[11px] tracking-[0.2em] uppercase font-semibold mb-3"
                          style={{ color: p.color }}
                        >
                          {p.id} — {p.label}
                        </p>
                        <h3 className="text-[1.5rem] font-bold tracking-tight text-gray-900 leading-snug">
                          {p.title}
                        </h3>
                      </div>
                      <div
                        className="w-12 h-12 rounded-none flex-shrink-0 ml-6 flex items-center justify-center text-white font-bold text-sm"
                        style={{ backgroundColor: p.color }}
                      >
                        {p.id}
                      </div>
                    </div>

                    {/* Paragraphs */}
                    <div className="space-y-4 mb-8">
                      {p.paragraphs.map((t, i) => (
                        <p key={i} className="text-[0.93rem] leading-[1.9] text-gray-500">{t}</p>
                      ))}
                    </div>

                    {/* Actions list */}
                    <div className="border-t border-gray-100 pt-7">
                      <p className="text-[10px] tracking-[0.2em] uppercase font-semibold text-gray-400 mb-5">
                        Points clés
                      </p>
                      <ul className="space-y-3">
                        {p.actions.map((a, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: pi * 0.1 + i * 0.07 }}
                            className="flex items-center gap-3 text-[0.875rem] text-gray-700"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-none flex-shrink-0"
                              style={{ backgroundColor: p.color }}
                            />
                            {a}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card footer */}
                  <div
                    className="px-10 py-5 flex items-center justify-between"
                    style={{ background: `${p.color}08`, borderTop: `1px solid ${p.color}14` }}
                  >
                    <span className="text-[11px] tracking-[0.14em] uppercase font-semibold" style={{ color: p.color }}>
                      {p.label} CCIMM
                    </span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={p.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TIMELINE ══════════════════════════════════════════════ */}
      <section className="py-28 px-8 lg:px-12 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <FadeUp className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-[2px]" style={{ background: "#1B4332" }} />
              <span className="text-[11px] tracking-[0.22em] uppercase font-semibold text-gray-400">Notre parcours</span>
            </div>
            <h2 className="text-[2.2rem] font-bold tracking-tight text-gray-900">La trajectoire de la CCIMM</h2>
          </FadeUp>

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-[calc(theme(spacing.24)+1px)] top-0 bottom-0 w-px hidden lg:block"
              style={{ background: "linear-gradient(180deg,#C1121F,#1B4332)" }}
            />

            <div className="space-y-3">
              {timeline.map((t, i) => (
                <FadeUp key={i} delay={i * 0.06}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className={`relative flex flex-col lg:flex-row gap-6 items-start rounded-none p-7 border transition-all ${
                      t.highlight
                        ? "border-[#1B4332]/30 bg-[#1B4332]/[0.03]"
                        : "border-gray-100 bg-[#F8F9F8] hover:bg-white hover:border-gray-200"
                    }`}
                  >
                    {/* Year */}
                    <div className="lg:w-24 flex-shrink-0 text-right hidden lg:block">
                      <span
                        className="text-[0.8rem] font-bold tracking-widest"
                        style={{ color: t.highlight ? "#1B4332" : "#C1121F" }}
                      >
                        {t.year}
                      </span>
                    </div>

                    {/* Dot */}
                    <div className="hidden lg:flex absolute left-[calc(theme(spacing.24)-5px)] w-3 h-3 rounded-none border-2 border-white items-center justify-center" style={{ top: "50%", transform: "translateY(-50%)", backgroundColor: t.highlight ? "#1B4332" : "#C1121F" }} />

                    <div className="flex-1 lg:pl-8">
                      <div className="flex items-center gap-3 mb-2 lg:hidden">
                        <span className="text-[0.75rem] font-bold tracking-widest" style={{ color: t.highlight ? "#1B4332" : "#C1121F" }}>{t.year}</span>
                        {t.highlight && <span className="text-[10px] tracking-widest uppercase font-semibold text-white px-2 py-0.5 rounded" style={{ background: "#1B4332" }}>Objectif</span>}
                      </div>
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="text-[0.95rem] font-bold text-gray-900">{t.event}</h4>
                        {t.highlight && <span className="text-[10px] tracking-widest uppercase font-semibold text-white px-2 py-0.5 rounded hidden lg:inline" style={{ background: "#1B4332" }}>Objectif</span>}
                      </div>
                      <p className="text-[0.875rem] text-gray-500 leading-relaxed">{t.desc}</p>
                    </div>
                  </motion.div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA ══════════════════════════════════════════════════ */}
      <section className="py-20 px-8 lg:px-12 bg-[#F8F9F8] border-t border-gray-100">
        <div className="max-w-[1240px] mx-auto">
          <FadeUp>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10 rounded-none border border-gray-200 bg-white p-12">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase font-semibold mb-3 text-gray-400">Rejoignez la CCIMM</p>
                <h3 className="text-[1.8rem] font-bold tracking-tight text-gray-900 mb-3">
                  Partagez notre vision Sud-Sud
                </h3>
                <p className="text-[0.93rem] text-gray-500 leading-relaxed max-w-[480px]">
                  Devenez membre de la CCIMM et participez activement au développement
                  du corridor économique Madagascar–Maroc.
                </p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <motion.a
                  href="/membres"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 text-white text-[12px] tracking-[0.14em] uppercase font-semibold px-8 py-4"
                  style={{ backgroundColor: "#C1121F" }}
                >
                  Adhérer
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </motion.a>
                <motion.a
                  href="/contact"
                  whileHover={{ backgroundColor: "#f5f5f5" }}
                  className="inline-flex items-center gap-2 text-gray-700 text-[12px] tracking-[0.14em] uppercase font-semibold px-8 py-4 border border-gray-300 bg-white transition-colors"
                >
                  Nous contacter
                </motion.a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

    </div>
  );
}