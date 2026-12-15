import { pageCopy } from "@/lib/catalog";
import { notFound } from "next/navigation";
import { services, serviceUrl } from "@/content/studio";
import { ServicePage } from "@/components/pages/ServicePage";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const { localize, t, metadata } = await pageCopy();
  const { summary, pitch } = localize(service);
  return metadata(
    serviceUrl(slug),
    t(service.name, service.name) + " — Emilia Lab",
    summary + " " + pitch,
    "/studio/" + slug + ".webp",
  );
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  return <ServicePage service={service} />;
}
