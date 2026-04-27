"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, IconFrame } from "../../Components/UI";
import { resources } from "../../Components/Resources";

export default function StatsPage() {
  const statsResources = resources.filter(r => r.category === "stats");
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroO = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative overflow-hidden bg-white" style={{ minHeight: "70svh" }}>
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(#C1121F 1px,transparent 1px),linear-gradient(90deg,#C1121F 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }} />
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "linear-gradient(90deg,#C1121F,#1B4332)" }} />

        <div
          className="absolute right-[-40px] top-[5%] select-none pointer-events-none opacity-[0.04]"
          style={{ fontSize: "clamp(180px,24vw,360px)", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.06em", color: "#C1121F" }}
          aria-hidden
        >ST</div>

        <motion.div
          style={{ y: heroY, opacity: heroO, minHeight: "70svh", paddingTop: "8rem", paddingBottom: "4rem" }}
          className="relative max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col justify-center"
        >
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-6 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Ressources › Statistiques Commerciales
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight text-gray-900">
              Données & <br /> <span className="text-[#C1121F]">Statistiques Commerciales</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
              L'information chiffrée pour des décisions éclairées. Accédez aux flux 
              commerciaux, balances d'échanges et indicateurs de performance entre 
              Madagascar et le Maroc.
            </p>
          </Reveal>
        </motion.div>
      </section>

      {/* ── DATA OVERVIEW (KPIs) ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200 rounded-none">
          {[
            { label: "Volume Échanges", value: "€450M+", change: "+4.2%", icon: "chart" },
            { label: "Partenaires Actifs", value: "1,200+", change: "+12%", icon: "contacts" },
            { label: "Produits Exportés", value: "85", change: "Stable", icon: "leaf" },
            { label: "Flux Logistiques", value: "240/an", change: "+8%", icon: "customs" },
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

      {/* ── DATA TABLES SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <Reveal delay={0}>
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-2">Indicateurs Clés</h2>
            <p className="text-sm text-gray-500">Aperçu des échanges commerciaux bilatéraux (Estimation 2023-2024).</p>
          </div>
        </Reveal>

        <div className="overflow-x-auto border border-gray-200 rounded-none">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 text-xs uppercase tracking-widest text-gray-600 font-semibold">Secteur</th>
                <th className="p-4 text-xs uppercase tracking-widest text-gray-600 font-semibold">Volume Export (M€)</th>
                <th className="p-4 text-xs uppercase tracking-widest text-gray-600 font-semibold">Volume Import (M€)</th>
                <th className="p-4 text-xs uppercase tracking-widest text-gray-600 font-semibold">Tendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { sector: "Agro-industrie", exp: "120", imp: "45", trend: "↗️" },
                { sector: "Mines & Métaux", exp: "85", imp: "20", trend: "↗️" },
                { sector: "Textile", exp: "30", imp: "60", trend: "➡️" },
                { sector: "Services/Tourisme", exp: "15", imp: "25", trend: "↗️" },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm font-medium">{row.sector}</td>
                  <td className="p-4 text-sm">{row.exp}</td>
                  <td className="p-4 text-sm">{row.imp}</td>
                  <td className="p-4 text-sm">{row.trend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── DOWNLOADABLE STATS ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto border-t border-gray-100">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold mb-2">Jeux de Données</h2>
            <p className="text-sm text-gray-500">Téléchargez les fichiers bruts pour vos propres analyses.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {statsResources.map((r, i) => (
            <Reveal key={r.id} delay={i * 100}>
              <div className="flex items-center justify-between p-6 border border-gray-200 hover:border-[#C1121F] transition-all rounded-none bg-white group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gray-100 group-hover:bg-red-50 transition-colors rounded-none">
                    <IconFrame name={r.icon as any} color={r.color} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{r.title}</h3>
                    <p className="text-xs text-gray-500">{r.type} · {r.pages} pages/feuilles</p>
                  </div>
                </div>
                <button className="text-xs uppercase tracking-widest font-bold text-[#C1121F] hover:underline">
                  Télécharger
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
