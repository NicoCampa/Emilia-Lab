import { isAssistantTopic } from "@/content/assistant";
import { isLocale } from "@/content/locales";
import { answerStudioQuestion, assistantAvailable } from "@/lib/studioAssistant";
import { readDemoInput } from "@/lib/demoRequests";

export const maxDuration = 15;

export async function POST(request: Request) {
  if (!assistantAvailable()) {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  const locale = new URL(request.url).searchParams.get("lang");
  const topic = await readDemoInput(request, 32);
  if (!isLocale(locale) || !isAssistantTopic(topic)) {
    return Response.json({ error: "input" }, { status: 400 });
  }

  try {
    const answer = await answerStudioQuestion(topic, locale);
    return Response.json({ answer }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
