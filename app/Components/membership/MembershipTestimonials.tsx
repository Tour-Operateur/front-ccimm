"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Jean-Claude Ravelomanana",
    position: "Directeur Général",
    company: "Madagascar Industries Group",
    country: "Madagascar",
    image: "/testimonials/jean-claude.jpg",
    quote: "Grâce à la CCIMM, nous avons établi des partenariats stratégiques avec des entreprises marocaines leaders. Le réseau et le support fournis ont été essentiels pour notre expansion internationale.",
    rating: 5,
    membershipType: "Premium"
  },
  {
    name: "Fatima Zahra Alami",
    position: "Présidente",
    company: "Atlas Trading Solutions",
    country: "Maroc",
    image: "/testimonials/fatima.jpg",
    quote: "La CCIMM nous a ouvert les portes du marché malgache avec un accompagnement personnalisé. Les missions commerciales et les rencontres B2B organisées sont d'une qualité exceptionnelle.",
    rating: 5,
    membershipType: "Premium"
  },
  {
    name: "Andry Rakotonirina",
    position: "CEO",
    company: "Tech Innovation Madagascar",
    country: "Madagascar",
    image: "/testimonials/andry.jpg",
    quote: "Les événements exclusifs et le networking avec les décideurs nous ont permis de développer notre activité de manière significative. Un investissement très rentable.",
    rating: 5,
    membershipType: "Standard"
  },
  {
    name: "Youssef Benjelloun",
    position: "Directeur Export",
    company: "Maroc AgriFood",
    country: "Maroc",
    image: "/testimonials/youssef.jpg",
    quote: "Le support juridique et administratif fourni par la CCIMM a été crucial pour naviguer les réglementations complexes. Vraiment un partenaire de confiance.",
    rating: 5,
    membershipType: "Premium"
  },
  {
    name: "Marie Razafindrakoto",
    position: "Directrice Marketing",
    company: "Tourisme Connect",
    country: "Madagascar",
    image: "/testimonials/marie.jpg",
    quote: "La visibilité institutionnelle et les opportunités de mise en relation ont transformé notre business model. Je recommande vivement l'adhésion.",
    rating: 5,
    membershipType: "Standard"
  },
  {
    name: "Mohamed El Kabbaj",
    position: "Président Directeur Général",
    company: "Finance Africa Group",
    country: "Maroc",
    image: "/testimonials/mohamed.jpg",
    quote: "L'intelligence économique et les analyses de marché fournies nous ont permis d'anticiper les tendances et de prendre des décisions stratégiques éclairées.",
    rating: 5,
    membershipType: "Premium"
  }
];

export default function MembershipTestimonials() {
  return (
    <section className="py-20 lg:py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B4332] mb-6">
            Témoignages de nos membres
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez les expériences de succès des entreprises qui ont choisi 
            la CCIMM pour développer leurs activités entre Madagascar et le Maroc.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="h-full p-8 bg-gradient-to-b from-gray-50 to-white shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:border-[#1B4332]/20">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-gray-700 leading-relaxed mb-6 italic">
                  &quot;{testimonial.quote}&quot;
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1B4332]/10 to-[#C1121F]/10 flex items-center justify-center">
                    <div className="text-lg font-bold text-[#1B4332]">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[#1B4332]">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.position} • {testimonial.company}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{testimonial.country}</span>
                      <span className="text-xs px-2 py-0.5 bg-[#1B4332]/10 text-[#1B4332]">
                        {testimonial.membershipType}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-[#1B4332] to-[#1B4332]/90 p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Prêt à écrire votre propre succès ?
            </h3>
            <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
              Rejoignez les centaines d&apos;entreprises qui bénéficient déjà 
              des avantages de notre réseau bilatéral.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#C1121F] text-white px-8 py-3 font-semibold hover:bg-[#C1121F]/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Commencer votre parcours
              </button>
              <button className="border-2 border-white text-white px-8 py-3 font-semibold hover:bg-white hover:text-[#1B4332] transition-all duration-300">
                Lire plus de témoignages
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
