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

// ── Page Principale Investir à Madagascar ──
export default function InvestirMadagascarPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroO = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const opportunities: Opportunity[] = [
    {
      title: "Agro-industrie",
      description: "Transformation agricole, irrigation, production de semences, bio-industrie et export de produits tropicaux.",
      icon: "leaf",
      potential: "€500M+",
    },
    {
      title: "Mines & Métaux",
      description: "Exploitation minière responsable, traitement de minerais, logistique minière et services associés.",
      icon: "customs",
      potential: "€2Md+",
    },
    {
      title: "Textile & Habillement",
      description: "Production textile durable, confection pour l'export, cuir et accessoires de mode.",
      icon: "contacts",
      potential: "€300M+",
    },
    {
      title: "BTP & Infrastructures",
      description: "Construction de logements, routes, énergies renouvelables et aménagement urbain.",
      icon: "chart",
      potential: "€1Md+",
    },
    {
      title: "Tourisme & Hôtellerie",
      description: "Écotourisme, lodges de luxe, hôtellerie d'affaires et tourisme d'aventure.",
      icon: "leaf",
      potential: "€400M+",
    },
    {
      title: "Technologies & Services",
      description: "Digitalisation, fintech, BPO, e-commerce et solutions innovantes.",
      icon: "contacts",
      potential: "€200M+",
    },
  ];

  const incentives: Incentive[] = [
    {
      title: "Zone Franche d'Exportation",
      description: "Exonération totale d'IS, TVA et droits d'importation sur 10 ans renouvelable.",
      duration: "10 ans",
    },
    {
      title: "Code des Investissements",
      description: "Garanties de transfert des capitaux, stabilité fiscale et protection juridique.",
      duration: "5-10 ans",
    },
    {
      title: "Entreprises Vertes",
      description: "Crédits d'impôt pour les projets éco-responsables et les énergies renouvelables.",
      duration: "8 ans",
    },
    {
      title: "Jeunes Entreprises",
      description: "Taux d'IS réduit à 5% pendant 5 ans pour les sociétés de moins de 5 ans.",
      duration: "5 ans",
    },
  ];

  const zones: Zone[] = [
    {
      name: "Zone Franche d'Antananarivo",
      location: "Antananarivo - Région Analytique",
      benefits: [
        "Exonération totale d'IS (10 ans)",
        "TVA à 0% sur équipements importés",
        "Droit d'importation 0%",
        "Procédures simplifiées",
      ],
      icon: "customs",
    },
    {
      name: "Zone Industrielle de Toamasina",
      location: "Toamasina - Port autonome",
      benefits: [
        "Proximité portuaire stratégique",
        "Infrastructures logistiques modernes",
        "Accès aux marchés internationaux",
        "Personnel qualifié disponible",
      ],
      icon: "chart",
    },
    {
      name: "Pôle Technologique d'Antsirabe",
      location: "Antsirabe - Région Vakinankaratra",
      benefits: [
        "Pépinière d'entreprises numériques",
        "Connexions haut débit",
        "Formation aux métiers du digital",
        "Mise en relation avec investisseurs",
      ],
      icon: "contacts",
    },
    {
      name: "Zone Touristique de Nosy Be",
      location: "Nosy Be - Île paradisiaque",
      benefits: [
        "Incitations pour hôtels éco-responsables",
        "Promotion du tourisme durable",
        "Accès facilité au foncier",
        "Soutien à la formation hôtelière",
      ],
      icon: "leaf",
    },
  ];

  const steps = [
    { number: "01", title: "Étude de marché", description: "Analyse des opportunités et du cadre réglementaire" },
    { number: "02", title: "Montage juridique", description: "Choix de la structure optimale et immatriculation" },
    { number: "03", title: "Recherche de partenaires", description: "Mise en relation avec acteurs locaux" },
    { number: "04", title: "Lancement", description: "Accompagnement au démarrage et suivi" },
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
        >MAD</div>

        <motion.div
          style={{ y: heroY, opacity: heroO, minHeight: "75svh", paddingTop: "8rem", paddingBottom: "4rem" }}
          className="relative max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col justify-center"
        >
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-6 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Opportunités › Investir à Madagascar
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight text-gray-900">
              Investissez à <br />
              <span className="text-[#C1121F]">Madagascar</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
              La Grande Île offre un potentiel de croissance exceptionnel avec ses 
              ressources naturelles, sa main-d'œuvre qualifiée et ses incitations fiscales 
              attractives. Découvrez les opportunités d'investissement.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <button className="px-6 py-3 bg-[#C1121F] text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors rounded-none">
                Découvrir les opportunités
              </button>
              <button className="px-6 py-3 border border-gray-300 text-gray-700 text-xs font-bold uppercase tracking-widest hover:border-[#C1121F] hover:text-[#C1121F] transition-all rounded-none">
                Contacter l'équipe pays
              </button>
            </div>
          </Reveal>
        </motion.div>
      </section>

      {/* ── WHY MADAGASCAR SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto border-t border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <Reveal delay={0}>
            <div>
              <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
                Pourquoi Madagascar
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Un potentiel <span className="text-[#C1121F]">exceptionnel</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Madagascar est la 4ème plus grande île du monde avec une biodiversité unique, 
                des ressources naturelles abondantes et une position stratégique sur les routes 
                maritimes internationales.
              </p>
              <ul className="space-y-3">
                {[
                  "Croissance économique soutenue (5-6% par an)",
                  "Jeune population dynamique et qualifiée",
                  "Ressources minières et agricoles considérables",
                  "Accès préférentiel aux marchés européens (AGOA, Everything But Arms)",
                  "Stabilité politique et réformes économiques",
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
            <div className="bg-[#1B4332] p-8 text-center">
              <div className="text-5xl font-bold text-white mb-2">+6%</div>
              <p className="text-sm text-gray-500 mb-6">Croissance du PIB (projection 2024)</p>
              <div className="text-5xl font-bold text-white mb-2">30M</div>
              <p className="text-sm text-gray-500">d'habitants - marché en pleine expansion</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── OPPORTUNITIES SECTION ── */}
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto bg-gray-50 border-y border-gray-100">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Opportunités
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Secteurs à fort <span className="text-[#C1121F]">potentiel</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Madagascar offre des opportunités d'investissement dans de nombreux secteurs clés
              avec des incitations spécifiques et un accompagnement personnalisé.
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
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Avantages fiscaux
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Incitations et <span className="text-[#C1121F]">exonérations</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Madagascar propose un cadre fiscal attractif avec des avantages compétitifs
              pour les investisseurs nationaux et internationaux.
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
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto bg-gray-50 border-y border-gray-100">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Zones stratégiques
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Zones franches et <span className="text-[#C1121F]">industrielles</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Des zones dédiées avec des avantages spécifiques pour accueillir votre projet
              et faciliter votre implantation.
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
      <section className="px-6 md:px-10 py-16 max-w-[1200px] mx-auto">
        <Reveal delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 mb-4 text-xs tracking-wider uppercase text-gray-600 rounded-none">
              Accompagnement
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comment <span className="text-[#C1121F]">investir ?</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Notre équipe vous accompagne à chaque étape de votre projet d'investissement
              à Madagascar, de l'étude de marché au lancement opérationnel.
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
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Contactez notre équipe Madagascar</h2>
              <p className="text-gray-400 text-sm max-w-md">
                Bénéficiez d'un accompagnement personnalisé pour votre projet d'investissement
                et découvrez toutes les opportunités qu'offre la Grande Île.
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
              <h3 className="text-xl font-bold text-gray-900 mb-2">Appels d'Offre à Madagascar</h3>
              <p className="text-gray-500 text-sm">
                Consultez les appels d'offre actifs à Madagascar et soumettez votre candidature.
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
              <h3 className="text-xl font-bold text-gray-900 mb-2">Guide Juridique Madagascar</h3>
              <p className="text-gray-500 text-sm">
                Accédez aux textes et procédures juridiques et fiscales spécifiques à Madagascar.
              </p>
            </Link>
          </Reveal>
        </div>
      </section>

    </div>
  );
}