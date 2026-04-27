"use client";

import { useState } from "react";
import { Reveal, IconFrame, ResourceIcon } from "../Components/UI";
import { resources, categories, ResourceCard } from "../Components/Resources";
import ReportsPage from "../ressources/rapports/page";
import StatsPage from "../ressources/statistiques/page";
import DocCenterPage from "../ressources/documentation/page";

type Page = "all" | "rapports" | "stats" | "documentation";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Using simple state for routing to keep it lightweight as requested
  // but separating the page content into dedicated components.
  
  const renderPage = () => {
    switch (currentPage) {
      case "rapports":
        return <ReportsPage />;
      case "stats":
        return <StatsPage />;
      case "documentation":
        return <DocCenterPage />;
      default:
        return (
          <div className="bg-white text-gray-900 min-h-screen">
            {/* ── HERO ── */}
            <section
              className="relative overflow-hidden px-6 md:px-10 py-12 md:py-20 bg-[url('https://images.pexels.com/photos/7876669/pexels-photo-7876669.jpeg')] bg-cover bg-center"
            >
              <div className="absolute inset-0 bg-black/55" />
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C1121F] via-white to-[#1B4332]" />

              <div className="max-w-[1200px] mx-auto relative z-10 mt-10 md:mt-0">
                <Reveal delay={0}>
                  <div className="inline-flex items-center gap-2 bg-white/10 border border-white/24 rounded-none px-4 py-1.5 mb-10 text-xs tracking-wider uppercase text-white">
                    CCIMM › Ressources & Documentation
                  </div>
                </Reveal>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-end">
                  <Reveal delay={80}>
                    <div>
                      <h1 className="text-4xl md:text-6xl font-semibold leading-tight text-white mb-5 tracking-tight">
                        Centre de <br /> Ressources & Documentation
                      </h1>
                      <p className="text-base text-white/90 max-w-sm leading-relaxed">
                        Accédez à nos rapports sectoriels, statistiques commerciales et guides pratiques 
                        pour développer vos activités sur le corridor Madagascar–Maroc.
                      </p>
                    </div>
                  </Reveal>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-px mt-8 lg:mt-0">
                    {[
                      { label: "Documents", value: "60+", icon: "document" as any },
                      { label: "Rapports", value: "18", icon: "chart" as any },
                      { label: "Guides", value: "12", icon: "book" as any },
                      { label: "Mise à jour", value: "2024", icon: "refresh" as any },
                    ].map((s, i) => (
                      <Reveal key={i} delay={120 + i * 60}>
                        <div className="bg-white/6 border border-white/12 p-5 md:p-6 text-center transition-all hover:bg-white/10 h-full rounded-none">
                          <div className="flex justify-center mb-2.5">
                            <IconFrame name={s.icon} color="white" inverse size={20} />
                          </div>
                          <div className="text-xl md:text-2xl font-semibold text-[#C1121F] leading-none">{s.value}</div>
                          <div className="text-xs text-white/70 tracking-wider uppercase mt-1">{s.label}</div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ── RESOURCE GRID ── */}
            <section className="px-6 md:px-10 py-12 md:py-20 max-w-[1200px] mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-px">
                {resources.map((r, i) => (
                  <ResourceCard key={r.id} r={r} delay={i * 60} />
                ))}
              </div>
            </section>
          </div>
        );
    }
  };

  return (
    <div className="font-sans bg-white text-gray-900 min-h-screen">
      {/* ── NAVIGATION ── */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="flex gap-0 overflow-x-auto w-full md:w-auto">
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setCurrentPage(c.id as Page)}
                className={`px-5 py-5 text-xs tracking-wider uppercase bg-transparent border-b-[3px] whitespace-nowrap transition-all rounded-none ${
                  currentPage === c.id
                    ? "border-b-[#C1121F] text-[#C1121F] font-medium"
                    : "border-b-transparent text-gray-600"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="relative flex-shrink-0 w-full md:w-auto pb-4 md:pb-0">
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bg-white border border-gray-300 px-10 py-2.5 text-sm text-gray-900 w-full md:w-56 outline-none transition-colors focus:border-[#C1121F] rounded-none"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 flex items-center pointer-events-none">
              <ResourceIcon name="search" color="currentColor" size={16} />
            </span>
          </div>
        </div>
      </nav>

      {renderPage()}

      {/* ── COMMON FOOTER/NEWSLETTER ── */}
      <footer className="px-6 md:px-10 py-16 md:py-20 bg-white border-t border-gray-100">
        <div className="max-w-[700px] mx-auto text-center">
          <Reveal delay={0}>
            <div className="border-t-[3px] pt-12 rounded-none" style={{ borderImage: "linear-gradient(90deg, #C1121F, #FFFFFF, #1B4332) 1" }}>
              <div className="text-xs tracking-wider uppercase text-[#C1121F] mb-4">Restez informé</div>
              <h2 className="text-3xl font-semibold mb-4 tracking-tight">Recevoir nos nouvelles publications</h2>
              <p className="text-sm text-gray-600 mb-10 leading-relaxed">
                Inscrivez-vous pour recevoir en priorité nos rapports sectoriels, statistiques et guides pratiques.
              </p>
              <div className="flex flex-col sm:flex-row gap-px max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Votre adresse email professionnelle"
                  className="flex-1 bg-white border border-gray-300 px-5 py-3.5 text-sm text-gray-900 outline-none focus:border-[#C1121F] transition-colors rounded-none"
                />
                <button className="bg-[#C1121F] text-white border-none px-7 py-3.5 text-xs tracking-wider uppercase cursor-pointer whitespace-nowrap transition-colors hover:bg-[rgba(193,18,31,0.88)] rounded-none">
                  S&apos;abonner
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </footer>
    </div>
  );
}
