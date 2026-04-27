"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, IconFrame } from "../../Components/UI";
import { resources } from "../../Components/Resources";

export default function DocCenterPage() {
  const docResources = resources.filter(r => r.category === "documentation" || r.category === "guides");
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroO = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative overflow-hidden bg-white" style={{ minHeight: "70svh" }}>
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(#1B4332 1px,transparent 1px),linear-gradient(90deg,#1B4332 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }} />
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "linear-gradient(90deg,#C1121F,#1B4332)" }} />

        <div
          className="absolute right-[-40px] top-[5%] select-none pointer-events-none opacity-[0.04]"
          style={{ fontSize: "clamp(180px,24vw,360px)", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.06em", color: "#1B4332" }}
          aria-hidden
        >DC</div>

        <motion.div
          style={{ y: heroY, opacity: heroO, minHeight: "70svh", paddingTop: "8rem", paddingBottom: "4rem" }}
          className="relative max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col justify-center"
        >
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-6 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Ressources › Centre de Documentation
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
              Centre de <br /> <span className="text-[#1B4332]">Documentation & Guides</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              Votre bibliothèque de référence pour toutes les procédures administratives, 
              cadres juridiques et guides pratiques pour réussir vos implantations.
            </p>
          </Reveal>
        </motion.div>
      </section>

      {/* ── CATEGORIES GRID ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Cadre Juridique", desc: "Lois, décrets et règlements régissant le commerce bilatéral.", icon: "legal", color: "#C1121F" },
            { title: "Procédures Douanières", desc: "Guides pas à pas pour l'importation et l'exportation.", icon: "customs", color: "#1B4332" },
            { title: "Fiscalité & Incitations", desc: "Régimes fiscaux, zones franches et avantages d'investissement.", icon: "chart", color: "#C1121F" },
            { title: "Annuaire CCIMM", desc: "Accès au répertoire complet des membres et partenaires.", icon: "folder", color: "#1B4332" },
            { title: "Guides d'Implantation", desc: "Comment ouvrir une filiale ou un bureau de liaison.", icon: "industry", color: "#C1121F" },
            { title: "Documents Officiels", desc: "Statuts, règlements intérieurs et chartes de la Chambre.", icon: "document", color: "#1B4332" },
          ].map((cat, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="group border border-gray-200 p-8 hover:border-[#1B4332] transition-all rounded-none cursor-pointer bg-white">
                <div className="mb-6">
                  <IconFrame name={cat.icon as any} color={cat.color} />
                </div>
                <h3 className="text-lg font-semibold mb-3 group-hover:text-[#1B4332] transition-colors">{cat.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {cat.desc}
                </p>
                <div className="text-xs uppercase tracking-widest font-bold text-gray-400 group-hover:text-[#1B4332] transition-colors">
                  Explorer la section →
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── DOCUMENT LIST ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto border-t border-gray-100 bg-gray-50">
        <Reveal delay={0}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Documents Récents</h2>
              <p className="text-sm text-gray-500">Les guides et documents les plus consultés ce mois-ci.</p>
            </div>
            <div className="relative w-full md:w-72">
              <input 
                type="text" 
                placeholder="Rechercher un document..." 
                className="w-full border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#1B4332] rounded-none"
              />
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4">
          {docResources.map((r, i) => (
            <Reveal key={r.id} delay={i * 100}>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 bg-white border border-gray-200 hover:border-[#1B4332] transition-all rounded-none gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-100 rounded-none">
                    <IconFrame name={r.icon as any} color={r.color} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{r.title}</h3>
                    <p className="text-xs text-gray-500">{r.type} · {r.pages} pages · {r.date}</p>
                  </div>
                </div>
                <button className="text-xs uppercase tracking-widest font-bold text-[#1B4332] hover:underline whitespace-nowrap">
                  Télécharger PDF
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── HELP SECTION ── */}
      <section className="px-6 md:px-10 py-20 max-w-[800px] mx-auto text-center">
        <Reveal delay={0}>
          <div className="p-12 border-2 border-dashed border-gray-200 rounded-none">
            <h2 className="text-2xl font-semibold mb-4">Vous ne trouvez pas le document ?</h2>
            <p className="text-gray-600 mb-8">
              Notre équipe de documentation est à votre disposition pour vous fournir tout document 
              officiel ou guide spécifique non listé ici.
            </p>
            <button className="bg-[#1B4332] text-white px-8 py-3 text-xs tracking-wider uppercase font-bold hover:bg-[#143225] transition-colors rounded-none">
              Faire une demande de document
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
