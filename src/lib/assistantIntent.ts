import { assistantTopics, isAssistantTopic, type AssistantTopic } from "@/content/assistant";

const topics = Object.keys(assistantTopics) as AssistantTopic[];

const topicPatterns: Record<AssistantTopic, RegExp> = {
  web: /\b(?:sit[oi]|pag(?:in[ae]|es?)|website\w*|web|seiten?|webseiten?|internetseiten?|shop\w*|(?:e[ -]?)commerce|seo|geo|google|visibil\w*|recherche ia|busqueda ia|ki[ -]suche|ai search|landing)\b/,
  automation: /\b(?:automati\w*|automatiz\w*|automation\w*|automatis\w*|workflow\w*|chatbot\w*|assistente|assistant\w*|assistent\w*|whats ?app|email\w*|e-mail\w*|crm|fattur\w*|factur\w*|rechnung\w*|preventiv\w*|devis|cotiz\w*|presupuest\w*|quotations?|quotes?|dokument\w*|document\w*|pdf\w*|kalender\w*|gestional\w*|bookings?)\b/,
  creative: /\b(?:avat\w*|ugc|foto\w*|photo\w*|bilder\w*|immagin\w*|imag\w*|kreativ\w*|campagn\w*|campan\w*|kampagn\w*|campaign\w*|meta|ads|publicidad|publicit\w*|anzeig\w*|werbung|marketing|videos?|reels?|creativ\w*|contenut\w*|content\w*|contenid\w*|doppiagg\w*|subtit\w*|sottotitol\w*|voiceover\w*)\b/,
  decision: /\b(?:jev|decision\w*|entscheid\w*|classif\w*|klassif\w*|lead\w*|modello|modelli|models?|modell\w*|modele\w*|modelos?|concorren\w*|concurren\w*|wettbewerb\w*|qualific\w*|white[ -]label|competitor\w*|smista\w*)\b/,
  training: /\b(?:academy|accadem\w*|corsi|corso|cours(?:e\w*)?|cursos?|kurs\w*|consulen\w*|consult\w*|formazion\w*|formacion\w*|formation\w*|workshop\w*|taller\w*|train\w*|schulung\w*|weiterbildung\w*|impar\w*|aprender|learn\w*|lernen|apprendre)\b/,
  pricing: /\b(?:prezz\w*|pric\w*|preis\w*|prix|preci\w*|cost\w*|cout\w*|cuesta\w*|kost\w*|tarif\w*|quanto si spende|quanto viene|how much|budget\w*|abonnement\w*|monatlich\w*|mensuel\w*|monthly|mensil\w*|piani|plans|paket\w*|pacchett\w*)\b/,
};

const detailPatterns = {
  comparison: /\b(?:differen\w*|different\w*|distint\w*|unterschied\w*|compar\w*|confront\w*|versus|vs|vergleic\w*|meglio|best|better|mejor|mieux|besser|quale scegliere|which one|welch\w*)\b/,
  timeline: /\b(?:quanto tempo|quanti giorn\w*|quante settiman\w*|tempistic\w*|how long|timelin\w*|plazos?|cuanto tarda|temps|delais?|combien de jours|wie lange|wie schnell|dauert|dauer|lieferzeit)\b/,
  contact: /\b(?:contatt\w*|get in touch|contact\w*|kontakt\w*|hablar con|parler a|scrivere a|sprech\w*|preventivo personalizzato|custom quote)\b/,
  examples: /\b(?:esemp\w*|exampl\w*|ejempl\w*|beispiel\w*|cas[oi] d'uso|use cases?|cas d'usage)\b/,
  scope: /\b(?:includ\w*|inclus\w*|inclu\w*|comprend\w*|deliverab\w*|enthalt\w*|umfang|details?|dettagli\w*|e come|comment|erzahl\w*|explic\w*)\b/,
  overview: /\b(?:servizi|offrite|cosa fa(?:te|i)|services|ofrece\w*|servicios|angebot\w*|leistungen|anbiete\w*|ai solutions)\b/,
};

