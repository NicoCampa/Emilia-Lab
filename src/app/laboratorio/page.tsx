import { pageCopy } from "@/lib/catalog";
import { LabIndex } from "@/components/pages/LabIndex";
export async function generateMetadata() {
  const { content, t, metadata } = await pageCopy();
  return metadata(
    "/laboratorio",
    content.nav.lab + " — Emilia Lab",
    t(
      "Sei strumenti da provare. Esplora i progetti dimostrativi, controlla il tuo sito o stima quanto tempo puoi recuperare ogni mese.",
      "Six tools to try. Explore the concept projects, check your website or estimate how much time you could save each month.",
    ),
  );
}
export default function Page() {
  return <LabIndex />;
}
