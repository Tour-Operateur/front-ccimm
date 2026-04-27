import Link from "next/link";

const footerLinks = [
  {
    title: "La CCIMM",
    links: [
      { label: "Mission & Vision", href: "/a-propos/mission-vision" },
      { label: "Bureau & Conseil", href: "/a-propos/bureau-conseil" },
      { label: "Mot du President", href: "/a-propos/president" },
      { label: "Devenir Membre", href: "/services/adhesion" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Annuaire des Entreprises", href: "/services/annuaire" },
      { label: "Appui-conseil", href: "/services/conseil" },
      { label: "Espace Membre", href: "/espace-membre" },
      { label: "Formulaire de contact", href: "/contact" },
    ],
  },
  {
    title: "Opportunites",
    links: [
      { label: "Investir a Madagascar", href: "/opportunites/madagascar" },
      { label: "Investir au Maroc", href: "/opportunites/maroc" },
      { label: "Appels d'offres", href: "/opportunites/appels-offres" },
      { label: "Guide juridique & fiscal", href: "/opportunites/guide" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { label: "Centre de documentation", href: "/ressources/documentation" },
      { label: "Rapports sectoriels", href: "/ressources/rapports" },
      { label: "Statistiques commerciales", href: "/ressources/statistiques" },
      { label: "Portail d'Infos Commerciales", href: "/ressources" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-10 w-1.5 flex-col">
                <div className="flex-1 bg-[#FC3D32]" />
                <div className="flex-1 bg-[#007E3A]" />
              </div>
              <div>
                <div className="text-xl font-black leading-none tracking-tight">CCIMM</div>
                <div className="mt-0.5 text-[9px] uppercase tracking-widest text-white/40">
                  Madagascar - Maroc
                </div>
              </div>
            </div>

            <p className="mb-6 text-sm leading-relaxed text-white/50">
              Pont economique entre Madagascar et le Maroc. Cooperation Sud-Sud au service des entreprises.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center bg-white/10 transition-colors hover:bg-[#C1121F]"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center bg-white/10 transition-colors hover:bg-[#C1121F]"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {footerLinks.map((column) => (
            <div key={column.title}>
              <div className="mb-4 border-b border-white/10 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C1121F]">
                {column.title}
              </div>
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/55 transition-colors hover:text-white]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center bg-[#1B4332]">
              <svg className="h-3.5 w-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <div className="mb-1 text-[10px] uppercase tracking-widest text-white/30">
                Siege social
              </div>
              <div className="text-sm text-white/65 mb-2">Casa Blanca, Maroc</div>
              <div className="text-sm text-white/65">Antananarivo, Madagascar</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center bg-[#1B4332]">
              <svg className="h-3.5 w-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </div>
            <div>
              <div className="mb-1 text-[10px] uppercase tracking-widest text-white/30">
                Telephone
              </div>
              <div className="text-sm text-white/65">+261 20 xx xxx xx</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center bg-[#1B4332]">
              <svg className="h-3.5 w-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </div>
            <div>
              <div className="mb-1 text-[10px] uppercase tracking-widest text-white/30">
                Email
              </div>
              <div className="text-sm text-white/65">contact@ccimm.org</div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-[11px] text-white/30 sm:flex-row">
          <span>
            © {new Date().getFullYear()} CCIMM - Chambre de Commerce et d&apos;Industrie Madagascar-Maroc. Tous droits reserves.
          </span>
          <div className="flex items-center gap-4">
            <Link href="/mentions-legales" className="transition-colors hover:text-white/60">
              Mentions legales
            </Link>
            <Link href="/confidentialite" className="transition-colors hover:text-white/60">
              Confidentialite
            </Link>
            <Link href="/plan-du-site" className="transition-colors hover:text-white/60">
              Plan du site
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