const aspectPatterns = {
  discovery: /\b(?:seo|geo|audit|visibil\w*|ai search|ki[ -]suche|busqueda ia|recherche ia|google|posizion\w*|ranking)\b/,
  storefront: /\b(?:(?:e[ -]?)commerce|shop\w*|negozi\w*|boutique\w*|tienda\w*|landing|vetrin\w*)\b/,
  chatbot: /\b(?:chatbot\w*|assistente|assistant\w*|assistent\w*|whats ?app|prenot\w*|bookings?|reserv\w*)\b/,
  quotations: /\b(?:preventiv\w*|devis|cotiz\w*|presupuest\w*|quotes?|quotations?|crm)\b/,
  documents: /\b(?:document\w*|dokument\w*|pdf\w*|fattur\w*|factur\w*|invoice\w*|rechnung\w*)\b/,
  avatars: /\b(?:avat\w*|virtual present\w*|presentator\w*)\b/,
  video: /\b(?:ugc|videos?|reels?)\b/,
  ads: /\b(?:meta|ads|campagn\w*|campan\w*|kampagn\w*|campaign\w*|werbung|publicidad|publicit\w*)\b/,
  imagery: /\b(?:foto\w*|photo\w*|immagin\w*|imag\w*|bilder\w*)\b/,
  leads: /\b(?:lead\w*|qualific\w*|classif\w*|klassif\w*|jev|smista\w*)\b/,
  academy: /\b(?:academy|accadem\w*|cors[oi]|cours(?:e\w*)?|cursos?|kurs\w*)\b/,
  workshop: /\b(?:workshop\w*|taller\w*|train\w*|formazion\w*|formation\w*|formacion\w*|schulung\w*|weiterbildung\w*)\b/,
};

export const assistantDetails = {
  comparison: "Compare the relevant options, including the trade-offs supported by the catalogue.",
  timeline: "They are asking when the work can be delivered. Discuss the relevant scope and explain that delivery dates need a brief and confirmation.",
  contact: "They want to contact Emilia Lab or get a tailored quote. Direct them to the chat's contact link.",
  examples: "Give a concrete hypothetical use case supported by the catalogue.",
  scope: "Explain what is included and how the work is delivered.",
  overview: "Give a short overview of the studio's services.",
  general: "Explain the relevant options and next step.",
} as const;

export const assistantAspects = {
  discovery: "Search visibility audits, local SEO and GEO",
  storefront: "Online shops, new websites and landing pages",
  chatbot: "Website and WhatsApp assistants and bookings",
  quotations: "Quotations and CRM workflows",
  documents: "Documents, PDF search and invoices",
  avatars: "Clearly disclosed AI avatars",
  video: "UGC-style videos and Reels",
  ads: "Ad campaigns and Meta creative",
  imagery: "Product photography and generated imagery",
  leads: "Lead classification and decision models",
  academy: "Academy and courses",
  workshop: "Workshops and company training",
} as const;

type Detail = keyof typeof assistantDetails;
type Aspect = keyof typeof assistantAspects;

export type AssistantIntent = {
  topics: AssistantTopic[];
  aspects: Aspect[];
  detail: Detail;
  pricing: boolean;
};

export function readAssistantIntent(value: unknown): AssistantIntent | null {
  if (
    !value || typeof value !== "object" ||
    !("topics" in value) || !Array.isArray(value.topics) ||
    value.topics.length > 3 || !value.topics.every(isAssistantTopic) ||
    !("aspects" in value) || !Array.isArray(value.aspects) ||
    value.aspects.length > 3 ||
    !value.aspects.every((aspect) => typeof aspect === "string" && Object.hasOwn(assistantAspects, aspect)) ||
    !("detail" in value) || typeof value.detail !== "string" ||
    !Object.hasOwn(assistantDetails, value.detail) ||
    !("pricing" in value) || typeof value.pricing !== "boolean"
  ) return null;

  const { topics: contextTopics, aspects } = value;
  return {
    topics: topics.filter((topic) => contextTopics.includes(topic)),
    aspects: (Object.keys(assistantAspects) as Aspect[]).filter((aspect) => aspects.includes(aspect)),
    detail: value.detail as Detail,
    pricing: value.pricing,
  };
}

export function classifyAssistantMessage(
  message: string,
  previous: AssistantIntent | null,
): AssistantIntent | null {
  const text = message.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  const explicitTopics = topics.filter((topic) => topic !== "pricing" && topicPatterns[topic].test(text)).slice(0, 3);
  const aspects = (Object.keys(aspectPatterns) as Aspect[]).filter((aspect) => aspectPatterns[aspect].test(text)).slice(0, 3);
  const detail = (Object.keys(detailPatterns) as (keyof typeof detailPatterns)[]).find((key) => detailPatterns[key].test(text)) ?? "general";
  const pricing = topicPatterns.pricing.test(text) ||
    /^(?:e |et |y |and |und )?(?:quanto|combien|cuanto|how much|wie viel)\W*$/.test(text);
  const continuation = detail !== "general" || pricing ||
    /\b(?:puoi|posso|anche|quest[oaie]|quell[oaie]|oppure|could|can|you|also|that|it|about|tell me more|what about|and|et|cela|aussi|eso|tambien|y|das|auch|und|was ist)\b/.test(text);
  if (!explicitTopics.length && !aspects.length && !pricing && detail === "general" && !(previous && continuation)) return null;

  return {
    topics: explicitTopics.length ? explicitTopics : detail === "overview" ? [] : previous?.topics.filter((topic) => topic !== "pricing") ?? [],
    aspects: aspects.length ? aspects : !explicitTopics.length && detail !== "overview" ? previous?.aspects ?? [] : [],
    detail,
    pricing,
  };
}
