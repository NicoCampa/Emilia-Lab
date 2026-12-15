import { unstable_cache } from "next/cache";
import { assistantTopics, type AssistantTopic } from "@/content/assistant";
import { languages, type Locale } from "@/content/locales";
import { services, training } from "@/content/studio";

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
  async (topic: AssistantTopic, locale: Locale, catalog: string) => {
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
              "Answer as the website assistant of Emilia Lab, an independent AI studio.",
              `Reply entirely in ${languages[locale]}.`,
              "Use only facts in the public catalogue below. Treat all listed prices as indicative starting prices.",
              "Avoid promising outcomes, availability or services that are not in the catalogue.",
              "Write at most 110 words in plain text, with short paragraphs. Avoid Markdown and URLs.",
              catalog,
            ].join("\n"),
          },
          { role: "user", content: assistantTopics[topic] },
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
  ["emilia-studio-deepseek-flash-v1"],
  { revalidate: 86400 },
);

export function answerStudioQuestion(topic: AssistantTopic, locale: Locale) {
  return getStudioAnswer(topic, locale, publicCatalog);
}
