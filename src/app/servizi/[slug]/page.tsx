import { notFound } from "next/navigation";
import { services, serviceUrl } from "@/content/studio";
import { ServicePage } from "@/components/pages/ServicePage";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const title = service.name + " — Emilia Lab";
  const description = service.it.summary + " " + service.it.pitch;
  const url = serviceUrl(slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { url, title, description, images: [`/studio/${slug}.webp`] },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  return <ServicePage service={service} />;
}
