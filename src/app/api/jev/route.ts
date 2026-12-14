import { readDemoInput } from "@/lib/demoRequests";
import { criteria, readDecision } from "@/lib/leads";

export async function POST(request: Request) {
  const apiKey = process.env.TYPESAFE_API_KEY;
  if (!apiKey) return Response.json({ error: "offline" }, { status: 503 });
  const input = await readDemoInput(request, 500);
  if (!input) return Response.json({ error: "input" }, { status: 400 });
  try {
    const result = await fetch("https://api.typesafe.ai/v1/systemone", {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(6500),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "jev-latest",
        state: input,
        questions: {
          intent: {
            type: "choice",
            instructions:
              "Classify this real estate enquiry by intent. If it is ambiguous choose review.",
            criteria,
          },
        },
      }),
    });
    if (!result.ok) throw Error("Unavailable");
    return Response.json(readDecision((await result.json()).answers?.intent));
  } catch {
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
