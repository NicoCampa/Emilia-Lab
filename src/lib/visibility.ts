import { resolve4 } from "node:dns/promises";
import { get } from "node:https";
import ipaddr from "ipaddr.js";
import { Parser } from "htmlparser2";

export function publicHomepage(input: string) {
  const url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
  if (
    url.port ||
    url.username ||
    url.password ||
    !url.hostname.includes(".") ||
    url.hostname.length > 253 ||
    !/^[a-z0-9.-]+\.[a-z]{2,63}$/i.test(url.hostname)
  )
    throw Error("Invalid domain");
  return url.hostname;
}

export function inspectPage(html: string, robotsHeader = "") {
  const checks = {
    title: false,
    description: false,
    heading: false,
    language: false,
    structured: false,
    links: false,
    indexable: true,
  };
  let current = "";
  let robots = robotsHeader;
  const parser = new Parser({
    onopentag(name, attrs) {
      if (name === "title" || name === "h1") current = name;
      if (name === "html") checks.language = !!attrs.lang?.trim();
      if (name === "script" && attrs.type === "application/ld+json")
        current = "schema";
      if (
        name === "a" &&
        /^(https?:\/\/|\/[^/]|mailto:|tel:)/i.test(attrs.href ?? "")
      )
        checks.links = true;
      if (name === "meta") {
        const key = attrs.name?.toLowerCase();
        if (key === "description" && attrs.content?.trim())
          checks.description = true;
        if (key === "robots" || key === "googlebot")
          robots += " " + attrs.content;
      }
    },
    ontext(text) {
      if (!text.trim()) return;
      if (current === "h1") checks.heading = true;
      if (current === "title") checks.title = true;
      if (current === "schema") {
        try {
          const data = JSON.parse(text);
          checks.structured ||= [data]
            .flat()
            .some((node) => !!(node?.["@type"] || node?.["@graph"]));
        } catch {
          /* An invalid block is not evidence of valid structured data. */
        }
      }
    },
    onclosetag(name) {
      if (name === current || name === "script") current = "";
    },
  });
  parser.end(html);
  checks.indexable = !/\b(noindex|none)\b/i.test(robots);
  return checks;
}

type Check = ReturnType<typeof inspectPage>;
type Page = { redirect: string } | { checks: Check };

// Read only the public HTTPS homepage. Pin the validated address through TLS
// and revalidate each redirect, without forwarding cookies, paths or query data.
async function readHomepage(host: string, signal: AbortSignal): Promise<Page> {
  const [address] = await resolve4(host);
  if (!address || ipaddr.parse(address).range() !== "unicast" || signal.aborted)
    throw Error("Unavailable");
  return new Promise((resolve, reject) => {
    const req = get(
      {
        hostname: address,
        servername: host,
        agent: false,
        signal,
        headers: {
          Host: host,
          "User-Agent": "EmiliaLab-Visibility/1.0",
          Accept: "text/html",
          "Accept-Encoding": "identity",
        },
      },
      (res) => {
        res.on("error", reject);
        if (
          [301, 302, 303, 307, 308].includes(res.statusCode ?? 0) &&
          res.headers.location
        ) {
          resolve({ redirect: res.headers.location });
          res.destroy();
          return;
        }
        if (
          res.statusCode !== 200 ||
          !res.headers["content-type"]?.startsWith("text/html")
        ) {
          reject(Error("Unavailable"));
          res.destroy();
          return;
        }
        const chunks: Buffer[] = [];
        let size = 0;
        res.on("data", (chunk: Buffer) => {
          size += chunk.length;
          if (size > 1_500_000) {
            res.destroy(Error("Too large"));
            return;
          }
          chunks.push(chunk);
        });
        res.on("end", () => {
          try {
            resolve({
              checks: inspectPage(
                Buffer.concat(chunks).toString(),
                String(res.headers["x-robots-tag"] ?? ""),
              ),
            });
          } catch (err) {
            reject(err);
          }
        });
      },
    );
    req.on("error", reject);
  });
}
export async function audit(input: string) {
  const signal = AbortSignal.timeout(7000);
  let host = publicHomepage(input);
  for (let i = 0; i < 3; i++) {
    const result = await readHomepage(host, signal);
    if ("checks" in result) return { host, checks: result.checks };
    const next = new URL(result.redirect, `https://${host}/`);
    if (next.protocol !== "https:" || next.pathname !== "/" || next.search)
      break;
    host = publicHomepage(next.href);
  }
  throw Error("Unsupported redirect");
}
