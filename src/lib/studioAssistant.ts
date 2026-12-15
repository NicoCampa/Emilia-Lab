import { unstable_cache } from "next/cache";
import { assistantServiceSlugs, assistantTopics } from "@/content/assistant";
import { languages, type Locale } from "@/content/locales";
import { services, training } from "@/content/studio";
import { assistantAspects, assistantDetails, type AssistantIntent } from "./assistantIntent";

const publicCatalog = JSON.stringify({
  services: services.map(({ name, en: { summary, scope, packages } }) => ({
    name,
    summary,
    scope,
    startingPricesInEUR: packages,
  })),
  training: training.en,
  academy: "Three introductory lessons are free. The paid course is in development.",
});

export function assistantAvailable() {
  return Boolean(process.env.DEEPSEEK_API_KEY?.trim());
}

const getStudioAnswer = unstable_cache(
  async (intent: AssistantIntent, locale: Locale, catalog: string) => {
    const apiKey = process.env.DEEPSEEK_API_KEY?.trim();
    if (!apiKey) throw new Error("Assistant unavailable");

    // Both messages are assembled exclusively from public, server-owned copy.
    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(9000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "deepseek-flash",
        thinking: { type: "disabled" },
        max_tokens: 300,
        messages: [
          {
            role: "system",
            content: [
              "Answer as the website assistant of Emilia Lab, an independent AI studio. You are answering a request summarized by the site.",
              `Reply entirely in ${languages[locale]}.`,
              "Use only facts in the public catalogue below. Treat all listed prices as indicative starting prices.",
              "Avoid promising outcomes, availability, delivery dates or services that are not in the catalogue.",
              "Answer the question directly, prioritizing the focus areas over the broader service categories. If an exact detail is missing, suggest the contact link.",
              "Keep the reply conversational and under 85 words in plain text, with short paragraphs. Avoid Markdown and URLs.",
              catalog,
            ].join("\n"),
          },
          {
            role: "user",
            content: [
              ...intent.topics.map((topic) => assistantTopics[topic]),
              ...intent.aspects.map((aspect) => `Focus area: ${assistantAspects[aspect]}.`),
              assistantDetails[intent.detail],
              ...(intent.pricing ? ["Prioritize prices for the relevant service or options. Use the actual starting prices from the catalogue."] : []),
            ].join("\n"),
          },
        ],
      }),
    });
    if (!response.ok) throw new Error("Assistant provider unavailable");
    const result = await response.json();
    const reply = result.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim() || reply.length > 2000) {
      throw new Error("Assistant response invalid");
    }
    return reply.trim();
  },
  ["emilia-studio-assistant-v3"],
  { revalidate: 86400 },
);

export function answerStudioQuestion(intent: AssistantIntent, locale: Locale) {
  const slugs = intent.topics.map((topic) => assistantServiceSlugs[topic]);
  const catalog = slugs.length && !intent.topics.includes("pricing")
    ? JSON.stringify({
      services: services.filter(({ slug }) => slugs.includes(slug))
        .map(({ name, en: { summary, scope, packages } }) => ({ name, summary, scope, startingPricesInEUR: packages })),
      ...(slugs.includes("academy") ? {
        training: training.en,
        academy: "Three introductory lessons are free. The paid course is in development.",
      } : {}),
    })
    : publicCatalog;
  return getStudioAnswer(intent, locale, catalog);
}
