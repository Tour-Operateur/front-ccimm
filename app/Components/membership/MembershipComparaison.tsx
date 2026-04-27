"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Standard",
    price: "Contactez-nous",
    description: "Idéal pour les PME souhaitant explorer les opportunités bilatérales",
    color: "#1B4332",
    popular: false,
    features: [
      { name: "Accès aux événements exclusifs", included: true },
      { name: "Networking avec décideurs", included: true },
      { name: "Visibilité sur la plateforme", included: true },
      { name: "Newsletter mensuelle", included: true },
      { name: "Accès missions économiques", included: false },
      { name: "Support personnalisé", included: false },
      { name: "Conseil juridique", included: false },
      { name: "Mise en relation B2B prioritaire", included: false },
    ]
  },
  {
    name: "Premium",
    price: "Contactez-nous",
    description: "Parfait pour les entreprises cherchant un accompagnement stratégique complet",
    color: "#C1121F",
    popular: true,
    features: [
      { name: "Accès aux événements exclusifs", included: true },
      { name: "Networking avec décideurs", included: true },
      { name: "Visibilité sur la plateforme", included: true },
      { name: "Newsletter mensuelle", included: true },
      { name: "Accès missions économiques", included: true },
      { name: "Support personnalisé", included: true },
      { name: "Conseil juridique", included: true },
      { name: "Mise en relation B2B prioritaire", included: true },
    ]
  }
];

export default function MembershipComparison() {
  return (
    <section className="py-20 lg:py-24 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B4332] mb-6">
            Comparaison des offres
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Choisissez la formule adaptée à vos ambitions de développement 
            entre Madagascar et le Maroc.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, planIndex) => (
            <motion.div
              key={planIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: planIndex * 0.2 }}
              className={`relative ${plan.popular ? 'md:-translate-y-2' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#C1121F] text-white text-xs px-2 py-1 font-semibold">
                    Recommandé
                  </span>
                </div>
              )}
              
              <div className={`h-full p-8 shadow-lg border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative ${
                plan.popular 
                  ? 'bg-gradient-to-br from-[#C1121F]/5 to-white border-[#C1121F] scale-105' 
                  : 'bg-white border-gray-200'
              }`}>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: plan.color }}>
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="text-3xl font-bold text-[#1B4332]">
                    {plan.price}
                  </div>
                </div>

                <div className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <div className={`w-5 h-5 flex items-center justify-center mr-3 shrink-0 ${
                        feature.included ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        {feature.included ? (
                          <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm ${feature.included ? 'text-gray-700' : 'text-gray-400'}`}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>

                <button className={`w-full mt-8 py-3 px-6 font-semibold transition-all duration-300 ${
                  plan.popular 
                    ? 'bg-[#C1121F] text-white hover:bg-[#C1121F]/90 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5' 
                    : 'border-2 border-[#1B4332] text-[#1B4332] hover:bg-[#1B4332] hover:text-white'
                }`}>
                  Choisir {plan.name}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            Vous avez des questions spécifiques ? 
            Notre équipe est là pour vous conseiller.
          </p>
          <a href="/membership/contact">
            <button className="text-[#1B4332] font-semibold hover:text-[#1B4332]/80 transition-colors duration-200">
              Contacter nos conseillers →
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}