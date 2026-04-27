"use client";
import { motion } from "framer-motion";

export default function MembershipHero() {
  return (
    <section className="relative bg-white py-24 lg:py-32 px-6 text-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B4332] to-transparent"></div>
      </div>
      
      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1B4332] leading-tight mb-6">
            Rejoignez un réseau d&apos;affaires stratégique
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-10 font-medium"
        >
          Accédez à des opportunités exclusives entre Madagascar et le Maroc,
          développez votre réseau et accélérez votre croissance au sein d&apos;une
          communauté d&apos;entreprises influentes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a href="/membership/apply">
            <button className="bg-[#C1121F] text-white px-8 py-4 font-semibold hover:bg-[#C1121F]/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Devenir membre
            </button>
          </a>
          <a href="#membership-benefits">
            <button className="border-2 border-[#1B4332] text-[#1B4332] px-8 py-4 font-semibold hover:bg-[#1B4332] hover:text-white transition-all duration-300">
              En savoir plus
            </button>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-[#1B4332]">500+</div>
            <div className="text-sm text-gray-600 mt-1">Entreprises membres</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#1B4332]">15+</div>
            <div className="text-sm text-gray-600 mt-1">Années d&apos;expérience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#1B4332]">50+</div>
            <div className="text-sm text-gray-600 mt-1">Projets réalisés</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#1B4332]">100M€</div>
            <div className="text-sm text-gray-600 mt-1">Volume d&apos;affaires</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
