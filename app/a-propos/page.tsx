"use client";

import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";

type AboutIconName = "partnership" | "globe" | "shield" | "growth";

function StrokeIcon({
  name,
  color,
  size = 24,
}: {
  name: AboutIconName;
  color: string;
  size?: number;
}) {
  const common = {
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {name === "partnership" && (
        <>
          <circle cx="7.5" cy="8" r="3" {...common} />
          <circle cx="16.5" cy="8" r="3" {...common} />
          <path d="M4.5 18c.8-2.6 2.3-4 4.5-4s3.7 1.4 4.5 4" {...common} />
          <path d="M10.5 18c.8-2.3 2.2-3.4 4-3.4 1.6 0 2.9.8 4 3.4" {...common} />
        </>
      )}
      {name === "globe" && (
        <>
          <circle cx="12" cy="12" r="8" {...common} />
          <path d="M4 12h16" {...common} />
          <path d="M12 4c2.6 2.2 3.9 4.9 3.9 8s-1.3 5.8-3.9 8c-2.6-2.2-3.9-4.9-3.9-8S9.4 6.2 12 4Z" {...common} />
        </>
      )}
      {name === "shield" && (
        <>
          <path d="M12 3.5 6 6v4.8c0 4.3 2.4 7.5 6 9.7 3.6-2.2 6-5.4 6-9.7V6l-6-2.5Z" {...common} />
          <path d="m9.4 11.9 1.8 1.8 3.7-3.9" {...common} />
        </>
      )}
      {name === "growth" && (
        <>
          <path d="M5 18h14" {...common} />
          <path d="M7 15.5 11 11l3 3 5-5" {...common} />
          <path d="M16.5 9H19v2.5" {...common} />
        </>
      )}
    </svg>
  );
}

function AboutIconBadge({ name }: { name: AboutIconName }) {
  return (
    <div className="w-[52px] h-[52px] rounded-[14px] border border-gray-200 bg-[#F7F8F7] flex items-center justify-center mb-5">
      <StrokeIcon name={name} color="#C1121F" />
    </div>
  );
}

