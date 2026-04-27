"use client";

import { type ReactNode, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

// ─── FadeUp ──────────────────────────────────────────────────────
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

// ─── DATA ────────────────────────────────────────────────────────
const president = {
  initials: "PR",
  name: "Président",
  territory: "Madagascar & Maroc",
  role: "Bureau Exécutif",
  color: "#C1121F",
  desc: "Représentant officiel de la CCIMM auprès des institutions diplomatiques, économiques et gouvernementales des deux pays. Préside les assemblées générales, oriente la stratégie institutionnelle et conduit les négociations bilatérales.",
  responsibilities: [
    "Présidence des assemblées générales",
    "Représentation diplomatique officielle",
    "Orientation stratégique de la CCIMM",
    "Conduite des négociations bilatérales",
  ],
};

const bureau = [
  {
    initials: "VP",
    name: "Vice-Président",
    territory: "Madagascar",
    role: "Bureau Exécutif",
    color: "#1B4332",
    desc: "Assiste le Président dans la coordination des activités et assure l'intérim en cas d'absence. Supervise les programmes de coopération côté malgache.",
    responsibilities: [
      "Intérim présidentiel",
      "Coordination des activités Madagascar",
      "Supervision des programmes de coopération",
    ],
  },
  {
    initials: "SG",
    name: "Secrétaire Général",
    territory: "Maroc",
    role: "Bureau Exécutif",
    color: "#C1121F",
    desc: "Assure la gestion administrative et opérationnelle de la Chambre, coordonne les communications institutionnelles et supervise le secrétariat.",
    responsibilities: [
      "Gestion administrative et opérationnelle",
      "Communications institutionnelles",
      "Supervision du secrétariat",
    ],
  },
  {
    initials: "TR",
    name: "Trésorier",
    territory: "Madagascar",
    role: "Bureau Exécutif",
    color: "#1B4332",
    desc: "Responsable de la gestion financière, du suivi budgétaire et des cotisations des membres. Assure la transparence comptable de la CCIMM.",
    responsibilities: [
      "Gestion financière et budgétaire",
      "Suivi des cotisations membres",
      "Transparence comptable",
    ],
  },
];

const ca = [
  { title: "Administrateur — Secteur Agro-industrie",  pays: "Madagascar", color: "#C1121F" },
  { title: "Administrateur — Secteur Minier",          pays: "Madagascar", color: "#1B4332" },
  { title: "Administrateur — Secteur Tourisme",        pays: "Madagascar", color: "#C1121F" },
  { title: "Administrateur — Secteur Agriculture",     pays: "Maroc",      color: "#1B4332" },
  { title: "Administrateur — Secteur Phosphates",      pays: "Maroc",      color: "#C1121F" },
  { title: "Administrateur — Secteur Automobile",      pays: "Maroc",      color: "#1B4332" },
];

const orgStructure = [
  { label: "Assemblée Générale",    level: 0, color: "#64748b" },
  { label: "Président",             level: 1, color: "#C1121F" },
  { label: "Bureau Exécutif",       level: 2, color: "#1B4332" },
  { label: "Conseil d'Administration", level: 2, color: "#1B4332" },
  { label: "Secrétariat Général",   level: 3, color: "#64748b" },
  { label: "Commissions Sectorielles", level: 3, color: "#64748b" },
];

// ─── Bureau Card ─────────────────────────────────────────────────
function BureauCard({
  member,
  delay = 0,
  featured = false,
}: {
  member: typeof bureau[number] | typeof president;
  delay?: number;
  featured?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <FadeUp delay={delay}>
      <motion.div
        whileHover={{ y: -4, boxShadow: `0 20px 56px ${member.color}12` }}
        transition={{ duration: 0.28 }}
        className={`bg-white rounded-none border border-gray-200/80 overflow-hidden cursor-pointer ${featured ? "lg:col-span-3" : ""}`}
        style={{ borderTop: `3px solid ${member.color}` }}
        onClick={() => setOpen(!open)}
      >
        <div className={`p-8 ${featured ? "lg:p-10" : ""}`}>
          <div className={`flex ${featured ? "flex-row items-center gap-8" : "flex-col gap-5"}`}>
            {/* Avatar */}
            <div
              className={`rounded-none flex items-center justify-center text-white font-bold flex-shrink-0 shadow-sm ${
                featured ? "w-20 h-20 text-xl" : "w-14 h-14 text-sm"
              }`}
              style={{ backgroundColor: member.color }}
            >
              {member.initials}
            </div>

            <div className={`flex-1 ${featured ? "" : ""}`}>
              <p className="text-[10px] tracking-[0.2em] uppercase font-semibold mb-1.5" style={{ color: member.color }}>
                {member.territory} — {member.role}
              </p>
              <h3 className={`font-bold text-gray-900 tracking-tight ${featured ? "text-2xl mb-2" : "text-[1rem] mb-2"}`}>
                {member.name}
              </h3>
              <p className={`text-gray-500 leading-relaxed ${featured ? "text-[0.93rem] max-w-[560px]" : "text-[0.85rem]"}`}>
                {member.desc}
              </p>
            </div>

            {/* Toggle icon */}
            <motion.div
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="flex-shrink-0 self-start"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={member.color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </motion.div>
          </div>

          {/* Expandable responsibilities */}
          <motion.div
            initial={false}
            animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-7 pt-7 border-t border-gray-100">
              <p className="text-[10px] tracking-[0.2em] uppercase font-semibold text-gray-400 mb-4">
                Responsabilités
              </p>
              <ul className="space-y-2.5">
                {member.responsibilities.map((r, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: open ? 1 : 0, x: open ? 0 : -10 }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                    className="flex items-center gap-3 text-[0.875rem] text-gray-600"
                  >
                    <span className="w-1.5 h-1.5 rounded-none flex-shrink-0" style={{ backgroundColor: member.color }} />
                    {r}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Footer strip */}
        <div
          className="px-8 py-4 flex items-center justify-between"
          style={{ background: `${member.color}06`, borderTop: `1px solid ${member.color}12` }}
        >
          <span className="text-[10px] tracking-[0.18em] uppercase font-semibold" style={{ color: member.color }}>
            Bureau Exécutif CCIMM
          </span>
          <span className="text-[11px] text-gray-400">{open ? "Réduire" : "Voir les responsabilités"}</span>
        </div>
      </motion.div>
    </FadeUp>
  );
}

// ─── CA Card ─────────────────────────────────────────────────────
function CACard({ item, delay = 0 }: { item: typeof ca[number]; delay?: number }) {
  return (
    <FadeUp delay={delay}>
      <motion.div
        whileHover={{ x: 4, backgroundColor: "#fff" }}
        transition={{ duration: 0.2 }}
        className="flex items-center justify-between bg-[#F8F9F8] rounded-none px-6 py-5 border-l-[3px] border border-gray-100/60"
        style={{ borderLeftColor: item.color }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-9 h-9 rounded-none flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0"
            style={{ backgroundColor: item.color }}
          >
            AD
          </div>
          <div>
            <p className="text-[0.875rem] font-semibold text-gray-800 mb-0.5">{item.title}</p>
            <p className="text-[11px] text-gray-400 tracking-wider uppercase font-medium">{item.pays}</p>
          </div>
        </div>
        <div className="w-1.5 h-1.5 rounded-none flex-shrink-0" style={{ backgroundColor: item.color }} />
      </motion.div>
    </FadeUp>
  );
}

// ─── MAIN ────────────────────────────────────────────────────────
export default function BureauConseilPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroO = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const mgCount = ca.filter(c => c.pays === "Madagascar").length;
  const maCount = ca.filter(c => c.pays === "Maroc").length;

  return (
    <div className="bg-white text-gray-900 antialiased" style={{ fontFamily: "'Sora','DM Sans',system-ui,sans-serif" }}>

      {/* ══ HERO ══════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative overflow-hidden bg-white" style={{ minHeight: "72svh" }}>
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(#C1121F 1px,transparent 1px),linear-gradient(90deg,#C1121F 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }} />
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "linear-gradient(90deg,#C1121F,#1B4332)" }} />

        <div
          className="absolute right-[-40px] top-[5%] select-none pointer-events-none opacity-[0.04]"
          style={{ fontSize: "clamp(180px,24vw,360px)", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.06em", color: "#C1121F" }}
          aria-hidden
        >CA</div>

        <motion.div
          style={{ 
            y: heroY, 
            opacity: heroO,
            minHeight: "72svh", 
            paddingTop: "8rem", 
            paddingBottom: "4rem" 
          }}
          className="relative max-w-[1240px] mx-auto px-8 lg:px-12 flex flex-col justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-12"
          >
            <span className="block w-8 h-[2px]" style={{ background: "#C1121F" }} />
            <span className="text-[11px] tracking-[0.22em] uppercase font-semibold text-gray-400">
              CCIMM — Gouvernance
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_340px] gap-16 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-gray-900 mb-8"
              >
                <span style={{ color: "#C1121F" }}>Bureau</span> Exécutif
                <br />
                & Conseil
                <br />
                <span style={{ color: "#1B4332" }}>d&apos;Administration</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="text-[1.05rem] leading-[1.85] text-gray-500 max-w-[500px]"
              >
                La gouvernance de la CCIMM repose sur une structure binationale équilibrée,
                garantissant une représentation équitable de Madagascar et du Maroc
                à tous les niveaux décisionnels.
              </motion.p>
            </div>

            {/* Composition summary */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="space-y-3"
            >
              {[
                { label: "Bureau Exécutif", count: 4, color: "#C1121F", sub: "Président + 3 membres" },
                { label: "Conseil d'Administration", count: 6, color: "#1B4332", sub: `${mgCount} Madagascar · ${maCount} Maroc` },
                { label: "Représentation binationale", count: "50/50", color: "#64748b", sub: "Équilibre MA-MG" },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
                  className="flex items-center justify-between bg-[#F8F9F8] rounded-none px-6 py-5 border border-gray-100"
                >
                  <div>
                    <p className="text-[0.875rem] font-semibold text-gray-800">{s.label}</p>
                    <p className="text-[11px] text-gray-400">{s.sub}</p>
                  </div>
                  <span className="text-xl font-bold" style={{ color: s.color }}>{s.count}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-100" />
      </section>

      {/* ══ BUREAU EXÉCUTIF ═══════════════════════════════════════ */}
      <section className="py-28 px-8 lg:px-12 bg-[#F8F9F8]">
        <div className="max-w-[1240px] mx-auto">
          <FadeUp className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-[2px]" style={{ background: "#C1121F" }} />
              <span className="text-[11px] tracking-[0.22em] uppercase font-semibold text-gray-400">Bureau Exécutif</span>
            </div>
            <h2 className="text-[2.2rem] font-bold tracking-tight text-gray-900">
              Direction de la CCIMM
            </h2>
            <p className="text-[0.93rem] text-gray-500 mt-3 max-w-[540px] leading-relaxed">
              Cliquez sur une carte pour afficher les responsabilités détaillées de chaque membre du bureau exécutif.
            </p>
          </FadeUp>

          {/* President — featured */}
          <div className="mb-4">
            <BureauCard member={president} delay={0} featured />
          </div>

          {/* Bureau grid */}
          <div className="grid lg:grid-cols-3 gap-4">
            {bureau.map((m, i) => (
              <BureauCard key={i} member={m} delay={0.06 + i * 0.06} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ ORGANIGRAMME SIMPLIFIÉ ════════════════════════════════ */}
      <section className="py-24 px-8 lg:px-12 bg-white border-y border-gray-100">
        <div className="max-w-[1240px] mx-auto">
          <FadeUp className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-[2px]" style={{ background: "#1B4332" }} />
              <span className="text-[11px] tracking-[0.22em] uppercase font-semibold text-gray-400">Structure</span>
            </div>
            <h2 className="text-[2.2rem] font-bold tracking-tight text-gray-900">Organigramme</h2>
          </FadeUp>

          <FadeUp delay={0.05}>
            <div className="relative overflow-hidden rounded-none border border-gray-200 bg-[#F8F9F8] p-10">
              <div className="flex flex-col items-center gap-0">
                {/* Level 0 */}
                <div className="flex justify-center">
                  <div className="border border-gray-300 bg-white rounded-none px-8 py-4 text-[13px] font-semibold text-gray-600 shadow-sm">
                    Assemblée Générale
                  </div>
                </div>

                {/* Arrow */}
                <div className="w-px h-8 bg-gray-300" />

                {/* Level 1 — Président */}
                <div className="flex justify-center">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="border-2 bg-white rounded-none px-10 py-5 text-[14px] font-bold text-white shadow-md flex items-center gap-3"
                    style={{ borderColor: "#C1121F", backgroundColor: "#C1121F" }}
                  >
                    <div className="w-8 h-8 rounded-none bg-white/20 flex items-center justify-center text-[11px] font-bold">PR</div>
                    Président
                  </motion.div>
                </div>

                {/* Arrow fork */}
                <div className="relative w-[480px] h-8">
                  <div className="absolute left-1/2 top-0 w-px h-full bg-gray-300" />
                  <div className="absolute left-[20%] right-[20%] top-1/2 h-px bg-gray-300" />
                  <div className="absolute left-[20%] top-1/2 w-px h-1/2 bg-gray-300" />
                  <div className="absolute right-[20%] top-1/2 w-px h-1/2 bg-gray-300" />
                </div>

                {/* Level 2 */}
                <div className="flex gap-12 justify-center">
                  {[
                    { label: "Bureau Exécutif", color: "#1B4332" },
                    { label: "Conseil d'Administration", color: "#1B4332" },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.03 }}
                      className="border-2 bg-white rounded-none px-8 py-4 text-[13px] font-bold shadow-sm"
                      style={{ borderColor: item.color, color: item.color }}
                    >
                      {item.label}
                    </motion.div>
                  ))}
                </div>

                {/* Arrow */}
                <div className="w-px h-8 bg-gray-300" />

                {/* Level 3 */}
                <div className="flex gap-6 justify-center">
                  {["Secrétariat Général", "Commissions Sectorielles"].map((label, i) => (
                    <div key={i} className="border border-gray-200 bg-white rounded-none px-7 py-3.5 text-[12px] font-semibold text-gray-500">
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══ CONSEIL D'ADMINISTRATION ══════════════════════════════ */}
      <section className="py-28 px-8 lg:px-12 bg-[#F8F9F8]">
        <div className="max-w-[1240px] mx-auto">
          <FadeUp className="mb-16">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="block w-8 h-[2px]" style={{ background: "#1B4332" }} />
                  <span className="text-[11px] tracking-[0.22em] uppercase font-semibold text-gray-400">Conseil d&apos;Administration</span>
                </div>
                <h2 className="text-[2.2rem] font-bold tracking-tight text-gray-900">
                  Les Administrateurs CCIMM
                </h2>
              </div>

              {/* Repartition badge */}
              <div className="flex gap-3">
                {[
                  { label: "Madagascar", count: mgCount, color: "#C1121F" },
                  { label: "Maroc", count: maCount, color: "#1B4332" },
                ].map((b, i) => (
                  <div key={i} className="bg-white border border-gray-200 rounded-none px-5 py-3 text-center">
                    <div className="text-xl font-bold" style={{ color: b.color }}>{b.count}</div>
                    <div className="text-[10px] tracking-[0.14em] uppercase text-gray-400">{b.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Secteurs par pays */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {[
              { pays: "Madagascar", flag: "🇲🇬", color: "#C1121F", items: ca.filter(c => c.pays === "Madagascar") },
              { pays: "Maroc",      flag: "🇲🇦", color: "#1B4332", items: ca.filter(c => c.pays === "Maroc") },
            ].map((group, gi) => (
              <FadeUp key={gi} delay={gi * 0.08}>
                <div className="bg-white rounded-none border border-gray-200/80 overflow-hidden" style={{ borderTop: `3px solid ${group.color}` }}>
                  <div className="px-7 py-5 flex items-center gap-3 border-b border-gray-100">
                    <span className="text-xl">{group.flag}</span>
                    <h3 className="text-[0.9rem] font-bold text-gray-800 tracking-tight">{group.pays}</h3>
                    <span className="ml-auto text-[11px] font-semibold px-2.5 py-1 rounded-none" style={{ background: `${group.color}10`, color: group.color }}>
                      {group.items.length} administrateurs
                    </span>
                  </div>
                  <div className="p-4 space-y-2.5">
                    {group.items.map((item, i) => (
                      <CACard key={i} item={item} delay={gi * 0.08 + i * 0.05} />
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══════════════════════════════════════════════════ */}
      <section className="py-20 px-8 lg:px-12 bg-white border-t border-gray-100">
        <div className="max-w-[1240px] mx-auto">
          <FadeUp>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10 rounded-none border border-gray-200 bg-[#F8F9F8] p-12">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase font-semibold mb-3 text-gray-400">Gouvernance ouverte</p>
                <h3 className="text-[1.8rem] font-bold tracking-tight text-gray-900 mb-3">
                  Intégrer la CCIMM
                </h3>
                <p className="text-[0.93rem] text-gray-500 leading-relaxed max-w-[480px]">
                  Vous représentez un secteur d&apos;activité clé sur le corridor Madagascar–Maroc ?
                  Découvrez comment devenir membre et contribuer à la gouvernance de la CCIMM.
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
                  Devenir membre
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </motion.a>
                <motion.a
                  href="/a-propos"
                  whileHover={{ backgroundColor: "#f0f0f0" }}
                  className="inline-flex items-center gap-2 text-gray-700 text-[12px] tracking-[0.14em] uppercase font-semibold px-8 py-4 border border-gray-300 bg-white transition-colors"
                >
                  À Propos
                </motion.a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

    </div>
  );
}