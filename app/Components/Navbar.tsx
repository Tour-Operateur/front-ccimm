"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { label } from "motion/react-client";

const navItems = [
  {
    label: "Accueil",
    href: "/",
    children: [
      { label: "Actualités récentes", href: "/accueil/#actualites" },
      { label: "Mot du Président", href: "/accueil/#president" }
    ]
  },
  {
    label: "Qui sommes-nous",
    href: "/a-propos",
    children: [
      { label: "Mission & Vision", href: "/a-propos/mission-vision" },
      { label: "Bureau & Conseil", href: "/a-propos/bureau-conseil" },
    ],
  },
  {
    label: "Services aux Membres",
    href: "/membership",
    children: [
      { label: "Adhésion", href: "/membership" },
      { label: "Annuaire des Entreprises", href: "/membership#members" },
      { label: "Appui-conseil", href: "/membership#membership-benefits" },
    ],
  },
  {
    label: "Opportunités d'Affaires",
    href: "/opportunites",
    children: [
      { label: "Investir à Madagascar", href: "/opportunites/madagascar" },
      { label: "Investir au Maroc", href: "/opportunites/maroc" },
      { label: "Appels d'offres", href: "/opportunites/appels-offres" },
      { label: "Guide juridique & fiscal", href: "/opportunites/guide" },
    ],
  },
  {
    label: "Agenda & Événements",
    href: "/evenements",
  },
  {
    label: "Ressources",
    href: "/ressources",
    children: [
      { label: "Centre de documentation", href: "/ressources/documentation" },
      { label: "Rapports sectoriels", href: "/ressources/rapports" },
      { label: "Statistiques commerciales", href: "/ressources/statistiques" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [topStripVisible, setTopStripVisible] = useState(true);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setTopStripVisible(latest < 24);
  });

  return (
    <header className="w-full sticky inset-0 z-50">
      {/* Top strip */}
      <motion.div
        initial={false}
        animate={{
          height: topStripVisible ? 36 : 0,
          opacity: topStripVisible ? 1 : 0,
          y: topStripVisible ? 0 : -10,
        }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="overflow-hidden bg-[#C1121F] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
              </svg>
              contact@ccimm.org
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
              </svg>
              +261 20 xx xxx xx
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/espace-membre" className="bg-white text-[#C1121F] font-semibold px-3 py-0.5 text-[11px] tracking-wide uppercase hover:bg-red-50 transition-colors">
              Espace Membre
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Logo bar */}
      <div className="bg-white border-b-2 border-[#1B4332]">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {/* Madagascar flag colors block */}
              <div className="flex flex-col w-2 h-12">
                <div className="flex-1 bg-[#FC3D32]" />
                <div className="flex-1 bg-[#007E3A]" />
              </div>
              <div className="border-l-2 border-gray-200 pl-3">
                <div className="text-[22px] font-black tracking-tight text-[#1B1B1B] leading-none">CCIMM</div>
                <div className="text-[9px] font-medium tracking-[0.15em] text-gray-500 uppercase mt-0.5 leading-tight">
                  Chambre de Commerce &amp; d&apos;Industrie<br />Madagascar — Maroc
                </div>
              </div>
              {/* Morocco flag colors block */}
              <div className="flex flex-col w-2 h-12 ml-1">
                <div className="flex-1 bg-[#C1121F]" />
                <div className="flex-1 bg-[#C1121F]" />
              </div>
            </div>
          </Link>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="mr-2 inline-flex items-center bg-[#eef2ef] px-1.5 py-1">
              <button className="bg-[#1B4332] px-3 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-white uppercase transition-colors">
                FR
              </button>
              <button className="px-3 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#5d6b66] uppercase transition-colors hover:text-[#1B4332]">
                AR
              </button>
            </div>
            <Link
              href="/services/adhesion"
              className="bg-[#1B4332] text-white text-sm font-semibold px-5 py-2.5 uppercase tracking-wide hover:bg-[#214d39] transition-colors"
            >
              Devenir Membre
            </Link>
            <Link
              href="/opportunites"
              className="border-2 border-[#C1121F] text-[#C1121F] text-sm font-semibold px-5 py-2.5 uppercase tracking-wide hover:bg-[#C1121F] hover:text-white transition-colors"
            >
              Investir
            </Link>
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="inline-flex items-center bg-[#eef2ef] px-1 py-1">
              <button className="bg-[#1B4332] px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
                FR
              </button>
              <button className="px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#5d6b66] uppercase">
                AR
              </button>
            </div>
            <button
              className="rounded-full border border-gray-200 p-2 text-gray-700 transition-colors hover:bg-gray-50"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {mobileOpen
                  ? <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="hidden lg:block bg-[#1B4332] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-stretch">
            {navItems.map((item) => (
              <li
                key={item.label}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1.5 px-4 py-3.5 text-[13px] font-semibold tracking-wide uppercase whitespace-nowrap transition-colors border-b-2 ${
                    activeDropdown === item.label
                      ? "border-[#d6b36a] bg-white/8 text-white"
                      : "border-transparent text-white/82 hover:bg-white/6 hover:text-white hover:border-white/12"
                  }`}
                >
                  {item.label}
                  {item.children && (
                    <svg className="w-3 h-3 mt-0.5 opacity-70" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                    </svg>
                  )}
                </Link>

                {/* Dropdown */}
                {item.children && activeDropdown === item.label && (
                  <div className="absolute left-0 top-full z-50 min-w-[240px] bg-white border-t-2 border-[#C1121F] shadow-lg">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="flex items-center gap-3 border-b border-gray-100 px-5 py-3 text-[13px] font-medium text-gray-700 transition-colors last:border-none hover:bg-[#f8faf9] hover:text-[#1B4332]"
                      >
                        <span className="w-1 h-1 bg-[#C1121F] block flex-shrink-0" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1B4332] text-white border-t border-white/20">
          {navItems.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between">
                <Link
                  href={item.href}
                  className="flex-1 px-5 py-3.5 text-sm font-semibold uppercase tracking-wide text-white/90"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    className="px-4 py-3.5"
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                    }
                  >
                    <svg
                      className={`w-4 h-4 transition-transform ${mobileExpanded === item.label ? "rotate-180" : ""}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                    </svg>
                  </button>
                )}
              </div>
              {item.children && mobileExpanded === item.label && (
                <div className="bg-[#163828] border-t border-white/10">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="flex items-center gap-3 px-8 py-3 text-[13px] text-white/80 hover:text-white border-b border-white/5 last:border-none"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="w-1 h-1 bg-[#C1121F] block flex-shrink-0" />
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
              <div className="border-b border-white/10" />
            </div>
          ))}
          <div className="p-4 flex flex-col gap-2">
            <Link
              href="/services/adhesion"
              className="bg-[#C1121F] text-white text-sm font-semibold px-5 py-3 text-center uppercase tracking-wide"
              onClick={() => setMobileOpen(false)}
            >
              Devenir Membre
            </Link>
            <Link
              href="/opportunites"
              className="border border-white text-white text-sm font-semibold px-5 py-3 text-center uppercase tracking-wide"
              onClick={() => setMobileOpen(false)}
            >
              Investir
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
