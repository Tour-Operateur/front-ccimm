"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Cormorant_Garamond, Manrope } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sideLeft = [
  {
    id: 1,
    tag: "Cooperation",
    title:
      "Le bureau reunit les operateurs pour structurer une feuille de route bilaterale",
    author: "Par la redaction CCIMM",
    image:
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
  },
  {
    id: 2,
    tag: "PME",
    title:
      "Des entrepreneurs marocains et malgaches accelerent leurs projets communs",
    author: "Par le pole membres",
    image:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
  },
];

const featured = {
  tag: "Economie",
  title:
    "Maroc et Madagascar renforcent une dynamique economique orientee vers l'investissement utile",
  excerpt:
    "La Chambre met en avant des passerelles concretes pour les entreprises, avec un travail de mise en relation, de veille et d'accompagnement sur les secteurs strategiques.",
  image:
    "https://images.pexels.com/photos/8919575/pexels-photo-8919575.jpeg",
};

const sideRight = [
  {
    id: 1,
    tag: "Industrie",
    title:
      "Les filieres productives recherchent de nouvelles complementarites regionales",
    author: "Par l'observatoire CCIMM",
    image:
      "https://images.pexels.com/photos/1871133/pexels-photo-1871133.jpeg",
  },
  {
    id: 2,
    tag: "Rayonnement",
    title:
      "Les temps forts du reseau valorisent les initiatives porteuses des membres",
    author: "Par la cellule communication",
    image:
      "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg",
  },
];

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className={`${sans.className} inline-flex w-fit border border-[#bf3040] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#bf3040]`}
    >
      {children}
    </span>
  );
}

function SideCard({
  article,
  priority = false,
}: {
  article: {
    id: number;
    tag: string;
    title: string;
    author: string;
    image: string;
  };
  priority?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <a href="#" className="block">
        <div className="relative aspect-[1.48/1] overflow-hidden bg-[#d8dde6]">
          <motion.div
            whileHover={{ scale: 1.025 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority={priority}
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 24vw"
              className="object-cover"
            />
          </motion.div>
        </div>

        <div className="pt-5">
          <Tag>{article.tag}</Tag>
          <h3
            className={`${serif.className} mt-4 text-[clamp(1.7rem,2.1vw,2.65rem)] leading-[0.97] tracking-[-0.035em] text-[#101c3d] transition-colors duration-300 group-hover:text-[#1B4332]`}
          >
            {article.title}
          </h3>
          <p
            className={`${sans.className} mt-5 text-[14px] leading-[1.5] text-[#404b24]`}
          >
            {article.author}
          </p>
        </div>
      </a>
    </motion.article>
  );
}

export default function Actualites() {
  return (
    <section
      id="actualites"
      className="bg-[#f8f5f0] px-5 py-14 sm:px-8 xl:px-12 xl:py-16"
    >
      <div className="mx-auto max-w-[1800px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex items-center gap-4"
        >
          <p
            className={`${sans.className} text-[11px] font-bold uppercase tracking-[0.3em] text-[#bf3040]`}
          >
            Actualites recentes
          </p>
          <span className="h-px flex-1 bg-[#ddd6cb]" />
        </motion.div>

        <div className="grid gap-y-10 xl:grid-cols-[0.72fr_1.6fr_0.72fr] xl:gap-x-6">
          <div className="order-2 space-y-8 border-[#ddd6cb] xl:order-1 xl:border-r xl:pr-6">
            {sideLeft.map((article, index) => (
              <div
                key={article.id}
                className={index > 0 ? "border-t border-[#ddd6cb] pt-6" : ""}
              >
                <SideCard article={article} priority={index === 0} />
              </div>
            ))}
          </div>

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 xl:order-2 xl:px-3"
          >
            <a href="#" className="group block">
              <div className="relative aspect-[1.52/1] overflow-hidden bg-[#d8dde6]">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full"
                >
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(max-width: 1279px) 100vw, 52vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>

              <div className="pt-5">
                <Tag>{featured.tag}</Tag>
                <h2
                  className={`${serif.className} mt-4 text-[clamp(2.15rem,4vw,4.35rem)] leading-[0.97] tracking-[-0.045em] text-[#101c3d] transition-colors duration-300 group-hover:text-[#1B4332]`}
                >
                  {featured.title}
                </h2>
                <p
                  className={`${sans.className} mt-4 max-w-[46rem] text-[clamp(0.96rem,1.1vw,1.08rem)] leading-[1.58] text-[#24314b]`}
                >
                  {featured.excerpt}
                </p>
              </div>
            </a>
          </motion.article>

          <div className="order-3 space-y-8 border-[#ddd6cb] xl:border-l xl:pl-6">
            {sideRight.map((article, index) => (
              <div
                key={article.id}
                className={index > 0 ? "border-t border-[#ddd6cb] pt-6" : ""}
              >
                <SideCard article={article} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
