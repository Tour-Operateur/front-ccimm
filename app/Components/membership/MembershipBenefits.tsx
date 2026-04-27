"use client";

import { motion } from "framer-motion";

const DiplomaticIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="6" width="28" height="32" rx="1" stroke="#C1121F" strokeWidth="1"/>
    <rect x="12" y="10" width="20" height="6" rx="0.5" fill="#C1121F" fillOpacity="0.12" stroke="#C1121F" strokeWidth="0.75"/>
    <line x1="12" y1="21" x2="32" y2="21" stroke="#C1121F" strokeWidth="0.75" strokeOpacity="0.5"/>
    <line x1="12" y1="25" x2="28" y2="25" stroke="#C1121F" strokeWidth="0.75" strokeOpacity="0.5"/>
    <line x1="12" y1="29" x2="26" y2="29" stroke="#C1121F" strokeWidth="0.75" strokeOpacity="0.5"/>
    <circle cx="29" cy="31" r="5" fill="white" stroke="#C1121F" strokeWidth="1"/>
    <path d="M29 28.5v1.8l1.2 1.2" stroke="#C1121F" strokeWidth="0.75" strokeLinecap="round"/>
  </svg>
);

const MissionIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="22" width="32" height="14" rx="1" stroke="#C1121F" strokeWidth="1"/>
    <path d="M22 6 L38 22 L6 22 Z" stroke="#C1121F" strokeWidth="1" fill="#C1121F" fillOpacity="0.08"/>
    <rect x="18" y="28" width="8" height="8" rx="0.5" stroke="#C1121F" strokeWidth="0.75"/>
    <circle cx="22" cy="14" r="2" fill="#C1121F" fillOpacity="0.5"/>
  </svg>
);

const FinancingIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="22" cy="22" r="14" stroke="#C1121F" strokeWidth="1"/>
    <circle cx="22" cy="22" r="10" stroke="#C1121F" strokeWidth="0.5" strokeDasharray="2 2"/>
    <path d="M22 12v4M22 28v4M12 22h4M28 22h4" stroke="#C1121F" strokeWidth="1" strokeLinecap="round"/>
    <circle cx="22" cy="22" r="3.5" fill="#C1121F" fillOpacity="0.2" stroke="#C1121F" strokeWidth="0.75"/>
  </svg>
);

const StrategicIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 8 L34 13 L34 22 C34 29 28 35 22 37 C16 35 10 29 10 22 L10 13 Z" stroke="#1B4332" strokeWidth="1" fill="#1B4332" fillOpacity="0.07"/>
    <line x1="16" y1="22" x2="22" y2="28" stroke="#1B4332" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="22" y1="28" x2="30" y2="18" stroke="#1B4332" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const NetworkIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="15" cy="18" r="5" stroke="#C1121F" strokeWidth="1"/>
    <circle cx="29" cy="18" r="5" stroke="#C1121F" strokeWidth="1"/>
    <path d="M8 36 C8 29 12 26 15 26 C18 26 20 27.5 22 27.5 C24 27.5 26 26 29 26 C32 26 36 29 36 36" stroke="#C1121F" strokeWidth="1" strokeLinecap="round"/>
    <line x1="22" y1="14" x2="22" y2="40" stroke="#C1121F" strokeWidth="0.5" strokeDasharray="2 2"/>
  </svg>
);

const IntelligenceIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="10" width="28" height="24" rx="1" stroke="#1B4332" strokeWidth="1"/>
    <circle cx="22" cy="18" r="4" stroke="#1B4332" strokeWidth="1"/>
    <line x1="13" y1="27" x2="31" y2="27" stroke="#1B4332" strokeWidth="0.75" strokeOpacity="0.5"/>
    <line x1="13" y1="30" x2="27" y2="30" stroke="#1B4332" strokeWidth="0.75" strokeOpacity="0.5"/>
    <path d="M8 14 L22 8 L36 14" stroke="#1B4332" strokeWidth="1" fill="#1B4332" fillOpacity="0.08"/>
  </svg>
);

const DigitalIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="7" y="12" width="30" height="20" rx="1" stroke="#1B4332" strokeWidth="1"/>
    <rect x="12" y="17" width="8" height="10" rx="0.5" stroke="#1B4332" strokeWidth="0.75"/>
    <line x1="24" y1="19" x2="32" y2="19" stroke="#1B4332" strokeWidth="0.75" strokeOpacity="0.6"/>
    <line x1="24" y1="22" x2="32" y2="22" stroke="#1B4332" strokeWidth="0.75" strokeOpacity="0.6"/>
    <line x1="24" y1="25" x2="30" y2="25" stroke="#1B4332" strokeWidth="0.75" strokeOpacity="0.6"/>
    <line x1="7" y1="36" x2="37" y2="36" stroke="#1B4332" strokeWidth="0.75" strokeOpacity="0.3"/>
    <rect x="18" y="32" width="8" height="4" rx="0" stroke="#1B4332" strokeWidth="0.75"/>
  </svg>
);

const TrainingIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 32 L10 20 L22 12 L34 20 L34 32 Z" stroke="#C1121F" strokeWidth="1" fill="#C1121F" fillOpacity="0.07"/>
    <line x1="10" y1="32" x2="34" y2="32" stroke="#C1121F" strokeWidth="1"/>
    <rect x="17" y="24" width="10" height="8" rx="0.5" stroke="#C1121F" strokeWidth="0.75"/>
    <path d="M14 20 L22 15 L30 20" stroke="#C1121F" strokeWidth="0.75" strokeOpacity="0.5"/>
    <line x1="22" y1="6" x2="22" y2="12" stroke="#C1121F" strokeWidth="1" strokeLinecap="round"/>
    <circle cx="22" cy="5" r="1.5" fill="#C1121F"/>
  </svg>
);

const LegalIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="22" cy="20" r="11" stroke="#1B4332" strokeWidth="1"/>
    <path d="M18 20 C18 17.8 19.8 16 22 16 C24.2 16 26 17.8 26 20 C26 22 24.5 23.6 22.5 23.9 L22.5 26" stroke="#1B4332" strokeWidth="1" strokeLinecap="round"/>
    <circle cx="22.5" cy="28.5" r="1" fill="#1B4332"/>
    <line x1="14" y1="35" x2="30" y2="35" stroke="#1B4332" strokeWidth="1" strokeLinecap="round"/>
    <line x1="17" y1="38" x2="27" y2="38" stroke="#1B4332" strokeWidth="0.75" strokeOpacity="0.5" strokeLinecap="round"/>
  </svg>
);

const benefits = [
  {
    title: "Accès diplomatique",
    description:
      "Mise en relation privilégiée avec les ambassades, ministères et autorités gouvernementales des deux pays pour vos projets stratégiques.",
    icon: <DiplomaticIcon />,
    premium: true,
    impact: "Accès direct aux décideurs politiques",
  },
  {
    title: "Missions économiques",
    description:
      "Participation exclusive aux délégations officielles, sommets bilatéraux et missions commerciales organisées avec les deux gouvernements.",
    icon: <MissionIcon />,
    premium: true,
    impact: "50+ missions par an",
  },
  {
    title: "Financement privilégié",
    description:
      "Accès aux fonds d'investissement bilatéraux, banques de développement et instruments financiers dédiés au corridor Maroc-Madagascar.",
    icon: <FinancingIcon />,
    premium: true,
    impact: "100M€ de fonds disponibles",
  },
  {
    title: "Conseil stratégique",
    description:
      "Accompagnement personnalisé par des experts du commerce international, juristes spécialisés et conseillers diplomatiques.",
    icon: <StrategicIcon />,
    premium: false,
    impact: "15+ experts dédiés",
  },
  {
    title: "Réseau premium",
    description:
      "Intégration dans un réseau exclusif de CEOs, ministres et leaders économiques influents des deux pays et au-delà.",
    icon: <NetworkIcon />,
    premium: true,
    impact: "500+ membres de haut niveau",
  },
  {
    title: "Intelligence économique",
    description:
      "Accès aux rapports confidentiels, analyses géopolitiques et informations stratégiques sur les opportunités d'investissement.",
    icon: <IntelligenceIcon />,
    premium: false,
    impact: "Analyses en temps réel",
  },
  {
    title: "Plateforme digitale",
    description:
      "Accès à notre plateforme exclusive de matchmaking B2B, base de données d'opportunités et espace de collaboration sécurisé.",
    icon: <DigitalIcon />,
    premium: false,
    impact: "1000+ opportunités actives",
  },
  {
    title: "Formation executive",
    description:
      "Programmes de formation personnalisés sur le commerce bilatéral, protocole diplomatique et management interculturel.",
    icon: <TrainingIcon />,
    premium: true,
    impact: "20+ programmes par an",
  },
  {
    title: "Support juridique",
    description:
      "Assistance juridique complète pour la navigation des cadres réglementaires, contrats internationaux et résolution de litiges.",
    icon: <LegalIcon />,
    premium: false,
    impact: "24/7 support juridique",
  },
];

export default function MembershipBenefits() {
  return (
    <section
      id="membership-benefits"
      className="py-20 lg:py-24 px-6 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B4332] mb-6">
            Pourquoi adhérer ?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Bénéficiez d&apos;un accompagnement complet et d&apos;un accès
            privilégié aux opportunités d&apos;affaires entre Madagascar et le
            Maroc.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div
                className={`h-full p-8 shadow-sm border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative overflow-hidden ${
                  benefit.premium
                    ? "bg-gradient-to-br from-[#C1121F]/5 to-white border-[#C1121F]/20 hover:border-[#C1121F]/40"
                    : "bg-white border-gray-100 hover:border-[#1B4332]/20"
                }`}
              >
                {benefit.premium && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-[#C1121F] text-white text-xs px-2 py-1 font-semibold">
                      PREMIUM
                    </span>
                  </div>
                )}

                <div className="mb-6">{benefit.icon}</div>

                <h3
                  className={`text-xl font-bold mb-4 ${
                    benefit.premium ? "text-[#C1121F]" : "text-[#1B4332]"
                  }`}
                >
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {benefit.description}
                </p>
                <div className="text-sm font-semibold text-[#1B4332] bg-[#1B4332]/10 px-3 py-2 text-center">
                  {benefit.impact}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}