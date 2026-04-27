type BadgeStatus = "IN PERSON" | "PAST" | "ONLINE" | "UPCOMING";

export const badgeStyles: Record<BadgeStatus, string> = {
  "IN PERSON": "bg-[#C1121F] text-white",
  PAST:        "bg-[#1B4332] text-white",
  ONLINE:      "bg-blue-600 text-white",
  UPCOMING:    "bg-amber-500 text-white",
};

export interface Event {
  id: number;
  image: string;
  badge: BadgeStatus;
  type: string;
  date: string;
  location: string;
  title: string;
  description: string;
}

export const events: Event[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&q=80&fit=crop",
    badge: "IN PERSON",
    type: "Forum",
    date: "7-9 Octobre 2026",
    location: "Antananarivo, MG",
    title: "Forum Economique Maroc-Madagascar 2026",
    description:
      "Le rendez-vous incontournable des milieux d'affaires marocains et malgaches pour explorer les opportunites de cooperation bilaterale.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80&fit=crop",
    badge: "PAST",
    type: "Salon",
    date: "17-18 Avril 2026",
    location: "Antananarivo, MG",
    title: "Salon de la Creativite Voatra - Journees Maroc",
    description:
      "Rassemblement des visionnaires, innovateurs et decideurs faconnant l'avenir economique des deux nations.",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80&fit=crop",
    badge: "ONLINE",
    type: "Webinaire",
    date: "8 Mars 2026",
    location: "Rabat, MA",
    title: "Webinaire CCIA x CCIS-RSK : Cooperation Sud-Sud",
    description:
      "Conference sur le financement des PME, startups, agro-industrie, numerique et tourisme pour renforcer les echanges bilateraux.",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80&fit=crop",
    badge: "ONLINE",
    type: "Webinaire",
    date: "8 Mars 2026",
    location: "Rabat, MA",
    title: "Webinaire CCIA x CCIS-RSK : Cooperation Sud-Sud",
    description:
      "Conference sur le financement des PME, startups, agro-industrie, numerique et tourisme pour renforcer les echanges bilateraux.",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80&fit=crop",
    badge: "ONLINE",
    type: "Webinaire",
    date: "8 Mars 2026",
    location: "Rabat, MA",
    title: "Webinaire CCIA x CCIS-RSK : Cooperation Sud-Sud",
    description:
      "Conference sur le financement des PME, startups, agro-industrie, numerique et tourisme pour renforcer les echanges bilateraux.",
  },
];