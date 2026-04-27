"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Cormorant_Garamond, Manrope } from "next/font/google";

const editorialSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const editorialSans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bureauMembers = [
  {
    role: "President",
    name: "M. John Doe",
    text: "Nous faisons de la relation Maroc Madagascar un espace concret d'opportunites, de confiance et d'actions partagees.",
  },
  {
    role: "Bureau executif",
    name: "Equipe CCIMM",
    text: "Le bureau accompagne les entreprises sur la mise en relation, l'information sectorielle et la construction de partenariats durables.",
  },
];

export default function PresidentWords() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1800px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex items-center gap-4"
        >
          <p
            className={`${editorialSans.className} text-[11px] font-bold uppercase tracking-[0.32em] text-[#b7333d]`}
          >
            Mots du president
          </p>
          <span className="h-px flex-1 bg-[#ddd6cb]" />
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[minmax(320px,0.62fr)_minmax(0,1fr)] lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden bg-[#f7f4ef]"
          >
            <div className="relative aspect-[0.9/1] min-h-[420px]">
              <Image
                src="https://images.pexels.com/photos/29285014/pexels-photo-29285014.jpeg"
                alt="Portrait institutionnel du president"
                fill
                sizes="(max-width: 1024px) 100vw, 34vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B4332] via-[#1B4332] to-transparent px-6 pb-6 pt-16">
              <p
                className={`${editorialSans.className} text-[11px] font-bold uppercase tracking-[0.28em] text-white/70`}
              >
                Chambre de commerce Maroc Madagascar
              </p>
            </div>
          </motion.div>

          <div className="flex flex-col justify-between gap-8 border border-[#e5ddd2] bg-[#fcfaf7] p-6 sm:p-8 lg:p-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <p
                className={`${editorialSans.className} mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#b7333d]`}
              >
                Message institutionnel
              </p>
              <h2
                className={`${editorialSerif.className} max-w-[13ch] text-[clamp(2.4rem,4.3vw,4.7rem)] leading-[0.95] tracking-[-0.04em] text-[#0f1b3d]`}
              >
                Une vision commune pour rapprocher les entreprises
              </h2>
              <p
                className={`${editorialSans.className} mt-6 max-w-[48rem] text-[16px] leading-[1.75] text-[#2b3650] sm:text-[17px]`}
              >
                Le CCI Maroc Madagascar agit comme un trait d'union entre les
                ecosystemes economiques des deux pays. Notre ambition est simple
                : faciliter les rencontres, accelerer les investissements utiles
                et creer un cadre de cooperation lisible pour les entreprises,
                les institutions et les porteurs de projets.
              </p>
            </motion.div>

            <div className="grid gap-4 md:grid-cols-2">
              {bureauMembers.map((member, index) => (
                <motion.article
                  key={member.role}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3 }}
                  className="border border-[#e5ddd2] bg-white p-5"
                >
                  <p
                    className={`${editorialSans.className} text-[11px] font-bold uppercase tracking-[0.22em] text-[#b7333d]`}
                  >
                    {member.role}
                  </p>
                  <h3
                    className={`${editorialSerif.className} mt-3 text-[2rem] leading-[0.95] tracking-[-0.03em] text-[#0f1b3d]`}
                  >
                    {member.name}
                  </h3>
                  <p
                    className={`${editorialSans.className} mt-4 text-[15px] leading-[1.7] text-[#2b3650]`}
                  >
                    {member.text}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
