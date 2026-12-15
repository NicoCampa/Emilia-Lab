import { locales, localizedPath } from "@/content/locales";
import { type MetadataRoute } from "next";
import { lessons } from "@/content/lessons";
import { origin, services, serviceUrl, tools, toolUrl } from "@/content/studio";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/contatti",
    "/laboratorio",
    "/learn",
    "/playground",
    "/privacy",
    "/impressum",
    ...services.map((s) => serviceUrl(s.slug)),
    ...tools.map((t) => toolUrl(t.slug)),
    ...lessons.map((l) => "/learn/" + l.slug),
  ].flatMap((path) =>
    locales.map((locale) => ({ url: origin + localizedPath(path, locale) })),
  );
}
