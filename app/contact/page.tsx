"use client";

import { motion } from "motion/react";
import { Building2, Mail, MapPin, Phone } from "lucide-react";

const contactItems = [
  {
    title: "Email institutionnel",
    value: "contact@ccimm.org",
    href: "mailto:contact@ccimm.org",
    icon: Mail,
    accent: "#1B4332",
  },
  {
    title: "Telephone",
    value: "+261 20 xx xxx xx",
    icon: Phone,
    accent: "#C1121F",
  },
  {
    title: "Presence",
    value: "Casablanca, Maroc | Antananarivo, Madagascar",
    icon: MapPin,
    accent: "#1B4332",
  },
];

const offices = [
  {
    city: "Antananarivo",
    country: "Madagascar",
    note: "Point de coordination institutionnelle et accompagnement local.",
    color: "#C1121F",
  },
  {
    city: "Casablanca",
    country: "Maroc",
    note: "Relais partenarial et interface avec les acteurs economiques.",
    color: "#1B4332",
  },
];

export default function ContactPage() {
  return (
    <main className="bg-white">
      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="border border-[#d9e2dc] bg-white"
          >
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="border-b border-[#d9e2dc] p-8 sm:p-10 lg:border-b-0 lg:border-r">
                <div className="mb-5 inline-flex items-center gap-3 border border-[#d9e2dc] px-4 py-2">
                  <span className="h-2 w-2 rounded-full bg-[#1B4332]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1B4332]">
                    Contact
                  </span>
                </div>

                <h1 className="max-w-2xl text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[#1B4332]">
                  Formulaire de contact rapide
                </h1>

                <p className="mt-4 max-w-xl text-[0.98rem] leading-7 text-[#4b5d55]">
                  Laissez vos coordonnees et l&apos;equipe CCIMM vous recontacte.
                </p>

                <motion.form
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8 space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6f8178]">
                        Nom
                      </span>
                      <input
                        type="text"
                        placeholder="Votre nom"
                        className="w-full border border-[#d9e2dc] bg-[#fbfcfb] px-4 py-3 text-sm text-[#1B4332] outline-none transition-colors placeholder:text-[#8a9992] focus:border-[#1B4332]"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6f8178]">
                        Email
                      </span>
                      <input
                        type="email"
                        placeholder="contact@entreprise.com"
                        className="w-full border border-[#d9e2dc] bg-[#fbfcfb] px-4 py-3 text-sm text-[#1B4332] outline-none transition-colors placeholder:text-[#8a9992] focus:border-[#1B4332]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6f8178]">
                      Objet
                    </span>
                    <input
                      type="text"
                      placeholder="Demande d'information"
                      className="w-full border border-[#d9e2dc] bg-[#fbfcfb] px-4 py-3 text-sm text-[#1B4332] outline-none transition-colors placeholder:text-[#8a9992] focus:border-[#1B4332]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6f8178]">
                      Message
                    </span>
                    <textarea
                      rows={5}
                      placeholder="Votre message"
                      className="w-full resize-none border border-[#d9e2dc] bg-[#fbfcfb] px-4 py-3 text-sm text-[#1B4332] outline-none transition-colors placeholder:text-[#8a9992] focus:border-[#1B4332]"
                    />
                  </label>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center border border-[#1B4332] bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#163828]"
                    >
                      Envoyer
                    </button>
                    <p className="text-sm text-[#6f8178]">
                      Reponse par email ou telephone.
                    </p>
                  </div>
                </motion.form>
              </div>

              <div className="p-8 sm:p-10">
                <div className="space-y-4">
                  {contactItems.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.08 + index * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="border border-[#e6ece8] bg-[#fbfcfb] p-5"
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center border"
                            style={{ borderColor: item.accent, color: item.accent }}
                          >
                            <Icon className="h-5 w-5" strokeWidth={1.8} />
                          </div>

                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6f8178]">
                              {item.title}
                            </p>

                            {item.href ? (
                              <a
                                href={item.href}
                                className="mt-2 inline-block text-base font-medium text-[#1B4332] transition-colors hover:text-[#C1121F]"
                              >
                                {item.value}
                              </a>
                            ) : (
                              <p className="mt-2 text-base font-medium text-[#1B4332]">
                                {item.value}
                              </p>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {offices.map((office, index) => (
              <motion.article
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border border-[#d9e2dc] bg-white p-6"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center border"
                    style={{ borderColor: office.color, color: office.color }}
                  >
                    <Building2 className="h-5 w-5" strokeWidth={1.8} />
                  </div>

                  <div>
                    <p
                      className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                      style={{ color: office.color }}
                    >
                      Bureau de presence
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#1B4332]">
                      {office.city}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#C1121F]">
                      {office.country}
                    </p>
                    <p className="mt-4 max-w-md text-sm leading-6 text-[#576962]">
                      {office.note}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
