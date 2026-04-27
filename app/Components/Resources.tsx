"use client";

import { ResourceIconName, IconFrame } from "../Components/UI";
import { useState } from "react";
import { Reveal } from "../Components/UI";

export const categories = [
  { id: "all", label: "Toutes les Ressources" },
  { id: "rapports", label: "Rapports Sectoriels" },
  { id: "stats", label: "Statistiques" },
  { id: "guides", label: "Guides Pratiques" },
  { id: "documentation", label: "Centre de Documentation" },
];

export const resources = [
  {
    id: 1,
    category: "rapports",
    type: "PDF",
    badge: "Nouveau",
    badgeColor: "#C1121F",
    title: "Rapport Sectoriel Agro-industrie Madagascar–Maroc 2024",
    desc: "Analyse complète des opportunités dans le secteur agro-industriel, export de vanille, girofle et produits agricoles transformés.",
    pages: 48,
    date: "Mars 2024",
    tags: ["Agriculture", "Export", "Madagascar"],
    icon: "leaf" as ResourceIconName,
    color: "#1B4332",
  },
  {
    id: 2,
    category: "rapports",
    type: "PDF",
    badge: "Stratégique",
    badgeColor: "#1B4332",
    title: "Rapport Minier & Ressources Naturelles 2024",
    desc: "État des lieux et perspectives d'investissement dans les secteurs miniers des deux pays : chromite, graphite, phosphates.",
    pages: 62,
    date: "Février 2024",
    tags: ["Mines", "Investissement", "Ressources"],
    icon: "mine" as ResourceIconName,
    color: "#C1121F",
  },
  {
    id: 3,
    category: "stats",
    type: "XLSX",
    badge: "Q1 2024",
    badgeColor: "#1B4332",
    title: "Statistiques des Échanges Commerciaux Bilatéraux",
    desc: "Données chiffrées sur les flux d'import/export, balances commerciales et évolutions des échanges depuis 2019.",
    pages: 12,
    date: "Avril 2024",
    tags: ["Commerce", "Données", "Analyse"],
    icon: "chart" as ResourceIconName,
    color: "#C1121F",
  },
  {
    id: 4,
    category: "guides",
    type: "PDF",
    badge: "Pratique",
    badgeColor: "#C1121F",
    title: "Guide Juridique & Fiscal Import/Export Madagascar",
    desc: "Réglementation douanière, régimes fiscaux applicables, procédures d'importation et d'exportation à Madagascar.",
    pages: 34,
    date: "Janvier 2024",
    tags: ["Droit", "Douanes", "Fiscal"],
    icon: "legal" as ResourceIconName,
    color: "#C1121F",
  },
  {
    id: 5,
    category: "guides",
    type: "PDF",
    badge: "Essentiel",
    badgeColor: "#1B4332",
    title: "Guide Investir au Maroc — Secteurs Prioritaires",
    desc: "Cadre légal, incitations fiscales, zones franches et secteurs porteurs pour les investisseurs malgaches au Maroc.",
    pages: 56,
    date: "Décembre 2023",
    tags: ["Maroc", "Investissement", "Zones Franches"],
    icon: "industry" as ResourceIconName,
    color: "#1B4332",
  },
  {
    id: 6,
    category: "rapports",
    type: "PDF",
    badge: "Nouveau",
    badgeColor: "#C1121F",
    title: "Rapport Tourisme & Hospitality Madagascar 2023–2024",
    desc: "Analyse du secteur touristique, potentiel hôtelier, attractivité des investissements marocains dans le tourisme malgache.",
    pages: 40,
    date: "Mars 2024",
    tags: ["Tourisme", "Hôtellerie", "Madagascar"],
    icon: "tourism" as ResourceIconName,
    color: "#C1121F",
  },
  {
    id: 7,
    category: "documentation",
    type: "PDF",
    badge: "Référence",
    badgeColor: "#1B4332",
    title: "Annuaire des Membres CCIMM — Édition 2024",
    desc: "Répertoire complet des entreprises membres, classées par secteur, avec coordonnées et domaines d'activité.",
    pages: 88,
    date: "Janvier 2024",
    tags: ["Membres", "Annuaire", "B2B"],
    icon: "folder" as ResourceIconName,
    color: "#C1121F",
  },
  {
    id: 8,
    category: "stats",
    type: "PDF",
    badge: "Annuel",
    badgeColor: "#1B4332",
    title: "Bilan d'Activités CCIMM 2023",
    desc: "Rapport annuel complet : événements organisés, membres actifs, missions commerciales, indicateurs de performance.",
    pages: 72,
    date: "Février 2024",
    tags: ["Rapport Annuel", "KPIs", "Activités"],
    icon: "report" as ResourceIconName,
    color: "#C1121F",
  },
  {
    id: 9,
    category: "documentation",
    type: "PDF",
    badge: "Fondamental",
    badgeColor: "#C1121F",
    title: "Statuts & Règlement Intérieur CCIMM",
    desc: "Textes fondateurs, statuts officiels, règlement intérieur et cadre légal de la Chambre de Commerce bilatérale.",
    pages: 28,
    date: "2022",
    tags: ["Gouvernance", "Légal", "Statuts"],
    icon: "document" as ResourceIconName,
    color: "#C1121F",
  },
];

export type Resource = (typeof resources)[number];

export function ResourceCard({ r, delay = 0 }: { r: Resource; delay?: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Reveal delay={delay}>
      <div
        className="bg-white border border-gray-200 p-7 flex flex-col gap-4 h-full transition-all cursor-pointer motion-safe:hover:-translate-y-2 motion-safe:hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] rounded-none"
        style={{
          borderTopColor: r.color,
          borderTopWidth: "3px",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="flex justify-between items-start">
          <IconFrame name={r.icon} color={r.color} />
          <div className="flex gap-2 items-center">
            <span
              className="text-xs tracking-wider uppercase font-medium rounded-none px-2 py-0.5"
              style={{
                backgroundColor: `${r.color}12`,
                color: r.color,
                borderColor: `${r.color}24`,
                borderWidth: "1px",
              }}
            >
              {r.badge}
            </span>
            <span className="text-xs tracking-wider uppercase font-medium bg-[#F7F8F7] text-gray-600 px-2 py-0.5 rounded-none">
              {r.type}
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-gray-900 leading-relaxed mb-2.5">
            {r.title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">{r.desc}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {r.tags.map((t, i) => (
            <span
              key={i}
              className="text-xs text-gray-700 bg-[#F7F8F7] px-2.5 py-0.5 rounded-none tracking-wider"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-gray-200 flex justify-between items-center">
          <div className="text-xs text-gray-500">
            {r.pages} pages · {r.date}
          </div>
          <button
            className="text-xs tracking-wider uppercase px-4.5 py-1.5 border transition-all rounded-none"
            style={{
              backgroundColor: hovered ? r.color : "transparent",
              color: hovered ? "#FFFFFF" : r.color,
              borderColor: r.color,
              borderWidth: "1px",
            }}
          >
            Télécharger
          </button>
        </div>
      </div>
    </Reveal>
  );
}
