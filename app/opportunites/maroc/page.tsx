"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, IconFrame } from "../../Components/UI";

// ── Types ──────────────────────────────────────────────────────────────────
interface Opportunity {
  title: string;
  description: string;
  icon: string;
  potential: string;
}

interface Incentive {
  title: string;
  description: string;
  duration: string;
}

interface Zone {
  name: string;
  location: string;
  benefits: string[];
  icon: string;
}

// ── Composant pour les opportunités ──
function OpportunityCard({ title, description, icon, potential, delay }: Opportunity & { delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="group border border-gray-200 hover:border-[#C1121F] transition-all bg-white p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-gray-100 group-hover:bg-red-50 transition-colors rounded-none flex-shrink-0">
            <IconFrame name={icon as any} color="#C1121F" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-3">{description}</p>
            <div className="inline-block px-2 py-1 text-[10px] font-bold bg-green-100 text-green-700 rounded-none">
              Potentiel: {potential}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// ── Composant pour les incitations ──
function IncentiveCard({ title, description, duration, delay }: Incentive & { delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="border border-gray-200 bg-white p-6 text-center group hover:border-[#C1121F] transition-all">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-gray-100 group-hover:bg-red-50 transition-colors rounded-none">
            <IconFrame name="customs" color="#C1121F" />
          </div>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-500 mb-3">{description}</p>
        <div className="inline-block px-2 py-1 text-[10px] font-bold bg-[#C1121F] text-white rounded-none">
          {duration}
        </div>
      </div>
    </Reveal>
  );
}

// ── Composant pour les zones ──
function ZoneCard({ name, location, benefits, icon, delay }: Zone & { delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="border border-gray-200 bg-white p-6 group hover:border-[#C1121F] transition-all">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-gray-100 group-hover:bg-red-50 transition-colors rounded-none">
            <IconFrame name={icon as any} color="#C1121F" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">{name}</h3>
            <p className="text-xs text-gray-400">{location}</p>
          </div>
        </div>
        <ul className="space-y-2">
          {benefits.map((benefit, i) => (
            <li key={i} className="text-sm text-gray-500 flex items-start gap-2">
              <span className="text-[#C1121F] mt-1">✓</span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

// ── Page Principale Investir au Maroc ──
export default function InvestirMarocPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroO = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const opportunities: Opportunity[] = [
    {
      title: "Aéronautique & Défense",
      description: "Production de pièces aéronautiques, maintenance, assemblage et R&D. Pôle aéronautique de Casablanca.",
      icon: "customs",
      potential: "€3Md+",
    },
    {
      title: "Automobile",
      description: "Fabrication de composants, câblage, plasturgie et emboutissage. Tanger Automotive City.",
      icon: "chart",
      potential: "€8Md+",
    },
    {
      title: "Énergies Renouvelables",
      description: "Solaire (Noor), éolien, hydrogène vert et biomasse. Leader africain des énergies propres.",
      icon: "leaf",
      potential: "€5Md+",
    },
    {
      title: "Agro-industrie",
      description: "Transformation agricole, industries laitières, céréalières et halieutiques. Plan Maroc Vert.",
      icon: "contacts",
      potential: "€2.5Md+",
    },
    {
      title: "Technologies & Offshoring",
      description: "BPO, centres d'appels, IT, fintech et services digitaux. Casablanca Finance City.",
      icon: "contacts",
      potential: "€1.5Md+",
    },
    {
      title: "Logistique & Infrastructures",
      description: "Ports (Tanger Med), autoroutes, lignes ferroviaires (LGV) et zones logistiques.",
      icon: "customs",
      potential: "€4Md+",
    },
  ];

  const incentives: Incentive[] = [
    {
      title: "Charte de l'Investissement",
      description: "Prime d'investissement pouvant atteindre 30% du montant investi, plafonnée à MAD 30M.",
      duration: "5-10 ans",
    },
    {
      title: "Zones Franches d'Exportation",
      description: "Exonération d'IS pendant 5 ans, puis taux réduit. TVA et droits d'importation 0%.",
      duration: "5 ans +",
    },
    {
      title: "Casablanca Finance City",
      description: "Taux d'IS réduit à 15% (au lieu de 20%), exonération de TVA et facilitation des visas.",
      duration: "Permanent",
    },
    {
      title: "Économie Verte",
      description: "Crédits d'impôt pour projets d'énergies renouvelables et d'efficacité énergétique.",
      duration: "8 ans",
    },
  ];

  const zones: Zone[] = [
    {
      name: "Tanger Automotive City",
      location: "Tanger - Région Tanger-Tétouan-Al Hoceïma",
      benefits: [
        "Pôle automobile intégré de 350 ha",
        "Proximité du port Tanger Med",
        "Main-d'œuvre qualifiée disponible",
        "Exonérations douanières et fiscales",
      ],
      icon: "customs",
    },
    {
      name: "Casablanca Finance City",
      location: "Casablanca - Pôle financier régional",
      benefits: [
        "Hub financier et tertiaire",
        "Taux d'IS préférentiel (15%)",
        "Réseau international d'affaires",
        "Accompagnement sur mesure",
      ],
      icon: "chart",
    },
    {
      name: "Pôle Technologique Rabat",
      location: "Rabat - Technopolis",
      benefits: [
        "Écosystème startup et innovation",
        "Incubateurs et accélérateurs",
        "Connexions haut débit dédiées",
        "Exonérations pour R&D",
      ],
      icon: "contacts",
    },
    {
      name: "Zone Franche de Nador",
      location: "Nador - Zone Méditerranéenne",
      benefits: [
        "Proximité du port de Beni Ensar",
        "Accès au marché européen",
        "Textile, électronique et logistique",
        "Procédures simplifiées",
      ],
      icon: "leaf",
    },
  ];

  const steps = [
    { number: "01", title: "Étude de faisabilité", description: "Analyse sectorielle et montage financier" },
    { number: "02", title: "Création juridique", description: "Choix de la structure et immatriculation" },
    { number: "03", title: "Obtention des agréments", description: "Autorisations et conventions d'investissement" },
    { number: "04", title: "Lancement & suivi", description: "Mise en production et accompagnement post-création" },
  ];

  const keyFigures = [
    { value: "+3.4%", label: "Croissance PIB (2024)", icon: "chart" },
    { value: "38M", label: "Population", icon: "contacts" },
    { value: "N°2", label: "Destination IDE Afrique", icon: "customs" },
    { value: "50+", label: "Accords de libre-échange", icon: "leaf" },
  ];

  return (
    <div className="bg-white text-gray-900 min-h-screen">

      {/* ── HERO SECTION ── */}
      <section ref={heroRef} className="relative overflow-hidden bg-white" style={{ minHeight: "75svh" }}>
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
        >MAR</div>

        <motion.div
          style={{ y: heroY, opacity: heroO, minHeight: "75svh", paddingTop: "8rem", paddingBottom: "4rem" }}
          className="relative max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col justify-center"
        >
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-6 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Opportunités › Inverstir à Maroc
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight text-gray-900">
              Investissez au <br />
              <span className="text-[#C1121F]">Maroc</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
              Le Maroc est la première destination des investissements directs étrangers en Afrique.
              Stabilité politique, infrastructures modernes et accès privilégié aux marchés
              européens, américains et africains.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <button className="px-6 py-3 bg-[#C1121F] text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors rounded-none">
                Explorer les opportunités
              </button>
              <button className="px-6 py-3 border border-gray-300 text-gray-700 text-xs font-bold uppercase tracking-widest hover:border-[#C1121F] hover:text-[#C1121F] transition-all rounded-none">
                Contacter l'équipe Maroc
              </button>
            </div>
          </Reveal>
        </motion.div>
      </section>

      {/* ── KEY FIGURES ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto border-t border-gray-100">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {keyFigures.map((fig, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gray-100 rounded-none">
                    <IconFrame name={fig.icon as any} color="#C1121F" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-[#C1121F] mb-2">{fig.value}</div>
                <div className="text-xs uppercase tracking-widest text-gray-500">{fig.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── WHY MOROCCO SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto bg-gray-50 border-y border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <Reveal delay={0}>
            <div className="order-2 md:order-1">
              <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
                Pourquoi le Maroc
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Une plateforme <span className="text-[#C1121F]">mondiale</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Le Maroc a développé une infrastructure économique de classe mondiale et
                bénéficie d'accords de libre-échange couvrant plus d'un milliard de consommateurs.
              </p>
              <ul className="space-y-3">
                {[
                  "Accès au marché européen (ALE depuis 2000)",
                  "Zone de libre-échange avec les États-Unis",
                  "Accord agricole avec l'Union Européenne",
                  "Initiative Royale pour l'accès aux pays africains",
                  "Port Tanger Med - 1er port méditerranéen",
                  "LGV Tanger-Casablanca - 1ère LGV d'Afrique",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-[#C1121F] mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="order-1 md:order-2 bg-white p-8 border border-gray-200">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-[#C1121F] mb-2">55+</div>
                <p className="text-sm text-gray-500">Accords de libre-échange</p>
              </div>
              <div className="border-t border-gray-100 pt-6 mt-6">
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#C1121F] mb-2">1.3Md</div>
                  <p className="text-sm text-gray-500">Consommateurs accessibles</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── OPPORTUNITIES SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Opportunités
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Secteurs d'<span className="text-[#C1121F]">excellence</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Le Maroc mise sur des secteurs à forte valeur ajoutée avec une main-d'œuvre qualifiée
              et des coûts compétitifs. Découvrez les opportunités clés.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {opportunities.map((opp, i) => (
            <OpportunityCard key={i} {...opp} delay={i * 80} />
          ))}
        </div>
      </section>

      {/* ── INCENTIVES SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto bg-gray-50 border-y border-gray-100">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Avantages compétitifs
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Incitations et <span className="text-[#C1121F]">soutiens</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Le Maroc propose un cadre incitatif attractif avec des avantages fiscaux
              et des primes d'investissement compétitives.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {incentives.map((inc, i) => (
            <IncentiveCard key={i} {...inc} delay={i * 100} />
          ))}
        </div>
      </section>

      {/* ── ZONES SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Écosystèmes d'affaires
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Zones franches et <span className="text-[#C1121F]">clusters</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Des zones économiques dédiées avec des avantages spécifiques et des
              infrastructures de pointe pour accueillir votre projet.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {zones.map((zone, i) => (
            <ZoneCard key={i} {...zone} delay={i * 100} />
          ))}
        </div>
      </section>

      {/* ── INVESTMENT PROCESS ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto bg-gray-50 border-y border-gray-100">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Accompagnement AMDIE
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comment <span className="text-[#C1121F]">investir ?</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              L'Agence Marocaine de Développement des Investissements (AMDIE) vous accompagne
              à chaque étape de votre projet.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="text-center group">
                <div className="text-5xl font-bold text-gray-200 mb-4 group-hover:text-[#C1121F] transition-colors">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CONTACT SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <Reveal delay={0}>
          <div className="bg-gray-900 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{
              backgroundImage: "linear-gradient(#C1121F 1px,transparent 1px),linear-gradient(90deg,#C1121F 1px,transparent 1px)",
              backgroundSize: "32px 32px",
            }} />
            <div className="relative">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Prêt à investir ?</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Contactez notre équipe Maroc</h2>
              <p className="text-gray-400 text-sm max-w-md">
                Bénéficiez d'un accompagnement personnalisé pour votre projet d'investissement
                et découvrez toutes les opportunités qu'offre le Royaume.
              </p>
            </div>
            <div className="relative flex flex-col gap-3 flex-shrink-0">
              <button className="px-8 py-3.5 bg-[#C1121F] text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors rounded-none whitespace-nowrap">
                Prendre rendez-vous
              </button>
              <button className="px-8 py-3.5 border border-gray-600 text-gray-300 text-xs font-bold uppercase tracking-widest hover:border-white hover:text-white transition-all rounded-none whitespace-nowrap">
                Télécharger la brochure
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── RESSOURCES LINKS ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal delay={0}>
            <Link href="/ressources/appels-offre" className="group block border border-gray-200 hover:border-[#C1121F] transition-all bg-white p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gray-100 group-hover:bg-red-50 transition-colors rounded-none">
                  <IconFrame name="customs" color="#C1121F" />
                </div>
                <span className="text-xs uppercase tracking-widest text-gray-400 group-hover:text-[#C1121F]">Accès rapide →</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Appels d'Offre au Maroc</h3>
              <p className="text-gray-500 text-sm">
                Consultez les appels d'offre actifs au Maroc et soumettez votre candidature.
              </p>
            </Link>
          </Reveal>

          <Reveal delay={100}>
            <Link href="/ressources/guide-juridique" className="group block border border-gray-200 hover:border-[#C1121F] transition-all bg-white p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gray-100 group-hover:bg-red-50 transition-colors rounded-none">
                  <IconFrame name="contacts" color="#C1121F" />
                </div>
                <span className="text-xs uppercase tracking-widest text-gray-400 group-hover:text-[#C1121F]">Accès rapide →</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Guide Juridique Maroc</h3>
              <p className="text-gray-500 text-sm">
                Accédez aux textes et procédures juridiques et fiscales spécifiques au Maroc.
              </p>
            </Link>
          </Reveal>
        </div>
      </section>

    </div>
  );
}