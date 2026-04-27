"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, IconFrame, ResourceIcon } from "../../Components/UI";
import { resources, Resource } from "../../Components/Resources";

export default function ReportsPage() {
  const reportResources = resources.filter(r => r.category === "rapports");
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
        >RS</div>

        <motion.div
          style={{ y: heroY, opacity: heroO, minHeight: "70svh", paddingTop: "8rem", paddingBottom: "4rem" }}
          className="relative max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col justify-center"
        >
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-6 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Ressources › Rapports Sectoriels
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
              Analyses & <br /> <span className="text-[#C1121F]">Rapports Sectoriels</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              Explorez nos études approfondies sur les marchés malgaches et marocains. 
              Des analyses stratégiques pour identifier les opportunités de croissance et 
              comprendre les dynamiques sectorielles.
            </p>
          </Reveal>
        </motion.div>
      </section>

      {/* ── FEATURED REPORT ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <Reveal delay={100}>
          <div className="bg-[#1B4332] text-white p-8 md:p-12 flex flex-col lg:flex-row gap-12 items-center rounded-none relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 -mr-20 -mt-20 rotate-45 pointer-events-none" />
            <div className="lg:w-1/2 z-10">
              <div className="text-xs tracking-wider uppercase text-white/60 mb-4">Rapport Phare 2024</div>
              <h2 className="text-3xl font-semibold mb-6 leading-tight">
                L'Agro-industrie : Le Nouveau <br /> Moteur d'Échange Bilatéral
              </h2>
              <p className="text-white/80 mb-8 leading-relaxed">
                Ce rapport détaille les flux d'exportation de la vanille et du girofle, 
                ainsi que les opportunités de transformation locale pour augmenter la valeur ajoutée.
              </p>
              <button className="bg-white text-[#1B4332] px-8 py-3 text-xs tracking-wider uppercase font-bold hover:bg-gray-100 transition-colors rounded-none">
                Lire le rapport complet
              </button>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
               <div className="bg-white/10 p-6 backdrop-blur-sm border border-white/20 rounded-none text-center">
                  <div className="text-3xl font-bold mb-1">+15%</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-70">Croissance Export</div>
               </div>
               <div className="bg-white/10 p-6 backdrop-blur-sm border border-white/20 rounded-none text-center">
                  <div className="text-3xl font-bold mb-1">48</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-70">Pages d'analyse</div>
               </div>
               <div className="bg-white/10 p-6 backdrop-blur-sm border border-white/20 rounded-none text-center">
                  <div className="text-3xl font-bold mb-1">12</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-70">Secteurs Clés</div>
               </div>
               <div className="bg-white/10 p-6 backdrop-blur-sm border border-white/20 rounded-none text-center">
                  <div className="text-3xl font-bold mb-1">2024</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-70">Édition Actualisée</div>
               </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── REPORTS GRID ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto border-t border-gray-100">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Tous les Rapports</h2>
            <p className="text-sm text-gray-500">Triez par secteur pour trouver l'information recherchée.</p>
          </div>
          <div className="hidden md:flex gap-2">
            {["Tous", "Agriculture", "Mines", "Tourisme"].map(tag => (
              <button key={tag} className="px-4 py-2 text-xs uppercase tracking-wider border border-gray-200 hover:border-[#C1121F] transition-colors rounded-none">
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reportResources.map((r, i) => (
            <Reveal key={r.id} delay={i * 100}>
              <div className="group bg-white border border-gray-200 p-8 flex flex-col h-full hover:border-[#C1121F] transition-all rounded-none">
                <div className="flex justify-between items-start mb-6">
                  <IconFrame name={r.icon} color={r.color} />
                  <span className="text-[10px] uppercase tracking-widest bg-gray-100 px-2 py-1 rounded-none font-medium">
                    {r.type}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-3 group-hover:text-[#C1121F] transition-colors">
                  {r.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-grow">
                  {r.desc}
                </p>
                <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-xs text-gray-400">{r.date}</span>
                  <button className="text-xs uppercase tracking-widest font-bold text-[#C1121F] hover:underline">
                    Télécharger
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
