export const assistantTopics = {
  web: "Explain the websites, SEO and AI search visibility services.",
  automation: "Explain how Emilia Lab can automate enquiries, quotations and work in a CRM.",
  creative: "Explain the creative services for ad campaigns, including video and AI avatars.",
  decision: "Explain how Emilia Lab uses models to classify enquiries and support decisions.",
  training: "Explain the available AI training and the Academy.",
  pricing: "Give an overview of starting prices for the main Emilia Lab business services.",
};

export type AssistantTopic = keyof typeof assistantTopics;
export const assistantMessageLimit = 600;

export const assistantServiceSlugs: Record<AssistantTopic, string> = {
  web: "web",
  automation: "automazioni",
  creative: "creative",
  decision: "decisioni",
  training: "academy",
  pricing: "",
};

export function isAssistantTopic(value: unknown): value is AssistantTopic {
  return typeof value === "string" && Object.hasOwn(assistantTopics, value);
}
