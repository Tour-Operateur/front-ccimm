"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

// ─── Cubic-bezier helpers (typed arrays for Framer/Motion) ───────────────────
// Motion accepte [number,number,number,number] mais PAS le mot-clé "ease" dans exit/enter
// → on déclare les courbes en const pour éviter l'erreur de type
const EASE_SLIDE  = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_CONTENT = [0.22, 1, 0.36, 1] as const;
const EASE_STRIPE  = [0.22, 1, 0.36, 1] as const;

// ─── Palette drapeaux 🇲🇦 🇲🇬 ────────────────────────────────────────────────
const ROUGE = "#C1121F";
const VERT  = "#1B4332";

// ─── Data ────────────────────────────────────────────────────────────────────
const slides = [
  {
    id: 1,
    image: "https://images.pexels.com/photos/6285113/pexels-photo-6285113.jpeg",
    tag: "Devenir Membre",
    title: "Rejoignez le Pont\nÉconomique Maroc–Madagascar",
    subtitle: "En devenant membre, vous accédez à un vaste réseau d'affaires, un accompagnement à la croissance, des opportunités de mise en relation et l'expertise des deux marchés.",
    cta: "Devenir Membre",
    ctaSecondary: "En savoir plus",
    accent: ROUGE,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&q=80&fit=crop",
    tag: "Coopération Bilatérale",
    title: "Une Convention Historique\nSignée à Antananarivo",
    subtitle: "La CCIS-RSK et la Chambre de Commerce d'Antananarivo ont scellé une convention-cadre lors du Forum Économique Maroc–Madagascar, ouvrant une nouvelle ère d'échanges structurés.",
    cta: "Découvrir le Partenariat",
    ctaSecondary: "Actualités",
    accent: VERT,
  },
  {
    id: 3,
    image: "https://images.pexels.com/photos/31244440/pexels-photo-31244440.jpeg",
    tag: "Secteurs Stratégiques",
    title: "Agro-industrie, Numérique\net Énergies Renouvelables",
    subtitle: "Les secteurs prioritaires – numérique, santé, agro-industrie, tourisme et services financiers – reflètent les complémentarités naturelles entre les deux économies.",
    cta: "Explorer les Secteurs",
    ctaSecondary: "Opportunités B2B",
    accent: ROUGE,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=80&fit=crop",
    tag: "Forum des Affaires",
    title: "25 Millions de Dollars\nde Potentiel d'Échanges",
    subtitle: "Le potentiel commercial Maroc–Madagascar est estimé à 25 millions de dollars. La Chambre de Commerce Maroc–Madagascar (CCMM) est désormais créée pour concrétiser cette ambition.",
    cta: "Participer au Forum",
    ctaSecondary: "Voir le Programme",
    accent: VERT,
  },
  {
    id: 5,
    image: "https://images.pexels.com/photos/35056848/pexels-photo-35056848.jpeg",
    tag: "Mise en Réseau",
    title: "Connectez Votre Entreprise\naux Marchés d'Afrique",
    subtitle: "Profitez des rencontres B2B, des conférences sectorielles et des missions économiques pour tisser des partenariats durables entre entreprises malgaches et marocaines.",
    cta: "Rejoindre le Réseau",
    ctaSecondary: "Agenda",
    accent: ROUGE,
  },
];

const SLIDE_DURATION = 5000;

// ─── Variants ─────────────────────────────────────────────────────────────────
// ⚠️  La clé "ease" dans un variant exit/enter doit être un tableau de nombres,
//     pas un string comme "easeOut". On utilise nos constantes typées.
const slideVariants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_SLIDE },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.75, ease: EASE_SLIDE },
  },
};

const contentVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.12, duration: 0.65, ease: EASE_CONTENT },
  }),
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function HeroSection() {
  const [current, setCurrent]       = useState(0);
  const [isAutoPlaying, setAuto]    = useState(true);

  const goTo = useCallback((index: number) => {
    setCurrent(index);
  }, []);

  const prev = useCallback(() => {
    setAuto(false);
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => {
    setAuto(false);
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const slide = slides[current];

  return (
    <>
      {/* Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Outfit:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />

      <section className="relative w-full overflow-hidden bg-[#071209]"
        style={{ height: "100vh", minHeight: 520, maxHeight: 780 }}>

        {/* ── Slides ── */}
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={slide.id}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            {/* Ken Burns */}
            <motion.div
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6, ease: "linear" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />

            {/* Dark gradient overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(105deg, rgba(4,10,6,0.92) 0%, rgba(4,10,6,0.58) 55%, rgba(4,10,6,0.18) 100%)",
              }}
            />

            {/* Tri-color stripe blanc | rouge | vert */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 flex"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.9, ease: EASE_STRIPE }}
            >
              <div className="flex-1 bg-white" />
              <div className="flex-1" style={{ background: ROUGE }} />
              <div className="flex-1" style={{ background: VERT }} />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* ── Main content ── */}
        <div className="absolute inset-0 z-[5] flex items-center px-12 pt-20 max-w-[800px]">
          <AnimatePresence mode="wait">
            <motion.div key={`content-${slide.id}`} className="w-full">

              {/* Tag */}
              <motion.div
                custom={0} variants={contentVariants} initial="hidden" animate="visible"
                className="inline-flex items-center gap-2.5 mb-5"
              >
                <span
                  className="inline-block h-0.5 w-8 rounded-sm"
                  style={{ background: slide.accent }}
                />
                <span
                  className="text-[11px] font-bold tracking-[0.18em] uppercase"
                  style={{ fontFamily: "'Outfit', sans-serif", color: slide.accent }}
                >
                  {slide.tag}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                custom={1} variants={contentVariants} initial="hidden" animate="visible"
                className="text-white font-bold leading-[1.12] mb-5 whitespace-pre-line"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "clamp(36px, 5vw, 62px)",
                  letterSpacing: "-0.01em",
                }}
              >
                {slide.title}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                custom={2} variants={contentVariants} initial="hidden" animate="visible"
                className="text-white/75 font-light leading-[1.75] mb-9 max-w-[540px]"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "clamp(13px, 1.5vw, 15.5px)",
                }}
              >
                {slide.subtitle}
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                custom={3} variants={contentVariants} initial="hidden" animate="visible"
                className="flex flex-wrap gap-3.5"
              >
                {/* Primary */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-white text-[#071209] no-underline
                             text-[13px] font-semibold tracking-[0.08em] uppercase border-0
                             transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C1121F] hover:text-white"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {slide.cta}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                    <path d="M1 7h12M8 3l5 4-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>

                {/* Secondary */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent text-white no-underline
                             text-[13px] font-medium tracking-[0.08em] uppercase border border-white/40
                             transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1B4332] hover:bg-[#1B4332]"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {slide.ctaSecondary}
                </a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Auto-play progress bar ── */}
        {isAutoPlaying && (
          <div className="absolute bottom-1 left-0 right-0 h-0.5 z-20 overflow-hidden bg-white/[0.08]">
            <motion.div
              key={`progress-${slide.id}`}
              className="h-full"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
              style={{ background: slide.accent }}
            />
          </div>
        )}

        {/* ── Bottom controls ── */}
        <div className="absolute bottom-9 left-0 right-0 z-10 flex items-center justify-between px-12">

          {/* Slide counter */}
          <p
            className="opacity-0 text-[11px] tracking-[0.12em] text-white/40"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            <span className="font-bold" style={{ color: slide.accent }}>
              {String(current + 1).padStart(2, "0")}
            </span>
            {" / "}
            {String(slides.length).padStart(2, "0")}
          </p>

          {/* Dots + arrows */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={prev}
              aria-label="Précédent"
              className="flex items-center justify-center w-11 h-11 text-white text-[18px]
                         bg-white/[0.07] border border-white/[0.18] cursor-pointer
                         transition-all duration-200 hover:bg-[#C1121F]/20 hover:border-[#C1121F]"
            >
              ‹
            </button>

            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => { setAuto(false); goTo(i); }}
                aria-label={`Slide ${i + 1}`}
                className="bg-transparent border-0 cursor-pointer p-1.5 flex items-center justify-center"
              >
                <motion.div
                  animate={{
                    width: i === current ? 28 : 8,
                    backgroundColor: i === current ? s.accent : "rgba(255,255,255,0.28)",
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="h-[3px] rounded-sm"
                />
              </button>
            ))}

            <button
              onClick={next}
              aria-label="Suivant"
              className="flex items-center justify-center w-11 h-11 text-white text-[18px]
                         bg-white/[0.07] border border-white/[0.18] cursor-pointer
                         transition-all duration-200 hover:bg-[#C1121F]/20 hover:border-[#C1121F]"
            >
              ›
            </button>
          </div>

          {/* Social links */}
          <div className="flex gap-4">
            {["LinkedIn", "X", "Web"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[10px] font-medium tracking-[0.12em] uppercase text-white/35 no-underline
                           transition-colors duration-200 hover:text-[#C1121F]"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {s}
              </a>
            ))}
          </div>
        </div>

      </section>
    </>
  );
}