// ─── Hook intersection observer ──────────────────────────────────
function useReveal<T extends HTMLElement>(): readonly [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ─── Animated Counter ─────────────────────────────────────────────
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useReveal<HTMLSpanElement>();
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [visible, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── Section wrapper with fade-up ────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, visible] = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── DATA ─────────────────────────────────────────────────────────
const stats = [
  { value: 120, suffix: "+", label: "Membres actifs" },
  { value: 2, suffix: " pays", label: "Madagascar & Maroc" },
  { value: 35, suffix: "+", label: "Événements organisés" },
  { value: 15, suffix: " M€", label: "Échanges facilités" },
];

const values = [
  {
    icon: "partnership" as const,
    title: "Coopération Sud-Sud",
    desc: "Nous bâtissons des ponts économiques durables entre deux nations en pleine croissance.",
  },
  {
    icon: "globe" as const,
    title: "Impact Diplomatique",
    desc: "Nos actions s'inscrivent dans le cadre des relations bilatérales officielles Madagascar–Maroc.",
  },
  {
    icon: "shield" as const,
    title: "Intégrité & Transparence",
    desc: "Gouvernance exemplaire, conformité aux normes institutionnelles internationales.",
  },
  {
    icon: "growth" as const,
    title: "Innovation & Croissance",
    desc: "Accompagner les entreprises membres dans leur expansion internationale.",
  },
];

const bureau = [
  {
    name: "Président",
    role: "Bureau Exécutif",
    territory: "MA-MG",
    color: "#C1121F",
    initials: "PR",
  },
  {
    name: "Vice-Président",
    role: "Bureau Exécutif",
    territory: "MG",
    color: "#1B4332",
    initials: "VP",
  },
  {
    name: "Secrétaire Général",
    role: "Bureau Exécutif",
    territory: "MA",
    color: "#C1121F",
    initials: "SG",
  },
  {
    name: "Trésorier",
    role: "Bureau Exécutif",
    territory: "MG",
    color: "#1B4332",
    initials: "TR",
  },
];

const ca = [
  { title: "Administrateur — Secteur Agro-industrie", pays: "Madagascar" },
  { title: "Administrateur — Secteur Minier", pays: "Madagascar" },
  { title: "Administrateur — Secteur Tourisme", pays: "Madagascar" },
  { title: "Administrateur — Secteur Agriculture", pays: "Maroc" },
  { title: "Administrateur — Secteur Phosphates", pays: "Maroc" },
  { title: "Administrateur — Secteur Automobile", pays: "Maroc" },
];

// ─── COMPONENT ───────────────────────────────────────────────────
export default function AboutPage() {
  return (
    <div className="font-sans bg-white text-gray-900">
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden px-6 md:px-10 py-12 md:py-20 bg-[url('https://images.pexels.com/photos/5466271/pexels-photo-5466271.jpeg')] bg-cover bg-center"
      >
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-black/55" />

        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C1121F] via-white to-[#1B4332]" />

        <div className="max-w-[1200px] mx-auto relative z-10 mt-10">
          {/* Breadcrumb */}
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/24 rounded px-4 py-1.5 mb-12 text-xs tracking-wider uppercase text-white">
              <span>CCIMM</span>
              <span className="opacity-50">›</span>
              <span>À Propos</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <Reveal delay={80}>
              <div>
                <h1 className="text-4xl md:text-6xl font-semibold leading-tight text-white mb-6 tracking-tight">
                  La Chambre de
                  <br />
                  Commerce & Industrie
                  <br />
                  <span className="text-[#C1121F]">Madagascar</span>
                  <span className="text-white/40"> — </span>
                  <span className="text-white">Maroc</span>
                </h1>

                <p className="text-lg leading-relaxed text-white/90 max-w-md mb-12">
                  Pont économique bilatéral entre deux nations en pleine expansion,
                  la CCIMM œuvre pour le développement du commerce, de l&apos;investissement
                  et de la coopération Sud-Sud depuis sa création.
                </p>

                <div className="flex gap-4 flex-wrap">
                  <a
                    href="#mission"
                    className="bg-[#C1121F] text-white px-8 py-3.5 text-sm tracking-wider uppercase inline-block transition-all hover:bg-[rgba(193,18,31,0.88)]"
                  >
                    Notre Mission
                  </a>

                  <a
                    href="#organigramme"
                    className="border border-white/32 text-white px-8 py-3.5 text-sm tracking-wider uppercase inline-block transition-all hover:bg-white/10"
                  >
                    Gouvernance
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px mt-10 lg:mt-0">
              {stats.map((s, i) => (
                <Reveal key={i} delay={120 + i * 60}>
                  <div
                    className={`p-6 md:p-8 text-center border border-white/12 transition-all hover:bg-white/10 h-full ${
                      i % 2 === 0 ? "bg-white/6" : "bg-white/8"
                    }`}
                  >
                    <div
                      className={`text-3xl md:text-4xl font-semibold -tracking-tight mb-2 leading-none ${
                        i % 2 === 0 ? "text-[#C1121F]" : "text-white"
                      }`}
                    >
                      <Counter target={s.value} suffix={s.suffix} />
                    </div>

                    <div className="text-xs text-white/70 tracking-wider uppercase">
                      {s.label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom border */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C1121F] via-white to-[#1B4332]" />
      </section>

      {/* ── MISSION & VISION ── */}
      <section id="mission" className="py-16 md:py-32 px-6 md:px-10 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          <Reveal delay={0}>
            <div className="border-l-[4px] border-[#C1121F] pl-6 md:pl-10">
              <div className="text-xs tracking-wider uppercase text-[#C1121F] mb-4">
                01 — Mission
              </div>
              <h2 className="text-3xl font-semibold leading-snug mb-6 tracking-tight">
                Faciliter les échanges
                <br />
                économiques bilatéraux
              </h2>
              <p className="text-base leading-loose text-gray-700 mb-5">
                La CCIMM a pour mission principale de promouvoir et développer les
                relations commerciales, industrielles et économiques entre Madagascar
                et le Maroc. Elle constitue un cadre institutionnel reconnu pour les
                entreprises des deux pays souhaitant s&apos;implanter ou se développer sur
                le corridor économique Madagascar–Maroc.
              </p>
              <p className="text-base leading-loose text-gray-700">
                À travers ses programmes d&apos;appui-conseil, ses missions économiques,
                et son réseau diplomatique, la CCIMM accompagne ses membres à chaque
                étape de leur développement international.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="border-l-[4px] border-[#1B4332] pl-6 md:pl-10">
              <div className="text-xs tracking-wider uppercase text-[#1B4332] mb-4">
                02 — Vision
              </div>
              <h2 className="text-3xl font-semibold leading-snug mb-6 tracking-tight">
                Devenir la référence du
                <br />
                corridor Sud-Sud
              </h2>
              <p className="text-base leading-loose text-gray-700 mb-5">
                Notre vision est de positionner la CCIMM comme la plateforme institutionnelle
                de référence pour toutes les entreprises opérant sur l&apos;axe Madagascar–Maroc,
                alignée avec les standards des plus grandes Chambres de Commerce mondiales.
              </p>
              <p className="text-base leading-loose text-gray-700">
                D&apos;ici 2030, la CCIMM ambitionne de tripler le volume des échanges facilités,
                d&apos;intégrer 300 membres actifs et de lancer 10 missions économiques bilatérales
                par an.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── VALEURS ── */}
      <section className="bg-[#F7F8F7] py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <div className="text-xs tracking-wider uppercase text-[#C1121F] mb-4">
                03 — Valeurs Fondatrices
              </div>
              <h2 className="text-4xl font-semibold text-gray-900 tracking-tight">
                Ce qui nous définit
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-px">
            {values.map((v, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="bg-white border border-gray-200 p-7 cursor-default transition-all hover:bg-[#F7F8F7] hover:border-gray-300">
                  <AboutIconBadge name={v.icon} />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 tracking-wide">
                    {v.title}
                  </h3>
                  <p className="text-sm text-gray-700 leading-loose">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ORGANIGRAMME ── */}
      <section id="organigramme" className="py-16 md:py-32 px-6 md:px-10 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="mb-16">
              <div className="text-xs tracking-wider uppercase text-[#C1121F] mb-4">
                04 — Gouvernance
              </div>
              <h2 className="text-4xl font-semibold tracking-tight">
                Bureau Exécutif & Conseil
                <br />
                d&apos;Administration
              </h2>
            </div>
          </Reveal>

          {/* President card highlighted */}
          <Reveal delay={0}>
            <div className="bg-gradient-to-br from-[#1B4332] to-[rgba(27,67,50,0.92)] border border-[#C1121F]/30 p-8 md:p-12 mb-px flex flex-col md:flex-row items-center gap-8 md:gap-12 text-center md:text-left">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#C1121F] to-[rgba(193,18,31,0.82)] flex items-center justify-center text-2xl font-semibold text-white flex-shrink-0 shadow-lg">
                PR
              </div>
              <div className="flex-1">
                <div className="text-xs tracking-wider uppercase text-[#C1121F] mb-2">
                  MA-MG — Bureau Exécutif
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">Président</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Représentant officiel de la CCIMM auprès des institutions diplomatiques, économiques
                  et gouvernementales des deux pays. Préside les assemblées générales et oriente la stratégie.
                </p>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-white/20 pt-8 md:pt-0 md:pl-12 text-center flex-shrink-0">
                <div className="text-3xl font-semibold text-[#C1121F]">1er</div>
                <div className="text-xs tracking-wider uppercase text-white/70">
                  Rang
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bureau grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-px mb-px">
            {bureau.slice(1).map((m, i) => (
              <Reveal key={i} delay={(i + 1) * 80}>
                <div className="bg-white border border-gray-200 p-8 transition-all hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-sm font-semibold text-white mb-5"
                    style={{ backgroundColor: m.color }}
                  >
                    {m.initials}
                  </div>
                  <div className="text-xs tracking-wider uppercase text-gray-600 mb-1">
                    {m.territory} — {m.role}
                  </div>
                  <h4 className="text-base font-semibold text-gray-900">{m.name}</h4>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Conseil d'administration */}
          <Reveal delay={200}>
            <div className="mt-16 mb-8">
              <h3 className="text-xl font-semibold tracking-wide border-b border-gray-200 pb-4 flex items-center gap-4 text-gray-900">
                <span className="w-8 h-0.5 bg-gradient-to-r from-[#C1121F] to-[#1B4332] inline-block" />
                Conseil d&apos;Administration
              </h3>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-px">
            {ca.map((c, i) => (
              <Reveal key={i} delay={i * 60}>
                <div
                  className={`bg-white border-l-[3px] p-5 flex justify-between items-center transition-all hover:bg-[#F7F8F7] ${
                    i % 2 === 0 ? "border-l-[#C1121F]" : "border-l-[#1B4332]"
                  }`}
                >
                  <div>
                    <div className="text-sm font-medium text-gray-900 mb-1">{c.title}</div>
                    <div className="text-xs text-gray-600 tracking-wider">{c.pays}</div>
                  </div>
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{
                      backgroundColor: i % 2 === 0 ? "#C1121F" : "#1B4332",
                    }}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTENAIRES INSTITUTIONNELS ── */}
      <section
        className="bg-[#F7F8F7] py-16 md:py-20 px-6 md:px-10 border-t-[3px]"
        style={{
          borderImage: "linear-gradient(90deg, #C1121F, #FFFFFF, #1B4332) 1",
        }}
      >
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <div className="text-xs tracking-wider uppercase text-gray-600 mb-6">
                Reconnu par
              </div>
              <div className="flex justify-center flex-wrap gap-6 md:gap-10 items-center">
                {[
                  "Ambassade du Maroc à Antananarivo",
                  "Ministère du Commerce — Madagascar",
                  "CCI Rabat-Salé-Kénitra",
                  "EDBM Madagascar",
                ].map((p, i) => (
                  <div
                    key={i}
                    className="text-sm tracking-wider text-gray-700 uppercase border-b border-[#C1121F]/40 pb-1"
                  >
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}