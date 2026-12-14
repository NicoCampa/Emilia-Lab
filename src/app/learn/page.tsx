import type { Metadata } from "next";
import { LearnPage } from "@/components/pages/LearnPage";
export const metadata: Metadata = {
  title: "Academy e formazione AI — Emilia Lab",
  description:
    "Tre lezioni gratuite per capire il contesto, scegliere un modello e verificare le risposte. Impara l’AI con esperimenti guidati.",
};
export default function Page() {
  return <LearnPage />;
}
