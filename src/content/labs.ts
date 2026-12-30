import type { Text } from "@/lib/i18n";

export type LabStatus = "active" | "soon" | "unmaintained" | "archived";

export interface Lab {
  name: string;
  status: LabStatus;
  tag: Text;
  text: Text;
  href?: string;
  image?: string;
  /** Slug of the full project page, when there is one. */
  project?: string;
}

const productivity: Text = { fr: "Productivité", en: "Productivity" };
const finance: Text = { fr: "Finances", en: "Finance" };

export const labs: Lab[] = [
  {
    name: "Sidequest RPG",
    status: "active",
    tag: productivity,
    text: {
      fr: "Un tableau de quêtes pour la vraie vie : tirez un défi, accomplissez-le et gagnez de l’expérience.",
      en: "A quest board for real life: draw a challenge, complete it and earn experience.",
    },
    href: "https://sidequest-rpg.vercel.app/",
    image: "/projects/lab-sidequest.webp",
  },
  {
    name: "SimpleBudget",
    status: "active",
    tag: finance,
    text: {
      fr: "Notez vos revenus et vos dépenses, et voyez tout de suite où part votre argent.",
      en: "Note your income and your expenses, and see right away where your money goes.",
    },
    href: "https://simplebudget-sigma.vercel.app/",
    image: "/projects/lab-simplebudget.webp",
  },
  {
    name: "DevKit",
    status: "active",
    tag: { fr: "Développement", en: "Development" },
    text: {
      fr: "API, composants, modèles, outils et tutoriels pour développeurs, réunis au même endroit.",
      en: "APIs, components, templates, tools and tutorials for developers, in one place.",
    },
    href: "https://devkit.dripcodestudio.com/",
    image: "/projects/lab-devkit.webp",
  },
  {
    name: "Timora",
    status: "soon",
    tag: productivity,
    text: {
      fr: "Le calendrier et le planning des étudiants. C’est devenu un vrai produit du studio.",
      en: "The calendar and planner for students. It has grown into a real studio product.",
    },
    project: "timora",
  },
  {
    name: "AcadXP",
    status: "unmaintained",
    tag: { fr: "Éducation", en: "Education" },
    text: { fr: "Votre parcours scolaire raconté comme une aventure.", en: "Your academic journey told as an adventure." },
    href: "https://acadxp.vercel.app/",
  },
  {
    name: "VoiceUp",
    status: "unmaintained",
    tag: { fr: "Engagement", en: "Advocacy" },
    text: { fr: "Une plateforme de pétitions pour faire entendre sa voix.", en: "A petition platform to make your voice heard." },
    href: "https://github.com/DripCode-Studio/VoiceUp/releases/tag/build-6",
  },
  {
    name: "ChronoTasks",
    status: "unmaintained",
    tag: productivity,
    text: { fr: "Fixez vos objectifs et suivez-les au fil de l’année.", en: "Set your goals and follow them as the year goes by." },
    href: "https://tasks2026.dripcodestudio.com/",
  },
  {
    name: "AfroChef",
    status: "archived",
    tag: { fr: "Cuisine", en: "Cooking" },
    text: { fr: "Cuisiner comme un vrai chef africain.", en: "Cook like a true African chef." },
  },
  {
    name: "LedgerYear",
    status: "archived",
    tag: finance,
    text: { fr: "Le suivi de vos dépenses, année par année.", en: "Your expenses, tracked year by year." },
  },
];
