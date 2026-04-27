"use client";

import { motion } from "framer-motion";

export default function MembershipCTA() {
  return (
    <section className="relative py-20 lg:py-24 px-6 text-center bg-[#1B4332] text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20"></div>
      </div>
      
      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Rejoignez une communauté d&apos;affaires influente
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-12"
        >
          Intégrez un réseau stratégique reliant Madagascar et le Maroc et accédez
          à des opportunités exclusives de développement commercial et institutionnel.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <a href="/membership">
            <button className="bg-[#C1121F] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#C1121F]/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Devenir membre maintenant
            </button>
          </a>
          <a href="/membership/contact">
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-[#1B4332] transition-all duration-300">
              Contacter un conseiller
            </button>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <p className="text-gray-200 mb-6">
            Rejoignez les leaders du corridor économique Maroc-Madagascar
          </p>
        </motion.div>
      </div>
    </section>
  );
}
