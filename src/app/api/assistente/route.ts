import { assistantMessageLimit, isAssistantTopic } from "@/content/assistant";
import { isLocale } from "@/content/locales";
import { classifyAssistantMessage, readAssistantIntent } from "@/lib/assistantIntent";
import { answerStudioQuestion, assistantAvailable } from "@/lib/studioAssistant";
import { readDemoBody } from "@/lib/demoRequests";

export const maxDuration = 15;

export async function POST(request: Request) {
  if (!assistantAvailable()) {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  const locale = new URL(request.url).searchParams.get("lang");
  const body = await readDemoBody(request);
  if (!isLocale(locale) || !body || typeof body !== "object") {
    return Response.json({ error: "input" }, { status: 400 });
  }

  const topic = "topic" in body ? body.topic : "input" in body ? body.input : null;
  const message = "message" in body && typeof body.message === "string" ? body.message.trim() : "";
  if (!isAssistantTopic(topic) && (!message || message.length > assistantMessageLimit)) {
    return Response.json({ error: "input" }, { status: 400 });
  }

  const previous = "context" in body ? readAssistantIntent(body.context) : null;
  const intent = isAssistantTopic(topic)
    ? { topics: [topic], aspects: [], detail: "general" as const, pricing: topic === "pricing" }
    : classifyAssistantMessage(message, previous);
  const headers = { "Cache-Control": "no-store" };
  if (!intent) {
    return Response.json({ clarify: true }, { headers });
  }

  try {
    const answer = await answerStudioQuestion(intent, locale);
    return Response.json({ answer, context: intent }, { headers });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503, headers });
  }
}
