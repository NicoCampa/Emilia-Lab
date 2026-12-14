import { test } from "node:test";
import assert from "node:assert/strict";
import { inspectPage, publicHomepage } from "../src/lib/visibility.ts";
import { localIntent, readDecision } from "../src/lib/leads.ts";
import { services, tools } from "../src/content/studio.ts";
import { readDemoInput } from "../src/lib/demoRequests.ts";

test("service links, demos and matching Italian and English options", () => {
  assert.equal(services.length, 4);
  assert.equal(new Set(tools.map((t) => t.slug)).size, 6);
  for (const service of services) {
    assert.ok(tools.some((t) => t.service === service.slug));
    assert.equal(service.it.packages.length, service.en.packages.length);
    assert.deepEqual(
      service.it.packages.map((p) => p[1].replace(/\D/g, "")),
      service.en.packages.map((p) => p[1].replace(/\D/g, "")),
    );
  }
  for (const tool of tools)
    assert.ok(services.some((s) => s.slug === tool.service));
});

test("lead examples and ambiguous enquiries", () => {
  assert.equal(localIntent("Vorrei comprare casa."), "buy");
  assert.equal(localIntent("Cerco un bilocale in affitto."), "rent");
  assert.equal(localIntent("I am selling my apartment."), "sell");
  assert.equal(localIntent("Vorrei comprare e vendere."), "review");
  assert.equal(localIntent("Non voglio vendere."), "review");
  assert.equal(localIntent("Che cosa comprende il progetto?"), "review");
});

test("uncertain Jev decisions require review, invalid responses throw", () => {
  assert.equal(
    readDecision({ choice: "rent", confidence: 0.79 }).intent,
    "review",
  );
  assert.equal(
    readDecision({ choice: "rent", confidence: 0.95 }).intent,
    "rent",
  );
  for (const value of [
    null,
    {},
    { choice: "other", confidence: 1 },
    { choice: "buy", confidence: -1 },
    { choice: "buy", confidence: 1.2 },
  ])
    assert.throws(() => readDecision(value));
});

test("visibility report only reads a public hostname and checks HTML signals", () => {
  assert.equal(
    publicHomepage("https://emilia-lab.vercel.app/contact?draft=private"),
    "emilia-lab.vercel.app",
  );
  for (const input of [
    "localhost",
    "127.0.0.1",
    "https://[::1]/",
    "https://user@example.com",
    "https://example.com:8080",
  ])
    assert.throws(() => publicHomepage(input));
  const html =
    '<html lang="it"><title>Emilia</title><meta name="description" content="Lab"><script type="application/ld+json">{"@type":"Organization"}</script><h1>Studio</h1><a href="/contatti">Ciao</a>';
  assert.ok(Object.values(inspectPage(html)).every(Boolean));
  assert.equal(inspectPage(html, "noindex").indexable, false);
  assert.equal(
    inspectPage('<meta name="robots" content="noindex, nofollow">').indexable,
    false,
  );
  assert.equal(
    inspectPage('<script type="application/ld+json">bad</script>').structured,
    false,
  );
});

test("public demos reject oversize, malformed and cross-site requests", async () => {
  const payload = JSON.stringify({ input: " hello " });
  const read = (site, limit = 20, body = payload) =>
    readDemoInput(
      new Request("https://example.com/api/demo", {
        method: "POST",
        headers: {
          "sec-fetch-site": site,
          "content-length": String(body.length),
          "content-type": "application/json",
        },
        body,
      }),
      limit,
    );
  assert.equal(await read("same-origin"), "hello");
  assert.equal(await read("same-origin", 3), null);
  assert.equal(await read("cross-site"), null);
  assert.equal(await read("same-origin", 20, "{"), null);
});
