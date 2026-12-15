const windows = new Map<string, { count: number; until: number }>();

// Limit public demos per server instance, including requests without proxy headers.
export async function readDemoBody(request: Request): Promise<unknown> {
  if (
    request.headers.get("content-type") !== "application/json" ||
    request.headers.get("sec-fetch-site") === "cross-site"
  )
    return null;
  const size = Number(request.headers.get("content-length"));
  if (!size || size > 4096) return null;
  const now = Date.now();
  for (const [client, window] of windows)
    if (window.until < now) windows.delete(client);
  const id =
    new URL(request.url).pathname +
    ":" +
    (request.headers.get("x-real-ip") || "local");
  const window = windows.get(id) ?? { count: 0, until: now + 60000 };
  if (windows.size >= 500 || window.count >= 12) return null;
  window.count++;
  windows.set(id, window);
  return request.json().catch(() => null);
}

export async function readDemoInput(
  request: Request,
  limit: number,
): Promise<string | null> {
  const body = await readDemoBody(request);
  const input = body && typeof body === "object" && "input" in body ? body.input : null;
  return typeof input === "string" && input.length <= limit
    ? input.trim()
    : null;
}
