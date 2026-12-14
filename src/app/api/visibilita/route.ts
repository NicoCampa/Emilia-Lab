import { readDemoInput } from "@/lib/demoRequests";
import { audit } from "@/lib/visibility";

export async function POST(request: Request) {
  const input = await readDemoInput(request, 255);
  if (!input) return Response.json({ error: "input" }, { status: 400 });
  try {
    return Response.json(await audit(input));
  } catch {
    return Response.json({ error: "unavailable" }, { status: 422 });
  }
}
