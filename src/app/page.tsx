import type { Viewport } from "next";
import { localizedPath } from "@/content/locales";
import { pageCopy } from "@/lib/catalog";
import { HomePage } from "@/components/pages/HomePage";
import { services, origin, serviceUrl } from "@/content/studio";
import { contactEmail } from "@/content/site";

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#073d73",
};

export async function generateMetadata() {
  const { content, metadata } = await pageCopy();
  return metadata("/", content.meta.title, content.meta.description);
}
export default async function Page() {
  const { locale, content, localize, t } = await pageCopy();
  const studio = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Emilia Lab",
    logo: origin + "/brand/bee.png",
    url: origin + localizedPath("/", locale),
    email: contactEmail,
    description: content.meta.description,
    areaServed: "IT",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: content.nav.services,
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: t(service.name, service.name),
          description: localize(service).summary,
          url: origin + localizedPath(serviceUrl(service.slug), locale),
        },
      })),
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(studio).replace(/</g, "\\u003c"),
        }}
      />
      <HomePage />
    </>
  );
}
