import type { Text } from "@/lib/i18n";

export interface Shot {
  src: string;
  alt: Text;
}

export interface Project {
  slug: string;
  name: string;
  kind: "product" | "website";
  year: string;
  /** Pastel ground behind the mockup. */
  tint: string;
  /** Laptop and phone mockup on a transparent ground (websites). */
  mockup?: string;
  /** Colorful photo or screen used on the home shelf. */
  photo?: { src: string; position: string };
  logo?: string;
  status?: Text;
  live?: string;
  youtube?: string;
  sector: Text;
  pitch: Text;
  role: Text[];
  context: Text;
  approach: Text;
  features: { title: Text; text: Text }[];
  hero?: Shot;
  shots: Shot[];
  phone?: Shot;
  colors: string[];
  fonts: string[];
  stack: string[];
}

const web: Text[] = [
  { fr: "Design d’interface", en: "Interface design" },
  { fr: "Développement", en: "Development" },
  { fr: "Mise en ligne", en: "Deployment" },
];

export const projects: Project[] = [
  {
    slug: "kamap",
    name: "Kamap",
    kind: "product",
    year: "2026",
    tint: "#cfe6df",
    logo: "/projects/kamap-logo.png",
    photo: { src: "/projects/kamap-goal.webp", position: "27% 50%" },
    status: { fr: "Bientôt disponible", en: "Coming soon" },
    live: "https://www.kamap.be/",
    sector: { fr: "Carte interactive du sport", en: "Interactive sports map" },
    pitch: {
      fr: "Kamap aide la communauté sportive à trouver des clubs, des lieux d’entraînement et des événements dans sa région.",
      en: "Kamap helps the sports community find clubs, training venues and events in their region.",
    },
    role: [
      { fr: "Identité visuelle", en: "Visual identity" },
      { fr: "Design d’interface", en: "Interface design" },
      { fr: "Développement", en: "Development" },
    ],
    context: {
      fr: "Trouver un terrain libre, un club ou une compétition près de chez soi demande souvent de fouiller plusieurs sites. Kamap rassemble ces lieux sur une seule carte, qu’ils soient publics, privés ou urbains.",
      en: "Finding an open court, a club or a competition nearby often means searching several websites. Kamap gathers these places on a single map, whether they are public, private or urban.",
    },
    approach: {
      fr: "On a donné à la marque un ton direct et une vraie énergie de terrain : de grands titres, des photos prises sur les lieux de sport et un vert calme pour les actions. Le site présente le projet et recueille les inscriptions en attendant l’ouverture de la carte.",
      en: "We gave the brand a direct tone and real energy from the field: large headlines, photos taken where sport happens and a calm green for actions. The site introduces the project and collects sign-ups until the map opens.",
    },
    features: [
      { title: { fr: "Recherche filtrée", en: "Filtered search" }, text: { fr: "Par sport, par type de lieu et par disponibilité.", en: "By sport, by type of venue and by availability." } },
      { title: { fr: "Avis et notes", en: "Ratings and reviews" }, text: { fr: "La communauté partage son expérience de chaque lieu.", en: "The community shares its experience of each place." } },
      { title: { fr: "Les Nomades", en: "The Nomades" }, text: { fr: "Des repéreurs qui visitent et certifient les spots de la carte.", en: "Spotters who visit and certify the places on the map." } },
      { title: { fr: "Calendrier", en: "Calendar" }, text: { fr: "Les événements sportifs de la région au même endroit.", en: "The region’s sports events in one place." } },
    ],
    hero: { src: "/projects/kamap-hero.webp", alt: { fr: "Page d’accueil de Kamap", en: "Kamap home page" } },
    shots: [
      { src: "/projects/kamap-goal.webp", alt: { fr: "Inscription à l’ouverture de la carte Kamap", en: "Sign-up for the opening of the Kamap map" } },
      { src: "/projects/kamap-cards.webp", alt: { fr: "Les trois piliers de Kamap : carte, workflow et calendrier", en: "Kamap’s three pillars: map, workflow and calendar" } },
    ],
    phone: { src: "/projects/kamap-phone.webp", alt: { fr: "Kamap sur téléphone", en: "Kamap on a phone" } },
    colors: ["#44a99b", "#8ce0d2", "#1c2b51", "#f5f4f0", "#1a1a1a"],
    fonts: ["Glitz"],
    stack: [],
  },
  {
    slug: "timora",
    name: "Timora",
    kind: "product",
    year: "2026",
    tint: "#dcd8f5",
    status: { fr: "En cours de production", en: "In development" },
    sector: { fr: "Productivité étudiante", en: "Student productivity" },
    pitch: {
      fr: "Timora aidera les étudiants à planifier leurs cours, leurs travaux et leurs examens, avec un assistant IA qui s’adapte à leur semaine.",
      en: "Timora will help students plan their courses, assignments and exams, with an AI assistant that adapts to their week.",
    },
    role: [
      { fr: "Identité visuelle", en: "Visual identity" },
      { fr: "Design produit", en: "Product design" },
      { fr: "Développement", en: "Development" },
    ],
    context: {
      fr: "Entre les horaires, les remises et les examens, un étudiant jongle avec un calendrier, une liste de tâches et plusieurs plateformes. Timora réunira tout au même endroit et aidera à décider quoi faire maintenant.",
      en: "Between timetables, deadlines and exams, a student juggles a calendar, a task list and several platforms. Timora will bring it all together and help decide what to do now.",
    },
    approach: {
      fr: "L’interface reste calme : beaucoup d’air, une seule couleur d’accent et une action claire par écran. L’assistant propose un planning, mais rien n’entre dans le calendrier sans l’accord de l’étudiant.",
      en: "The interface stays calm: plenty of space, a single accent color and one clear action per screen. The assistant suggests a plan, but nothing enters the calendar without the student’s approval.",
    },
    features: [
      { title: { fr: "Calendrier et cours", en: "Calendar and courses" }, text: { fr: "Cours, travaux et vie personnelle dans une seule vue.", en: "Classes, assignments and personal life in a single view." } },
      { title: { fr: "Planning intelligent", en: "Smart planning" }, text: { fr: "Des sessions d’étude placées selon vos échéances et vos disponibilités.", en: "Study sessions placed around your deadlines and your availability." } },
      { title: { fr: "Assistant d’étude", en: "Study assistant" }, text: { fr: "Posez une question en langage naturel pour organiser votre charge de travail.", en: "Ask a question in plain language to organize your workload." } },
      { title: { fr: "Sessions de concentration", en: "Focus sessions" }, text: { fr: "Un minuteur lié à vos travaux, et un suivi du temps passé par cours.", en: "A timer linked to your assignments, with time tracked per course." } },
    ],
    hero: { src: "/projects/timora-calendar.webp", alt: { fr: "Calendrier de Timora", en: "Timora calendar" } },
    shots: [
      { src: "/projects/timora-planner.webp", alt: { fr: "Planificateur d’étude de Timora", en: "Timora study planner" } },
      { src: "/projects/timora-focus.webp", alt: { fr: "Session de concentration dans Timora", en: "Focus session in Timora" } },
    ],
    phone: { src: "/projects/timora-phone.webp", alt: { fr: "Timora sur téléphone", en: "Timora on a phone" } },
    colors: ["#5a4cdc", "#dcd8f5", "#f6f5fc", "#4fb286", "#17171c"],
    fonts: [],
    stack: ["Angular", "TypeScript", "Firebase", "Cloud Firestore", "Cloud Functions"],
  },
  {
    slug: "atlas-build-group",
    name: "Atlas Build Group",
    kind: "website",
    year: "2025",
    tint: "#f3e8c8",
    mockup: "/projects/atlas-mockup.webp",
    photo: { src: "/projects/photo-atlas.webp", position: "50% 50%" },
    live: "https://atlas-build-group.vercel.app/",
    youtube: "0L4C_oFWM_o",
    sector: { fr: "Construction", en: "Construction" },
    pitch: {
      fr: "Un site solide et sombre pour une entreprise de construction et d’ingénierie industrielle.",
      en: "A solid, dark website for a construction and industrial engineering company.",
    },
    role: web,
    context: {
      fr: "Une entreprise de construction se choisit sur ses réalisations, sa méthode et sa sécurité. Le site devait montrer les trois sans noyer le visiteur.",
      en: "A construction company is chosen for its past work, its method and its safety. The site had to show all three without drowning the visitor.",
    },
    approach: {
      fr: "Des titres condensés très hauts, un fond presque noir et un jaune de chantier réservé aux actions. Les projets arrivent tôt dans la page, suivis d’une étude de cas complète.",
      en: "Tall condensed headlines, a near-black ground and a site yellow kept for actions. Projects come early on the page, followed by a full case study.",
    },
    features: [
      { title: { fr: "Projets en avant", en: "Projects first" }, text: { fr: "Une galerie avec lieu, année et surface de chaque chantier.", en: "A gallery with the location, year and size of each site." } },
      { title: { fr: "Étude de cas", en: "Case study" }, text: { fr: "Défi, solution, durée, budget et équipe d’un projet phare.", en: "Challenge, solution, timeline, budget and team of a key project." } },
      { title: { fr: "Méthode et sécurité", en: "Method and safety" }, text: { fr: "Les engagements de l’entreprise, étape par étape.", en: "The company’s commitments, step by step." } },
      { title: { fr: "Équipe et carrières", en: "Team and careers" }, text: { fr: "Les dirigeants et les postes à pourvoir, sur la même page.", en: "Leadership and open positions on the same page." } },
    ],
    shots: [
      { src: "/projects/atlas-hero.webp", alt: { fr: "Accueil d’Atlas Build Group", en: "Atlas Build Group home" } },
      { src: "/projects/atlas-spotlight.webp", alt: { fr: "Étude de cas d’Atlas Build Group", en: "Atlas Build Group case study" } },
    ],
    colors: ["#fbbf24", "#0a0a0a", "#181818", "#9ca3af", "#ffffff"],
    fonts: ["Bebas Neue", "Inter"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    slug: "morrow-coffee-co",
    name: "Morrow Coffee Co.",
    kind: "website",
    year: "2026",
    tint: "#dfe6d3",
    mockup: "/projects/morrow-mockup.webp",
    photo: { src: "/projects/photo-morrow.webp", position: "22% 50%" },
    live: "https://morrow-coffee-co.vercel.app/",
    youtube: "yObL_UBPjV8",
    sector: { fr: "Café de spécialité", en: "Specialty coffee" },
    pitch: {
      fr: "Un site chaleureux pour un café qui prend son temps, de la récolte à la tasse.",
      en: "A warm website for a coffee house that takes its time, from harvest to cup.",
    },
    role: web,
    context: {
      fr: "Morrow vend autant un moment qu’un café. Le site devait transmettre l’ambiance du lieu et mener simplement vers le menu, l’abonnement et l’adresse.",
      en: "Morrow sells a moment as much as a coffee. The site had to carry the mood of the place and lead simply to the menu, the subscription and the address.",
    },
    approach: {
      fr: "Des tons crème et caramel, une typographie à empattements et de grandes photos en lumière naturelle. Chaque section répond à une question : quoi boire, d’où ça vient, où s’asseoir.",
      en: "Cream and caramel tones, a serif typeface and large photos in natural light. Each section answers one question: what to drink, where it comes from, where to sit.",
    },
    features: [
      { title: { fr: "Menu illustré", en: "Illustrated menu" }, text: { fr: "Les boissons par famille, avec prix et description.", en: "Drinks by family, with prices and descriptions." } },
      { title: { fr: "De la ferme à la tasse", en: "From farm to cup" }, text: { fr: "Le parcours du café raconté en quelques étapes.", en: "The coffee’s journey told in a few steps." } },
      { title: { fr: "Abonnement", en: "Subscription" }, text: { fr: "Le café préféré livré à la maison.", en: "A favorite coffee delivered at home." } },
      { title: { fr: "Venir au café", en: "Visiting the café" }, text: { fr: "Adresse, horaires et carte intégrée.", en: "Address, opening hours and a built-in map." } },
    ],
    shots: [
      { src: "/projects/morrow-hero.webp", alt: { fr: "Accueil de Morrow Coffee Co.", en: "Morrow Coffee Co. home" } },
      { src: "/projects/morrow-cafe.webp", alt: { fr: "Présentation du café Morrow", en: "The Morrow café section" } },
    ],
    colors: ["#c28b5c", "#f8f3ea", "#2a2118", "#756b60", "#ffffff"],
    fonts: ["Playfair Display", "Inter"],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "shadcn/ui"],
  },
  {
    slug: "aurelia-estates",
    name: "Aurelia Estates",
    kind: "website",
    year: "2025",
    tint: "#e6ddd0",
    mockup: "/projects/aurelia-mockup.webp",
    photo: { src: "/projects/photo-aurelia.webp", position: "72% 50%" },
    live: "https://aurelia-estates-ebon.vercel.app/",
    youtube: "a69u2jVEHS0",
    sector: { fr: "Immobilier de luxe", en: "Luxury real estate" },
    pitch: {
      fr: "Une vitrine immobilière qui se visite comme une galerie privée.",
      en: "A real estate showcase that feels like visiting a private gallery.",
    },
    role: web,
    context: {
      fr: "Les portails immobiliers se ressemblent : des listes, des filtres, des badges. Une agence de luxe a besoin de l’inverse, avec moins de biens et plus de présence.",
      en: "Property portals all look the same: lists, filters, badges. A luxury agency needs the opposite, with fewer properties and more presence.",
    },
    approach: {
      fr: "Un fond sombre, des photos au crépuscule et un doré discret. La recherche reste accessible dès l’accueil, mais les images passent d’abord.",
      en: "A dark ground, photos at dusk and a discreet gold. Search stays within reach on the home page, but the images come first.",
    },
    features: [
      { title: { fr: "Recherche de biens", en: "Property search" }, text: { fr: "Lieu, type, chambres et budget, dès le premier écran.", en: "Location, type, bedrooms and budget, on the first screen." } },
      { title: { fr: "Biens sélectionnés", en: "Selected properties" }, text: { fr: "Des fiches courtes avec prix, surface et pièces.", en: "Short cards with price, area and rooms." } },
      { title: { fr: "Galerie", en: "Gallery" }, text: { fr: "Une grille d’images pleine largeur pour l’architecture.", en: "A full-width grid of images for the architecture." } },
      { title: { fr: "Conseillers", en: "Advisors" }, text: { fr: "Une présentation des experts et une prise de contact directe.", en: "An introduction to the experts and a direct way to reach them." } },
    ],
    shots: [
      { src: "/projects/aurelia-hero.webp", alt: { fr: "Accueil d’Aurelia Estates", en: "Aurelia Estates home" } },
      { src: "/projects/aurelia-gallery.webp", alt: { fr: "Galerie d’Aurelia Estates", en: "Aurelia Estates gallery" } },
    ],
    colors: ["#d4af37", "#0a0a0a", "#161616", "#ffffff"],
    fonts: ["Playfair Display", "Inter"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "shadcn/ui"],
  },
  {
    slug: "wanderly-travel",
    name: "Wanderly Travel",
    kind: "website",
    year: "2025",
    tint: "#cde3ea",
    mockup: "/projects/wanderly-mockup.webp",
    photo: { src: "/projects/photo-wanderly.webp", position: "30% 50%" },
    live: "https://wanderly-travel-nine.vercel.app/",
    youtube: "YXAG2LVUI7s",
    sector: { fr: "Voyage", en: "Travel" },
    pitch: {
      fr: "Un site de voyage qui donne envie de partir avant même de chercher une date.",
      en: "A travel website that makes you want to leave before you even look for a date.",
    },
    role: web,
    context: {
      fr: "Dans le voyage, l’image fait rêver et les détails font réserver. Le site devait réussir les deux, sans perdre le visiteur entre des dizaines d’offres.",
      en: "In travel, images inspire and details make people book. The site had to do both without losing the visitor among dozens of offers.",
    },
    approach: {
      fr: "Une grande photo aérienne et une recherche en trois champs pour commencer. Ensuite, des cartes claires sur fond blanc, avec la durée, la note et le prix toujours au même endroit.",
      en: "It opens with a large aerial photo and a three-field search. Then come clear cards on white, with duration, rating and price always in the same place.",
    },
    features: [
      { title: { fr: "Destinations", en: "Destinations" }, text: { fr: "Des cartes illustrées avec le nombre de circuits disponibles.", en: "Illustrated cards with the number of tours available." } },
      { title: { fr: "Circuits", en: "Tours" }, text: { fr: "Durée, note et prix par personne, visibles sans cliquer.", en: "Duration, rating and price per person, visible without a click." } },
      { title: { fr: "Offres limitées", en: "Limited offers" }, text: { fr: "Un compte à rebours sur les promotions en cours.", en: "A countdown on current promotions." } },
      { title: { fr: "Planifier son voyage", en: "Planning a trip" }, text: { fr: "Quatre étapes simples, une carte du monde et une galerie.", en: "Four simple steps, a world map and a gallery." } },
    ],
    shots: [
      { src: "/projects/wanderly-hero.webp", alt: { fr: "Accueil de Wanderly Travel", en: "Wanderly Travel home" } },
      { src: "/projects/wanderly-destinations.webp", alt: { fr: "Destinations de Wanderly Travel", en: "Wanderly Travel destinations" } },
      { src: "/projects/wanderly-tours.webp", alt: { fr: "Circuits de Wanderly Travel", en: "Wanderly Travel tours" } },
    ],
    colors: ["#0da2e7", "#f97415", "#0f1729", "#65758b", "#ffffff"],
    fonts: ["Plus Jakarta Sans"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Radix UI"],
  },
  {
    slug: "iron-forge-gym",
    name: "Iron Forge Gym",
    kind: "website",
    year: "2026",
    tint: "#f1d3cf",
    mockup: "/projects/iron-mockup.webp",
    live: "https://iron-forge-fitness-beta.vercel.app/",
    youtube: "mm1jlnk1zY4",
    sector: { fr: "Salle de sport", en: "Gym" },
    pitch: {
      fr: "L’énergie d’une salle de sport, avec des tarifs et des horaires faciles à lire.",
      en: "The energy of a gym, with prices and schedules that are easy to read.",
    },
    role: web,
    context: {
      fr: "Avant de s’inscrire, on veut savoir trois choses : combien ça coûte, quand sont les cours et avec qui on s’entraîne.",
      en: "Before joining a gym, people want to know three things: how much it costs, when the classes are and who they will train with.",
    },
    approach: {
      fr: "Des titres épais en majuscules, un rouge vif sur noir et des photos contrastées pour l’énergie. Les informations pratiques restent dans des tableaux sobres.",
      en: "Heavy capital headlines, bright red on black and high-contrast photos for energy. Practical information stays in sober tables.",
    },
    features: [
      { title: { fr: "Programmes", en: "Programs" }, text: { fr: "Chaque type d’entraînement présenté avec son image.", en: "Each type of training presented with its image." } },
      { title: { fr: "Abonnements", en: "Memberships" }, text: { fr: "Des formules côte à côte, avec ce que chacune inclut.", en: "Plans side by side, with what each one includes." } },
      { title: { fr: "Horaire des cours", en: "Class schedule" }, text: { fr: "Une grille de la semaine avec une couleur par discipline.", en: "A weekly grid with one color per discipline." } },
      { title: { fr: "Entraîneurs", en: "Trainers" }, text: { fr: "L’équipe et ses spécialités, puis les avis des membres.", en: "The team and its specialties, then member reviews." } },
    ],
    shots: [
      { src: "/projects/iron-hero.webp", alt: { fr: "Accueil d’Iron Forge Gym", en: "Iron Forge Gym home" } },
      { src: "/projects/iron-schedule.webp", alt: { fr: "Horaire des cours d’Iron Forge Gym", en: "Iron Forge Gym class schedule" } },
    ],
    colors: ["#ff3b30", "#f59e0b", "#111111", "#161616", "#ffffff"],
    fonts: ["Inter"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Embla Carousel"],
  },
  {
    slug: "ember-and-oak",
    name: "Ember & Oak",
    kind: "website",
    year: "2026",
    tint: "#e9e6e1",
    mockup: "/projects/ember-mockup.webp",
    live: "https://ember-and-oak-mu.vercel.app/",
    youtube: "V3cuf7Ytxvg",
    sector: { fr: "Restaurant gastronomique", en: "Fine dining" },
    pitch: {
      fr: "Une table gastronomique au feu de bois, du premier regard à la réservation.",
      en: "Wood-fired fine dining, from the first look to the reservation.",
    },
    role: web,
    context: {
      fr: "Un restaurant se juge en quelques secondes, souvent depuis un téléphone. Le site devait donner faim, montrer la carte et permettre de réserver.",
      en: "A restaurant is judged in a few seconds, often from a phone. The site had to make people hungry, show the menu and let them book.",
    },
    approach: {
      fr: "Une typographie fine et élégante, un éclairage de salle le soir et un or discret. La carte se lit comme une vraie carte de restaurant, avec un onglet par service.",
      en: "A fine, elegant typeface, evening dining-room light and a discreet gold. The menu reads like a real restaurant menu, with a tab for each course.",
    },
    features: [
      { title: { fr: "La carte", en: "The menu" }, text: { fr: "Entrées, plats, desserts, cocktails et vins, par onglet.", en: "Starters, mains, desserts, cocktails and wine, in tabs." } },
      { title: { fr: "Réservation", en: "Reservations" }, text: { fr: "Date, heure, nombre de convives et demandes particulières.", en: "Date, time, party size and special requests." } },
      { title: { fr: "Événements privés", en: "Private dining" }, text: { fr: "Une section dédiée aux salons et aux groupes.", en: "A section dedicated to private rooms and groups." } },
      { title: { fr: "Galerie", en: "Gallery" }, text: { fr: "Les plats et la salle en plein écran.", en: "The dishes and the dining room in full screen." } },
    ],
    shots: [
      { src: "/projects/ember-hero.webp", alt: { fr: "Accueil d’Ember & Oak", en: "Ember & Oak home" } },
      { src: "/projects/ember-reservation.webp", alt: { fr: "Réservation chez Ember & Oak", en: "Ember & Oak reservation form" } },
    ],
    colors: ["#c8a028", "#0a0a0a", "#141414", "#bdbdbd", "#ffffff"],
    fonts: ["Cormorant Garamond", "Inter"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React Hook Form", "Zod"],
  },
  {
    slug: "novacare",
    name: "NovaCare",
    kind: "website",
    year: "2026",
    tint: "#d3e0f7",
    sector: { fr: "Centre médical", en: "Medical center" },
    pitch: {
      fr: "Un centre médical privé où l’on trouve son médecin et son rendez-vous sans chercher.",
      en: "A private medical center where finding a doctor and an appointment takes no searching.",
    },
    role: [web[0], web[1]],
    context: {
      fr: "On arrive rarement sur un site médical par plaisir. Il faut rassurer, orienter vers le bon service et rendre la prise de rendez-vous évidente.",
      en: "People rarely visit a medical website for fun. It has to reassure, point to the right department and make booking obvious.",
    },
    approach: {
      fr: "Un fond clair, des visages souriants et un seul bleu pour toutes les actions. Le bouton de rendez-vous suit le visiteur du menu jusqu’à la fiche de chaque médecin.",
      en: "A light ground, friendly faces and a single blue for every action. The appointment button follows the visitor from the menu to each doctor’s card.",
    },
    features: [
      { title: { fr: "Prise de rendez-vous", en: "Appointments" }, text: { fr: "Un formulaire avec service, date et créneau souhaités.", en: "A form with the preferred department, date and time slot." } },
      { title: { fr: "Médecins", en: "Doctors" }, text: { fr: "Spécialité, expérience et formation sur chaque fiche.", en: "Specialty, experience and education on each card." } },
      { title: { fr: "Services médicaux", en: "Departments" }, text: { fr: "De la cardiologie à la pédiatrie, avec une image par service.", en: "From cardiology to pediatrics, with an image for each one." } },
      { title: { fr: "Infos patients", en: "Patient information" }, text: { fr: "Assurances, conseils santé et questions fréquentes.", en: "Insurance, health advice and common questions." } },
    ],
    hero: { src: "/projects/novacare-hero.webp", alt: { fr: "Accueil de NovaCare", en: "NovaCare home" } },
    shots: [
      { src: "/projects/novacare-doctors.webp", alt: { fr: "Équipe médicale de NovaCare", en: "NovaCare medical team" } },
      { src: "/projects/novacare-appointment.webp", alt: { fr: "Demande de rendez-vous chez NovaCare", en: "NovaCare appointment request" } },
    ],
    phone: { src: "/projects/novacare-phone.webp", alt: { fr: "NovaCare sur téléphone", en: "NovaCare on a phone" } },
    colors: ["#3c83f6", "#0f8a7d", "#0f172a", "#eff6ff", "#ffffff"],
    fonts: ["Inter"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "Zod"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Projects by slug, in the order given. */
export function pickProjects(slugs: string[]) {
  return slugs.flatMap((slug) => getProject(slug) ?? []);
}
