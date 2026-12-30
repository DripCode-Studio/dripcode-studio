import type { Text } from "@/lib/i18n";

/** A paragraph, or a list of points. Links are written [label](url). */
type Block = Text | Text[];

export interface LegalPage {
  slug: string;
  title: Text;
  description: Text;
  sections: { title: Text; body: Block[] }[];
}

/** Date of the last change, shown at the top of each page. */
export const legalUpdated = "2026-12-30";

export const legalPages: LegalPage[] = [
  {
    slug: "legal-notice",
    title: { fr: "Mentions légales", en: "Legal notice" },
    description: { fr: "Qui publie ce site, où il est hébergé et à qui appartiennent les contenus.", en: "Who publishes this website, where it is hosted and who owns the content." },
    sections: [
      {
        title: { fr: "Éditeur du site", en: "Publisher" },
        body: [
          { fr: "Ce site est publié par DripCode Studio, un studio de création et de développement fondé par deux associés établis au Canada et en Belgique. L’activité se fait principalement à distance.", en: "This website is published by DripCode Studio, a design and development studio founded by two partners based in Canada and Belgium. The studio works mainly remotely." },
          { fr: "L’immatriculation de l’entreprise n’est pas encore faite. Cette page sera complétée avec son numéro et son adresse dès qu’ils existeront.", en: "The company is not registered yet. Its number and address will be added to this page as soon as they exist." },
          { fr: "Contact : [dripcodestudio@gmail.com](mailto:dripcodestudio@gmail.com)", en: "Contact: [dripcodestudio@gmail.com](mailto:dripcodestudio@gmail.com)" },
        ],
      },
      {
        title: { fr: "Hébergement", en: "Hosting" },
        body: [
          { fr: "Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis. [vercel.com](https://vercel.com)", en: "The website is hosted by Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, United States. [vercel.com](https://vercel.com)" },
        ],
      },
      {
        title: { fr: "Propriété intellectuelle", en: "Intellectual property" },
        body: [
          { fr: "Les textes, le logo, les visuels et le code de ce site appartiennent à DripCode Studio, sauf mention contraire. Toute reproduction demande notre accord écrit.", en: "The texts, logo, visuals and code of this website belong to DripCode Studio unless stated otherwise. Any reproduction requires our written consent." },
          { fr: "Les marques, noms et images des projets présentés appartiennent à leurs propriétaires respectifs.", en: "The trademarks, names and images of the projects shown belong to their respective owners." },
        ],
      },
      {
        title: { fr: "Liens externes", en: "External links" },
        body: [
          { fr: "Ce site contient des liens vers d’autres sites. Nous ne contrôlons pas leur contenu et n’en sommes pas responsables.", en: "This website links to other websites. We do not control their content and are not responsible for it." },
        ],
      },
      {
        title: { fr: "Signaler un problème", en: "Report a problem" },
        body: [
          { fr: "Une erreur, un contenu qui vous appartient ou un problème d’accessibilité ? Écrivez-nous et nous corrigerons la page.", en: "A mistake, content that belongs to you or an accessibility problem? Write to us and we will correct the page." },
        ],
      },
    ],
  },
  {
    slug: "privacy",
    title: { fr: "Politique de confidentialité", en: "Privacy policy" },
    description: { fr: "Les données que nous recevons, pourquoi, et comment exercer vos droits.", en: "The data we receive, why we need it and how to use your rights." },
    sections: [
      {
        title: { fr: "Responsable du traitement", en: "Who is responsible" },
        body: [
          { fr: "DripCode Studio est responsable des données décrites ici. Pour toute question, écrivez à [dripcodestudio@gmail.com](mailto:dripcodestudio@gmail.com).", en: "DripCode Studio is responsible for the data described here. For any question, write to [dripcodestudio@gmail.com](mailto:dripcodestudio@gmail.com)." },
        ],
      },
      {
        title: { fr: "Les données que nous recevons", en: "The data we receive" },
        body: [
          [
            { fr: "Quand vous nous écrivez : votre nom, votre adresse e-mail et le contenu du message. Le formulaire du site ouvre votre messagerie et n’enregistre rien.", en: "When you write to us: your name, your email address and the content of the message. The form on this website opens your email app and stores nothing." },
            { fr: "Quand vous prenez rendez-vous : les informations saisies dans Calendly ou Cal.com, comme votre nom, votre e-mail et l’heure choisie.", en: "When you book a meeting: the details entered in Calendly or Cal.com, such as your name, your email and the chosen time." },
            { fr: "Quand vous acceptez la mesure d’audience : les pages vues, le pays, le type d’appareil et le site d’où vous venez.", en: "When you accept audience measurement: pages viewed, country, type of device and the website you came from." },
            { fr: "Quand vous visitez le site : des données techniques, comme votre adresse IP, traitées par notre hébergeur pour afficher et protéger les pages.", en: "When you visit the website: technical data, such as your IP address, processed by our host to display and protect the pages." },
          ],
        ],
      },
      {
        title: { fr: "Pourquoi nous les utilisons", en: "Why we use it" },
        body: [
          [
            { fr: "Répondre à vos demandes et préparer un devis (mesures avant un contrat).", en: "To answer your requests and prepare a quote (steps before a contract)." },
            { fr: "Réaliser et facturer un projet (exécution du contrat et obligations légales).", en: "To deliver and invoice a project (performance of the contract and legal obligations)." },
            { fr: "Comprendre comment le site est utilisé (votre consentement).", en: "To understand how the website is used (your consent)." },
            { fr: "Garder le site disponible et sûr (notre intérêt légitime).", en: "To keep the website available and safe (our legitimate interest)." },
          ],
          { fr: "Nous ne vendons pas vos données et nous ne les utilisons pas pour de la publicité.", en: "We do not sell your data and we do not use it for advertising." },
        ],
      },
      {
        title: { fr: "Avec qui elles sont partagées", en: "Who it is shared with" },
        body: [
          { fr: "Seulement avec les services dont nous avons besoin pour travailler :", en: "Only with the services we need to work:" },
          [
            { fr: "Vercel, pour l’hébergement et la mesure d’audience ;", en: "Vercel, for hosting and audience measurement;" },
            { fr: "Google, pour notre messagerie et les vidéos YouTube ;", en: "Google, for our email and YouTube videos;" },
            { fr: "Calendly et Cal.com, pour les rendez-vous.", en: "Calendly and Cal.com, for meetings." },
          ],
          { fr: "Certains de ces services sont établis hors de l’Union européenne, notamment aux États-Unis. Ils encadrent ces transferts dans leurs propres conditions.", en: "Some of these services are based outside the European Union, notably in the United States. They cover these transfers in their own terms." },
        ],
      },
      {
        title: { fr: "Combien de temps nous les gardons", en: "How long we keep it" },
        body: [
          [
            { fr: "Demandes sans suite : trois ans au plus après le dernier échange.", en: "Requests that go no further: three years at most after our last exchange." },
            { fr: "Projets : pendant la collaboration, puis le temps exigé par la loi pour les documents comptables.", en: "Projects: during the work, then for as long as the law requires for accounting documents." },
            { fr: "Choix de cookies : six mois.", en: "Cookie choices: six months." },
          ],
        ],
      },
      {
        title: { fr: "Vos droits", en: "Your rights" },
        body: [
          { fr: "Vous pouvez demander à voir vos données, les corriger, les supprimer, les recevoir dans un format lisible, limiter leur utilisation ou vous y opposer. Vous pouvez aussi retirer votre consentement à tout moment.", en: "You can ask to see your data, correct it, delete it, receive it in a readable format, limit its use or object to it. You can also withdraw your consent at any time." },
          { fr: "Écrivez-nous et nous répondrons dans un délai d’un mois. Si la réponse ne vous convient pas, vous pouvez contacter l’autorité de votre pays, par exemple l’[Autorité de protection des données](https://www.autoriteprotectiondonnees.be) en Belgique, la [CNIL](https://www.cnil.fr) en France ou le [Commissariat à la protection de la vie privée](https://www.priv.gc.ca) au Canada.", en: "Write to us and we will answer within one month. If the answer does not satisfy you, you can contact the authority in your country, for example the [Data Protection Authority](https://www.dataprotectionauthority.be) in Belgium, the [CNIL](https://www.cnil.fr) in France or the [Office of the Privacy Commissioner](https://www.priv.gc.ca) in Canada." },
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: { fr: "Politique de cookies", en: "Cookie policy" },
    description: { fr: "Les cookies utilisés sur ce site et comment changer vos choix.", en: "The cookies used on this website and how to change your choices." },
    sections: [
      {
        title: { fr: "Qu’est-ce qu’un cookie ?", en: "What is a cookie?" },
        body: [
          { fr: "Un petit fichier déposé par un site dans votre navigateur pour retenir une information, comme votre langue.", en: "A small file a website places in your browser to remember something, such as your language." },
        ],
      },
      {
        title: { fr: "Cookies nécessaires", en: "Necessary cookies" },
        body: [
          { fr: "Toujours actifs, ils ne servent pas à vous suivre.", en: "Always on. They are not used to track you." },
          [
            { fr: "dcs_lang : retient la langue choisie, pendant un an.", en: "dcs_lang: remembers the chosen language, for one year." },
            { fr: "dcs_consent : retient vos choix de cookies, pendant six mois.", en: "dcs_consent: remembers your cookie choices, for six months." },
          ],
        ],
      },
      {
        title: { fr: "Mesure d’audience", en: "Audience measurement" },
        body: [
          { fr: "Vercel Analytics nous montre quelles pages sont lues. Il n’est chargé que si vous l’acceptez.", en: "Vercel Analytics shows us which pages are read. It is only loaded if you accept it." },
        ],
      },
      {
        title: { fr: "Contenus externes", en: "External content" },
        body: [
          { fr: "Les vidéos YouTube et les calendriers Calendly et Cal.com viennent d’autres services, qui peuvent déposer leurs propres cookies. Rien ne se charge avant votre accord. Sans lui, vous pouvez toujours ouvrir ces contenus sur leur site d’origine.", en: "YouTube videos and the Calendly and Cal.com calendars come from other services, which may set their own cookies. Nothing loads before you agree. Without your consent, you can still open this content on its original website." },
          [
            { fr: "[Règles de confidentialité de Google](https://policies.google.com/privacy)", en: "[Google privacy policy](https://policies.google.com/privacy)" },
            { fr: "[Politique de confidentialité de Calendly](https://calendly.com/legal/privacy-notice)", en: "[Calendly privacy notice](https://calendly.com/legal/privacy-notice)" },
            { fr: "[Politique de confidentialité de Cal.com](https://cal.com/privacy)", en: "[Cal.com privacy policy](https://cal.com/privacy)" },
          ],
        ],
      },
      {
        title: { fr: "Changer vos choix", en: "Change your choices" },
        body: [
          { fr: "Le bouton « Gérer les cookies » en bas de chaque page rouvre la fenêtre de choix. Vous pouvez aussi supprimer les cookies dans les réglages de votre navigateur.", en: "The “Manage cookies” button at the bottom of every page reopens the choices. You can also delete cookies in your browser settings." },
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: { fr: "Conditions de service", en: "Terms of service" },
    description: { fr: "Le cadre général de nos projets, du devis à la livraison.", en: "The general framework of our projects, from quote to delivery." },
    sections: [
      {
        title: { fr: "À quoi servent ces conditions", en: "What these terms cover" },
        body: [
          { fr: "Elles décrivent la façon dont DripCode Studio travaille avec ses clients. Le devis signé précise chaque projet et passe avant cette page en cas de différence.", en: "They describe how DripCode Studio works with its clients. The signed quote sets out each project and takes priority over this page if they differ." },
        ],
      },
      {
        title: { fr: "Devis et commande", en: "Quote and order" },
        body: [
          { fr: "Chaque projet commence par un devis écrit avec les livrables, le prix, le calendrier et la durée de validité de l’offre. Le travail démarre une fois le devis accepté par écrit.", en: "Every project starts with a written quote stating the deliverables, the price, the schedule and how long the offer is valid. Work begins once the quote has been accepted in writing." },
        ],
      },
      {
        title: { fr: "Paiement", en: "Payment" },
        body: [
          { fr: "Les échéances et les moyens de paiement figurent dans le devis. Un retard de paiement peut suspendre le projet.", en: "Payment dates and methods are stated in the quote. Late payment may put the project on hold." },
        ],
      },
      {
        title: { fr: "Votre rôle", en: "Your part" },
        body: [
          { fr: "Vous nous transmettez à temps les textes, les images et les accès nécessaires, et vous confirmez que vous avez le droit de les utiliser. Un retard dans ces éléments peut décaler la livraison.", en: "You send us the texts, images and access we need on time, and confirm that you have the right to use them. Delays in these items may move the delivery date." },
        ],
      },
      {
        title: { fr: "Révisions et validation", en: "Revisions and approval" },
        body: [
          { fr: "Le nombre de révisions est indiqué dans le devis. Une demande qui sort du périmètre prévu fait l’objet d’un devis complémentaire.", en: "The number of revisions is stated in the quote. A request outside the agreed scope is quoted separately." },
        ],
      },
      {
        title: { fr: "Propriété du travail", en: "Ownership of the work" },
        body: [
          { fr: "Les livrables finaux vous appartiennent après paiement complet. Les pistes non retenues, nos outils et les composants réutilisables restent la propriété du studio. Les polices, images et logiciels tiers gardent leur propre licence.", en: "The final deliverables are yours once paid in full. Unused proposals, our tools and reusable components remain the property of the studio. Third-party fonts, images and software keep their own license." },
          { fr: "Sauf demande contraire de votre part, nous pouvons présenter le projet dans notre portfolio.", en: "Unless you ask us not to, we may show the project in our portfolio." },
        ],
      },
      {
        title: { fr: "Confidentialité", en: "Confidentiality" },
        body: [
          { fr: "Nous gardons privées les informations que vous nous confiez et ne les utilisons que pour votre projet.", en: "We keep the information you share with us private and use it only for your project." },
        ],
      },
      {
        title: { fr: "Responsabilité", en: "Liability" },
        body: [
          { fr: "Nous travaillons avec soin, sans garantir un résultat commercial précis. Nous ne répondons pas des pannes de services tiers, comme l’hébergement ou les outils de paiement. Rien ici ne limite les droits que la loi vous garantit.", en: "We work with care but do not guarantee a specific business result. We are not responsible for outages of third-party services such as hosting or payment tools. Nothing here limits the rights the law guarantees you." },
        ],
      },
      {
        title: { fr: "Arrêt du projet", en: "Ending a project" },
        body: [
          { fr: "Chaque partie peut arrêter le projet par écrit. Le travail déjà réalisé est alors facturé et remis au client.", en: "Either party may end the project in writing. Work already done is then invoiced and handed over to the client." },
        ],
      },
      {
        title: { fr: "Désaccord", en: "Disagreements" },
        body: [
          { fr: "Nous cherchons d’abord une solution à l’amiable. Le droit applicable et le tribunal compétent sont indiqués dans le devis.", en: "We first look for a friendly solution. The applicable law and the competent court are stated in the quote." },
        ],
      },
    ],
  },
];

export function getLegalPage(slug: string) {
  return legalPages.find((p) => p.slug === slug);
}
