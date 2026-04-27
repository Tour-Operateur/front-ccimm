"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, IconFrame } from "../Components/UI";

// ── Composant pour les cartes de mise en avant ──
interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  link: string;
  linkText: string;
  color: string;
}

function FeatureCard({ title, description, icon, link, linkText, color }: FeatureCardProps) {
  return (
    <div className="group border border-gray-200 hover:border-[#C1121F] transition-all bg-white hover:shadow-lg">
      <div className="p-8">
        <div className="p-3 bg-gray-100 group-hover:bg-red-50 transition-colors rounded-none inline-flex mb-5">
          <IconFrame name={icon as any} color={color} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">{description}</p>
        <Link
          href={link}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C1121F] hover:gap-3 transition-all"
        >
          {linkText}
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

// ── Composant pour les chiffres clés ──
interface StatItemProps {
  value: string;
  label: string;
  icon: string;
  delay: number;
}

function StatItem({ value, label, icon, delay }: StatItemProps) {
  return (
    <Reveal delay={delay}>
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-gray-100 rounded-none">
            <IconFrame name={icon as any} color="#C1121F" />
          </div>
        </div>
        <div className="text-3xl md:text-4xl font-bold text-[#C1121F] mb-2">{value}</div>
        <div className="text-xs uppercase tracking-widest text-gray-500">{label}</div>
      </div>
    </Reveal>
  );
}

// ── Composant pour les secteurs d'investissement ──
interface SectorCardProps {
  name: string;
  icon: string;
  opportunities: string[];
  delay: number;
}

function SectorCard({ name, icon, opportunities, delay }: SectorCardProps) {
  return (
    <Reveal delay={delay}>
      <div className="border border-gray-200 bg-white p-6 hover:border-[#C1121F] transition-all group">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-2 bg-gray-100 group-hover:bg-red-50 transition-colors">
            <IconFrame name={icon as any} color="#C1121F" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">{name}</h3>
        </div>
        <ul className="space-y-2">
          {opportunities.map((opp, i) => (
            <li key={i} className="text-sm text-gray-500 flex items-start gap-2">
              <span className="text-[#C1121F] mt-1">•</span>
              <span>{opp}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

// ── Page Principale Investir ──
export default function InvestirPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroO = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const stats = [
    { value: "2", label: "Pays d'investissement", icon: "customs", delay: 0 },
    { value: "15%", label: "Croissance moyenne du PIB sectoriel", icon: "chart", delay: 100 },
    { value: "50+", label: "Projets d'investissement", icon: "contacts", delay: 200 },
    { value: "€2.5Md", label: "Volume d'échanges bilatéraux", icon: "leaf", delay: 300 },
  ];

  const sectors = [
    {
      name: "Agro-industrie",
      icon: "leaf",
      opportunities: [
        "Transformation agricole et alimentaire",
        "Irrigation et équipements agricoles",
        "Export de produits tropicaux",
        "Bio-industrie et certification",
      ],
    },
    {
      name: "Mines & Métaux",
      icon: "customs",
      opportunities: [
        "Exploitation minière responsable",
        "Traitement de minerais",
        "Logistique minière",
        "Services et maintenance",
      ],
    },
    {
      name: "Textile & Habillement",
      icon: "contacts",
      opportunities: [
        "Production textile durable",
        "Confection pour l'export",
        "Cuir et accessoires",
        "Industrie créative",
      ],
    },
    {
      name: "BTP & Infrastructures",
      icon: "chart",
      opportunities: [
        "Construction de logements",
        "Routes et ponts",
        "Énergies renouvelables",
        "Aménagement urbain",
      ],
    },
    {
      name: "Services & Technologies",
      icon: "contacts",
      opportunities: [
        "Digitalisation des entreprises",
        "Fintech et services financiers",
        "BPO et centres d'appels",
        "E-commerce et logistique",
      ],
    },
    {
      name: "Tourisme & Hôtellerie",
      icon: "leaf",
      opportunities: [
        "Écotourisme et lodges",
        "Hôtellerie d'affaires",
        "Gastronomie et art de vivre",
        "Tourisme d'aventure",
      ],
    },
  ];

  const advantages = [
    {
      title: "Cadre juridique attractif",
      description: "Codes des investissements modernes, garanties de transfert des capitaux et protection des investisseurs.",
      icon: "customs",
    },
    {
      title: "Zones franches et incitations",
      description: "Exonérations fiscales jusqu'à 10 ans, TVA à 0% sur les équipements, zones industrielles dédiées.",
      icon: "chart",
    },
    {
      title: "Main-d'œuvre qualifiée",
      description: "Jeune population formée, coûts compétitifs, formations professionnelles adaptées aux besoins.",
      icon: "contacts",
    },
    {
      title: "Position stratégique",
      description: "Accès aux marchés africains, européens et asiatiques via accords commerciaux préférentiels.",
      icon: "leaf",
    },
  ];

  return (
    <div className="bg-white text-gray-900 min-h-screen">

      {/* ── HERO SECTION ── */}
      <section ref={heroRef} className="relative overflow-hidden bg-white" style={{ minHeight: "80svh" }}>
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
        >INVEST</div>

        <motion.div
          style={{ y: heroY, opacity: heroO, minHeight: "80svh", paddingTop: "8rem", paddingBottom: "4rem" }}
          className="relative max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col justify-center"
        >
          <Reveal delay={0}>
           
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight text-gray-900">
              Investissez dans <br />
              <span className="text-[#C1121F]">l'Afrique Australe et du Nord</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
              Découvrez les opportunités d'investissement à Madagascar et au Maroc. 
              Accompagnement personnalisé, études de marché et mise en relation 
              avec les partenaires locaux.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <button className="px-6 py-3 bg-[#C1121F] text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors rounded-none">
                Explorer les opportunités
              </button>
              <button className="px-6 py-3 border border-gray-300 text-gray-700 text-xs font-bold uppercase tracking-widest hover:border-[#C1121F] hover:text-[#C1121F] transition-all rounded-none">
                Contact investissement
              </button>
            </div>
          </Reveal>
        </motion.div>
      </section>

      {/* ── STATS SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto border-t border-gray-100">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} />
          ))}
        </div>
      </section>

      {/* ── WHY INVEST SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Pourquoi investir
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Un environnement propice aux <span className="text-[#C1121F]">affaires</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Madagascar et le Maroc offrent des atouts complémentaires pour les investisseurs
              internationaux : stabilité, croissance et incitations.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {advantages.map((adv, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="text-center group">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-gray-100 group-hover:bg-red-50 transition-colors rounded-none">
                    <IconFrame name={adv.icon as any} color="#C1121F" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{adv.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{adv.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── SECTORS OF INVESTMENT ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto bg-gray-50 border-y border-gray-100">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Secteurs clés
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Opportunités par <span className="text-[#C1121F]">secteur</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Explorez les secteurs prioritaires avec un fort potentiel de croissance
              et des incitations spécifiques.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sector, i) => (
            <SectorCard key={i} {...sector} delay={i * 100} />
          ))}
        </div>
      </section>

      {/* ── FEATURE CARDS : APPELS D'OFFRE + GUIDE JURIDIQUE ── */}
      <section className="px-6 md:px-10 py-20 max-w-[1200px] mx-auto">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Accès rapide
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ressources pour <span className="text-[#C1121F]">investir</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Accédez directement aux appels d'offre et aux guides juridiques et fiscaux
              pour préparer votre stratégie d'investissement.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <FeatureCard
            title="Appels d'Offre & Marchés Publics"
            description="Consultez les appels d'offre actuels émis par les opérateurs malgaches et marocains. Filtrez par secteur, statut ou pays et soumettez votre candidature."
            icon="customs"
            link="/opportunites/appels-offres"
            linkText="Voir les appels d'offre"
            color="#C1121F"
          />
          <FeatureCard
            title="Guide Juridique & Fiscal"
            description="Accédez aux textes, codes et procédures juridiques et fiscales. Analyses comparatives entre Madagascar et le Maroc, mises à jour réglementaires."
            icon="contacts"
            link="/opportunites/guide"
            linkText="Consulter le guide"
            color="#C1121F"
          />
        </div>
      </section>

      {/* ── TESTIMONIALS SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto bg-gray-50 border-y border-gray-100">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Témoignages
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ils ont choisi d'<span className="text-[#C1121F]">investir</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal delay={0}>
            <div className="bg-white p-8 border border-gray-200 relative">
              <div className="absolute top-4 right-4 text-6xl text-gray-100 font-serif">"</div>
              <p className="text-gray-600 leading-relaxed mb-6 relative z-10">
                L'accompagnement de la CCI nous a permis d'identifier les meilleures opportunités
                à Madagascar. Les appels d'offre et le guide juridique ont été des ressources précieuses.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold">
                  JD
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Jean Dupont</p>
                  <p className="text-xs text-gray-400">CEO, Groupe AgroMAD</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="bg-white p-8 border border-gray-200 relative">
              <div className="absolute top-4 right-4 text-6xl text-gray-100 font-serif">"</div>
              <p className="text-gray-600 leading-relaxed mb-6 relative z-10">
                La plateforme nous a facilité la compréhension du cadre fiscal marocain.
                Les guides comparatifs sont particulièrement utiles pour nos décisions stratégiques.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold">
                  SB
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Sophie Benali</p>
                  <p className="text-xs text-gray-400">Directrice, TechAfrica</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA CONTACT SECTION ── */}
      <section className="px-6 md:px-10 py-20 max-w-[1200px] mx-auto">
        <Reveal delay={0}>
          <div className="bg-gray-900 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{
              backgroundImage: "linear-gradient(#C1121F 1px,transparent 1px),linear-gradient(90deg,#C1121F 1px,transparent 1px)",
              backgroundSize: "32px 32px",
            }} />
            <div className="relative">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Prêt à investir ?</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Contactez notre équipe dédiée</h2>
              <p className="text-gray-400 text-sm max-w-md">
                Bénéficiez d'un accompagnement personnalisé pour votre projet d'investissement
                à Madagascar ou au Maroc.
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

    </div>
  );
}