import { pageCopy } from "@/lib/catalog";
import { ContactPage } from "@/components/pages/ContactPage";
export async function generateMetadata() {
  const { content, t, metadata } = await pageCopy();
  return metadata(
    "/contatti",
    content.footer.contact + " — Emilia Lab",
    t(
      "Sono Nicolò, il freelance dietro Emilia Lab. Raccontami cosa vorresti fare, quali strumenti usi e quando vorresti partire.",
      "I’m Nicolò, the freelancer behind Emilia Lab. Tell me what you have in mind, what tools you use and when you’d like to start.",
    ),
  );
}
type Query = { servizio?: string; opzione?: string };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const { servizio, opzione } = await searchParams;
  return (
    <ContactPage
      key={JSON.stringify([servizio, opzione])}
      initial={servizio}
      option={Number(opzione)}
    />
  );
}
