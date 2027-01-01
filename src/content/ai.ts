import type { Text } from "@/lib/i18n";
import type { Example, ServiceIcon } from "./services";

/** The AI service has its own pages, under this address. */
export const aiPath = "/services/ai-automation";

export interface AiTopic {
  slug: string;
  icon: ServiceIcon;
  title: Text;
  short: Text;
  lead: Text;
  points: { title: Text; text: Text }[];
  example: Example;
}

export const aiTopics: AiTopic[] = [
  {
    slug: "llm-integration",
    icon: "llm",
    title: {
      fr: "Intégration d’API LLM",
      en: "LLM API integration",
    },
    short: {
      fr: "Les grands modèles de langage, reliés aux logiciels que vous utilisez déjà.",
      en: "The leading language models, connected to the software you already use.",
    },
    lead: {
      fr: "Pas besoin de tout reconstruire pour profiter de l’IA. On ajoute le bon modèle au bon endroit dans votre application, avec une interface que vos utilisateurs comprennent.",
      en: "You don’t need to rebuild everything to benefit from AI. We add the right model in the right place in your application, with an interface your users understand.",
    },
    points: [
      { title: { fr: "OpenAI", en: "OpenAI" }, text: { fr: "Les modèles GPT, avec la Responses API et l’appel d’outils.", en: "GPT models, with the Responses API and tool calling." } },
      { title: { fr: "Anthropic", en: "Anthropic" }, text: { fr: "Les modèles Claude et leur raisonnement avancé.", en: "Claude models and their advanced reasoning." } },
      { title: { fr: "Google Gemini", en: "Google Gemini" }, text: { fr: "Les modèles Gemini, qui travaillent aussi à partir d’images et de sons.", en: "Gemini models, which also work from images and sound." } },
      { title: { fr: "Réponses en temps réel", en: "Streamed responses" }, text: { fr: "Le texte s’affiche au fur et à mesure, sans écran d’attente.", en: "Text appears as it is written, with no waiting screen." } },
      { title: { fr: "Sorties structurées", en: "Structured outputs" }, text: { fr: "Des réponses en JSON, que votre logiciel peut utiliser directement.", en: "Answers in JSON that your software can use directly." } },
      { title: { fr: "Gestion des prompts", en: "Prompt management" }, text: { fr: "Des consignes écrites, testées et versionnées comme du code.", en: "Instructions written, tested and versioned like code." } },
      { title: { fr: "Fonctions IA sur mesure", en: "Custom AI features" }, text: { fr: "Résumer, traduire, classer ou rédiger, là où vos utilisateurs travaillent.", en: "Summarize, translate, sort or draft, right where your users work." } },
    ],
    example: {
      title: { fr: "Un exemple : votre support client", en: "An example: your customer support" },
      steps: [
        { title: { fr: "Un client écrit", en: "A customer writes" }, text: { fr: "Son message arrive dans votre outil de support habituel.", en: "Their message reaches your usual support tool." } },
        { title: { fr: "Le modèle trie", en: "The model sorts" }, text: { fr: "Il repère le sujet et l’urgence de la demande.", en: "It identifies the topic and how urgent the request is." } },
        { title: { fr: "Il propose", en: "It suggests" }, text: { fr: "Un brouillon de réponse s’affiche, dans le ton de votre marque.", en: "A draft reply appears, in your brand’s tone of voice." } },
        { title: { fr: "Vous envoyez", en: "You send" }, text: { fr: "Votre équipe relit, ajuste et répond.", en: "Your team reviews, adjusts and replies." } },
      ],
    },
  },
  {
    slug: "ai-agents",
    icon: "agent",
    title: {
      fr: "Agents IA et automatisation",
      en: "AI agents and automation",
    },
    short: {
      fr: "Des agents et des processus automatisés qui agissent dans vos outils.",
      en: "Agents and automated workflows that act in your tools.",
    },
    lead: {
      fr: "Un agent ne se contente pas de répondre : il consulte vos outils, prépare le travail et passe à l’étape suivante. Votre équipe garde la main sur les décisions importantes.",
      en: "An agent does more than answer: it checks your tools, prepares the work and moves on to the next step. Your team stays in charge of the decisions that matter.",
    },
    points: [
      { title: { fr: "Agents et systèmes multi-agents", en: "Agents and multi-agent systems" }, text: { fr: "Un agent pour une tâche, ou plusieurs qui se partagent le travail.", en: "One agent for one task, or several sharing the work." } },
      { title: { fr: "Automatisation de processus", en: "Workflow automation" }, text: { fr: "Les étapes répétitives s’enchaînent sans copier-coller.", en: "Repetitive steps follow one another without copy and paste." } },
      { title: { fr: "Appel de fonctions et outils", en: "Function calling and tools" }, text: { fr: "L’agent lit et met à jour vos données, avec les accès que vous lui donnez.", en: "The agent reads and updates your data, with the access you give it." } },
      { title: { fr: "Assistants conversationnels", en: "Conversational assistants" }, text: { fr: "Une interface de discussion pour vos clients ou votre équipe.", en: "A chat interface for your customers or your team." } },
      { title: { fr: "Connexion de services tiers", en: "Third-party integrations" }, text: { fr: "Messagerie, calendrier, CRM ou comptabilité, reliés par leurs API.", en: "Email, calendar, CRM or accounting, connected through their APIs." } },
      { title: { fr: "Lecture de documents", en: "Document processing" }, text: { fr: "Les informations utiles extraites de vos PDF, formulaires et contrats.", en: "Useful information extracted from your PDFs, forms and contracts." } },
      { title: { fr: "Rapports automatiques", en: "Automated reporting" }, text: { fr: "Vos chiffres rassemblés, analysés et résumés à intervalles réguliers.", en: "Your figures gathered, analyzed and summarized on a regular schedule." } },
      { title: { fr: "Validation humaine", en: "Human approval" }, text: { fr: "Une personne confirme avant chaque action sensible.", en: "Someone confirms before every sensitive action." } },
    ],
    example: {
      title: { fr: "Un exemple : une demande de devis", en: "An example: a quote request" },
      steps: [
        { title: { fr: "La demande arrive", en: "It comes in" }, text: { fr: "Un prospect remplit le formulaire de votre site.", en: "A prospect fills in the form on your website." } },
        { title: { fr: "L’agent prépare", en: "The agent prepares" }, text: { fr: "Il crée la fiche dans votre CRM et rédige un premier devis.", en: "It creates the record in your CRM and drafts a first quote." } },
        { title: { fr: "Vous validez", en: "You approve" }, text: { fr: "Vous vérifiez le prix et les conditions avant l’envoi.", en: "You check the price and the terms before it goes out." } },
        { title: { fr: "Le suivi continue", en: "Follow-up goes on" }, text: { fr: "Sans réponse, l’agent vous propose une relance.", en: "If there is no reply, the agent suggests a reminder." } },
      ],
    },
  },
  {
    slug: "advanced-ai",
    icon: "knowledge",
    title: {
      fr: "Solutions IA avancées",
      en: "Advanced AI solutions",
    },
    short: {
      fr: "Une IA qui s’appuie sur vos documents et sur votre métier.",
      en: "AI that draws on your documents and your line of work.",
    },
    lead: {
      fr: "Un modèle généraliste ne connaît ni vos procédures ni vos contrats. On le relie à vos contenus pour qu’il réponde à partir de vos sources, et on construit l’application autour.",
      en: "A general-purpose model knows nothing about your procedures or your contracts. We connect it to your content so it answers from your sources, and build the application around it.",
    },
    points: [
      { title: { fr: "Recherche augmentée (RAG)", en: "Retrieval-augmented generation (RAG)" }, text: { fr: "Le modèle cherche d’abord dans vos documents, puis rédige sa réponse.", en: "The model searches your documents first, then writes its answer." } },
      { title: { fr: "Assistants de connaissances", en: "Knowledge-base assistants" }, text: { fr: "Une question en langage courant, une réponse avec ses sources.", en: "A question in plain language, an answer with its sources." } },
      { title: { fr: "Recherche sémantique", en: "Semantic search" }, text: { fr: "Une base vectorielle qui retrouve une idée, même formulée autrement.", en: "A vector database that finds an idea, even when it is worded differently." } },
      { title: { fr: "Gestion documentaire", en: "Document management" }, text: { fr: "Des fichiers classés, résumés et faciles à retrouver.", en: "Files sorted, summarized and easy to find again." } },
      { title: { fr: "Contexte et conversations", en: "Context and conversations" }, text: { fr: "Un assistant qui garde le fil d’un échange à l’autre.", en: "An assistant that keeps track from one exchange to the next." } },
      { title: { fr: "Applications métier", en: "Business applications" }, text: { fr: "Un logiciel complet, conçu autour de votre activité et de l’IA.", en: "Complete software, designed around your business and AI." } },
    ],
    example: {
      title: { fr: "Un exemple : vos procédures internes", en: "An example: your internal procedures" },
      steps: [
        { title: { fr: "On pose la question", en: "Someone asks" }, text: { fr: "Un employé demande comment traiter un retour client.", en: "An employee asks how to handle a customer return." } },
        { title: { fr: "L’outil cherche", en: "The tool searches" }, text: { fr: "Il retrouve les passages utiles dans vos guides.", en: "It finds the relevant passages in your guides." } },
        { title: { fr: "Il répond", en: "It answers" }, text: { fr: "La réponse est courte et renvoie au document d’origine.", en: "The answer is short and links to the original document." } },
        { title: { fr: "Il sait s’arrêter", en: "It knows when to stop" }, text: { fr: "Conçu pour le dire quand vos documents ne contiennent pas la réponse.", en: "Designed to say so when your documents don’t hold the answer." } },
      ],
    },
  },
];

export function getAiTopic(slug: string) {
  return aiTopics.find((t) => t.slug === slug);
}
