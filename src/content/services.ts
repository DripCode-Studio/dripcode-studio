import type { Text } from "@/lib/i18n";

export type ServiceIcon =
  | "brand"
  | "art"
  | "editorial"
  | "motion"
  | "web"
  | "app"
  | "security"
  | "hosting"
  | "ai"
  | "llm"
  | "agent"
  | "knowledge";

export interface Example {
  title: Text;
  steps: { title: Text; text: Text }[];
}

export interface Service {
  slug: string;
  /** AI stands on its own, next to Drip and Code. */
  side: "drip" | "code" | "ai";
  icon: ServiceIcon;
  title: Text;
  short: Text;
  lead: Text;
  includes: { title: Text; text: Text }[];
  /** A concrete case, told step by step. */
  example?: Example;
  /** Slugs of projects where this service can be seen. */
  projects: string[];
}

/** Pastel ground of each family. */
export const sideTints: Record<Service["side"], string> = { drip: "#f6d5cf", code: "#c9dbf6", ai: "#f4e3ae" };

export const services: Service[] = [
  {
    slug: "visual-identity",
    side: "drip",
    icon: "brand",
    title: { fr: "Identité visuelle", en: "Visual identity" },
    short: {
      fr: "Logo, charte graphique et règles d’usage pour une marque cohérente.",
      en: "Logo, brand guidelines and rules of use for a consistent brand.",
    },
    lead: {
      fr: "Une marque se reconnaît avant d’être lue. On construit un système simple à appliquer, du logo aux publications, pour que tout ce que vous montrez se ressemble.",
      en: "People recognize a brand before they read it. We build a system that is easy to apply, from the logo to your posts, so everything you show belongs together.",
    },
    includes: [
      { title: { fr: "Logo et déclinaisons", en: "Logo and variations" }, text: { fr: "Version principale, version compacte, fond clair, fond foncé.", en: "Main version, compact version, light and dark backgrounds." } },
      { title: { fr: "Couleurs et typographies", en: "Colors and typefaces" }, text: { fr: "Une palette et des polices choisies pour l’écran comme pour l’imprimé.", en: "A palette and typefaces chosen for screens and for print." } },
      { title: { fr: "Charte graphique", en: "Brand guidelines" }, text: { fr: "Un document clair avec les règles, les exemples et les erreurs à éviter.", en: "A clear document with the rules, examples and mistakes to avoid." } },
      { title: { fr: "Fichiers prêts à l’emploi", en: "Ready-to-use files" }, text: { fr: "Tous les formats dont votre équipe et vos imprimeurs ont besoin.", en: "Every format your team and your printers need." } },
    ],
    projects: ["kamap", "timora"],
  },
  {
    slug: "art-direction",
    side: "drip",
    icon: "art",
    title: { fr: "Direction artistique", en: "Art direction" },
    short: {
      fr: "Moodboards et univers visuels qui racontent votre histoire.",
      en: "Moodboards and visual worlds that tell your story.",
    },
    lead: {
      fr: "Photos, lumière, couleurs, ton : on fixe une direction avant de produire, pour que chaque image serve le même récit.",
      en: "Photography, light, color, tone: we set a direction before producing anything, so every image serves the same story.",
    },
    includes: [
      { title: { fr: "Recherche visuelle", en: "Visual research" }, text: { fr: "Des références triées et commentées, pas une pile d’images.", en: "References sorted and explained, not a pile of pictures." } },
      { title: { fr: "Moodboards", en: "Moodboards" }, text: { fr: "Deux ou trois pistes nettes à comparer avant de choisir.", en: "Two or three distinct routes to compare before choosing." } },
      { title: { fr: "Univers photo", en: "Photo direction" }, text: { fr: "Cadrages, lumière et retouche décrits pour vos prises de vue.", en: "Framing, light and retouching described for your shoots." } },
      { title: { fr: "Suivi de production", en: "Production follow-up" }, text: { fr: "On vérifie que le résultat final respecte la direction choisie.", en: "We check that the final result respects the chosen direction." } },
    ],
    projects: ["aurelia-estates", "morrow-coffee-co"],
  },
  {
    slug: "editorial-design",
    side: "drip",
    icon: "editorial",
    title: { fr: "Design éditorial", en: "Editorial design" },
    short: {
      fr: "Magazines, rapports annuels et présentations bien mis en page.",
      en: "Magazines, annual reports and presentations, beautifully set.",
    },
    lead: {
      fr: "Un document long se lit quand il est bien construit. On travaille la grille, le rythme et la hiérarchie pour que l’essentiel saute aux yeux.",
      en: "A long document gets read when it is well built. We work on the grid, the rhythm and the hierarchy so the essentials stand out.",
    },
    includes: [
      { title: { fr: "Présentations", en: "Presentations" }, text: { fr: "Pitch, offre commerciale ou réunion, dans un modèle modifiable.", en: "Pitch, sales offer or meeting, in a template you can edit." } },
      { title: { fr: "Rapports", en: "Reports" }, text: { fr: "Rapports annuels et études avec des tableaux et graphiques lisibles.", en: "Annual reports and studies with readable tables and charts." } },
      { title: { fr: "Magazines et brochures", en: "Magazines and brochures" }, text: { fr: "Couverture, pages intérieures et préparation pour l’impression.", en: "Cover, inside pages and preparation for print." } },
      { title: { fr: "Modèles de documents", en: "Document templates" }, text: { fr: "Des gabarits que votre équipe remplit sans casser la mise en page.", en: "Templates your team can fill in without breaking the layout." } },
    ],
    projects: [],
  },
  {
    slug: "motion",
    side: "drip",
    icon: "motion",
    title: { fr: "Motion et audiovisuel", en: "Motion and audiovisual" },
    short: {
      fr: "Animations et vidéos pour capter l’attention.",
      en: "Animation and video that hold attention.",
    },
    lead: {
      fr: "Le mouvement explique vite et bien. On anime votre logo, votre produit ou votre campagne, au bon format pour chaque écran.",
      en: "Motion explains things quickly. We animate your logo, your product or your campaign, in the right format for each screen.",
    },
    includes: [
      { title: { fr: "Animation de logo", en: "Logo animation" }, text: { fr: "Une signature courte pour vos vidéos et votre site.", en: "A short signature for your videos and your site." } },
      { title: { fr: "Vidéos produit", en: "Product videos" }, text: { fr: "Une démonstration claire de ce que votre produit fait.", en: "A clear demonstration of what your product does." } },
      { title: { fr: "Formats réseaux sociaux", en: "Social formats" }, text: { fr: "Vertical, carré ou paysage, avec sous-titres.", en: "Vertical, square or landscape, with captions." } },
      { title: { fr: "Montage et habillage", en: "Editing and titles" }, text: { fr: "Montage, titres et son pour vos images existantes.", en: "Editing, titles and sound for the footage you already have." } },
    ],
    projects: ["wanderly-travel", "ember-and-oak"],
  },
  {
    slug: "websites",
    side: "code",
    icon: "web",
    title: { fr: "Sites web et landing pages", en: "Websites and landing pages" },
    short: {
      fr: "Sites vitrines et e‑commerce, pensés pour la vitesse et le SEO.",
      en: "Showcase and e‑commerce sites, built for speed and SEO.",
    },
    lead: {
      fr: "Votre site doit dire qui vous êtes et donner envie d’agir. On le dessine sur mesure, puis on le code pour qu’il soit rapide sur téléphone comme sur ordinateur.",
      en: "Your site should say who you are and make people act. We design it from scratch, then code it to be fast on phones and on computers.",
    },
    includes: [
      { title: { fr: "Design sur mesure", en: "Custom design" }, text: { fr: "Des maquettes que vous validez avant la première ligne de code.", en: "Mockups you approve before the first line of code." } },
      { title: { fr: "Développement", en: "Development" }, text: { fr: "Next.js, React et TypeScript, avec un aperçu en ligne pendant le projet.", en: "Next.js, React and TypeScript, with an online preview during the project." } },
      { title: { fr: "Référencement", en: "Search engines" }, text: { fr: "Structure, titres, descriptions et partage social préparés dès le départ.", en: "Structure, titles, descriptions and social sharing set up from the start." } },
      { title: { fr: "Téléphone et langues", en: "Phones and languages" }, text: { fr: "Une mise en page pour chaque écran, en une ou plusieurs langues.", en: "A layout for every screen, in one or several languages." } },
    ],
    projects: ["atlas-build-group", "novacare", "wanderly-travel", "iron-forge-gym"],
  },
  {
    slug: "web-apps",
    side: "code",
    icon: "app",
    title: { fr: "Applications web et SaaS", en: "Web apps and SaaS" },
    short: {
      fr: "Plateformes, tableaux de bord et outils sur mesure.",
      en: "Platforms, dashboards and custom tools.",
    },
    lead: {
      fr: "Quand un tableur ne suffit plus, on construit l’outil. De la première version à la plateforme complète, avec une interface que vos utilisateurs comprennent.",
      en: "When a spreadsheet is no longer enough, we build the tool. From a first version to a full platform, with an interface your users understand.",
    },
    includes: [
      { title: { fr: "Première version", en: "First version" }, text: { fr: "L’essentiel de votre idée, en ligne et testable par de vrais utilisateurs.", en: "The core of your idea, online and ready for real users to test." } },
      { title: { fr: "Interface et parcours", en: "Interface and flows" }, text: { fr: "Écrans, états vides, erreurs et version téléphone.", en: "Screens, empty states, errors and the phone version." } },
      { title: { fr: "Comptes et données", en: "Accounts and data" }, text: { fr: "Connexion, rôles, base de données et tableaux de bord.", en: "Sign-in, roles, database and dashboards." } },
      { title: { fr: "Intégrations", en: "Integrations" }, text: { fr: "Paiement, calendrier, cartes ou IA, reliés à vos outils.", en: "Payments, calendars, maps or AI, connected to your tools." } },
    ],
    projects: ["timora", "kamap"],
  },
  {
    slug: "cybersecurity",
    side: "code",
    icon: "security",
    title: { fr: "Cybersécurité", en: "Cybersecurity" },
    short: {
      fr: "Audit de vulnérabilité, sécurisation et conformité RGPD.",
      en: "Vulnerability audits, hardening and GDPR compliance.",
    },
    lead: {
      fr: "On cherche les failles de votre site ou de votre application, on les classe par gravité et on les corrige avec vous.",
      en: "We look for weaknesses in your site or application, rank them by severity and fix them with you.",
    },
    includes: [
      { title: { fr: "Audit", en: "Audit" }, text: { fr: "Un examen du site, des accès et des dépendances, avec votre accord écrit.", en: "A review of the site, access and dependencies, with your written consent." } },
      { title: { fr: "Rapport lisible", en: "Readable report" }, text: { fr: "Chaque risque expliqué simplement, avec son niveau et sa correction.", en: "Each risk explained simply, with its level and its fix." } },
      { title: { fr: "Corrections", en: "Fixes" }, text: { fr: "Mises à jour, droits d’accès, sauvegardes et configuration.", en: "Updates, access rights, backups and configuration." } },
      { title: { fr: "Données personnelles", en: "Personal data" }, text: { fr: "Cookies, formulaires et politique de confidentialité revus pour le RGPD.", en: "Cookies, forms and privacy policy reviewed for the GDPR." } },
    ],
    projects: [],
  },
  {
    slug: "hosting",
    side: "code",
    icon: "hosting",
    title: { fr: "Hébergement et déploiement", en: "Hosting and deployment" },
    short: {
      fr: "Mise en ligne automatisée, cloud et maintenance continue.",
      en: "Automated releases, cloud and ongoing maintenance.",
    },
    lead: {
      fr: "Votre site en ligne, à jour et surveillé. Vous vous occupez de votre activité, on s’occupe du reste.",
      en: "Your site online, up to date and watched over. You run your business, we take care of the rest.",
    },
    includes: [
      { title: { fr: "Mise en ligne", en: "Going live" }, text: { fr: "Nom de domaine, certificat et configuration de l’hébergement.", en: "Domain name, certificate and hosting configuration." } },
      { title: { fr: "Déploiement automatisé", en: "Automated deployment" }, text: { fr: "Chaque changement est vérifié sur un aperçu avant d’être publié.", en: "Every change is checked on a preview before it is published." } },
      { title: { fr: "Maintenance", en: "Maintenance" }, text: { fr: "Mises à jour, corrections et petites évolutions.", en: "Updates, fixes and small improvements." } },
      { title: { fr: "Suivi", en: "Follow-up" }, text: { fr: "Un contact direct quand quelque chose ne va pas.", en: "A direct contact when something goes wrong." } },
    ],
    projects: ["morrow-coffee-co", "aurelia-estates"],
  },
  {
    slug: "ai-automation",
    side: "ai",
    icon: "ai",
    title: { fr: "Intégration IA et automatisation", en: "AI integration and automation" },
    short: {
      fr: "On relie les modèles de langage à vos outils, on construit des agents IA et on automatise les tâches qui reviennent chaque semaine.",
      en: "We connect language models to your tools, build AI agents and automate the tasks that come back every week.",
    },
    lead: {
      fr: "Rendez vos logiciels plus intelligents. OpenAI, Claude ou Gemini dans votre application, ou un outil construit pour vous : on part d’un travail précis à simplifier, puis on choisit la technologie.",
      en: "Make your software smarter. OpenAI, Claude or Gemini inside your application, or a tool built for you: we start from a specific job to simplify, then choose the technology.",
    },
    includes: [
      { title: { fr: "Intégration de LLM", en: "LLM integration" }, text: { fr: "Des modèles d’IA dans vos applications existantes.", en: "AI models inside your existing applications." } },
      { title: { fr: "Agents IA", en: "AI agents" }, text: { fr: "Des agents qui exécutent des tâches dans vos outils.", en: "Agents that carry out tasks in your tools." } },
      { title: { fr: "Automatisation", en: "Automation" }, text: { fr: "Vos processus répétitifs, pris en charge du début à la fin.", en: "Your repetitive processes, handled from start to finish." } },
      { title: { fr: "Systèmes RAG", en: "RAG systems" }, text: { fr: "Posez vos questions à vos propres documents.", en: "Ask questions of your own documents." } },
      { title: { fr: "Applications IA", en: "AI applications" }, text: { fr: "Un logiciel sur mesure, pensé autour de l’IA.", en: "Custom software, designed around AI." } },
    ],
    example: {
      title: { fr: "Un exemple : vos factures fournisseurs", en: "An example: your supplier invoices" },
      steps: [
        { title: { fr: "Elle arrive", en: "It arrives" }, text: { fr: "Une facture tombe dans votre boîte mail. L’agent la repère.", en: "An invoice lands in your inbox. The agent spots it." } },
        { title: { fr: "L’agent lit", en: "The agent reads" }, text: { fr: "Il relève le fournisseur, le montant et l’échéance.", en: "It picks out the supplier, the amount and the due date." } },
        { title: { fr: "Vous validez", en: "You approve" }, text: { fr: "Une personne vérifie et accepte, ou corrige.", en: "Someone on your team checks it, then accepts or corrects it." } },
        { title: { fr: "C’est classé", en: "It’s filed" }, text: { fr: "La facture rejoint votre outil comptable et le rapport du mois.", en: "The invoice goes to your accounting tool and the monthly report." } },
      ],
    },
    projects: ["timora"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
