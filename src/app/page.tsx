import { HomePage } from "@/components/pages/HomePage";
import { services, origin, serviceUrl } from "@/content/studio";
import { contactEmail, siteContent } from "@/content/site";

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...siteContent.it.meta,
    url: origin,
    locale: "it_IT",
    images: ["/studio/colli.webp"],
  },
};

export default function Page() {
  const studio = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Emilia Lab",
    url: origin,
    email: contactEmail,
    description: siteContent.it.meta.description,
    areaServed: "IT",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servizi",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.it.summary,
          url: origin + serviceUrl(service.slug),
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
