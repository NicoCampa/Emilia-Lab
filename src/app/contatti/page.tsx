import { ContactPage } from "@/components/pages/ContactPage";
export const metadata = {
  title: "Contatti — Emilia Lab",
  description:
    "Raccontami il tuo progetto. Richiedi una consulenza o un preventivo per i servizi di Emilia Lab.",
  alternates: { canonical: "/contatti" },
};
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
