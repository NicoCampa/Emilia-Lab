import type { Metadata } from "next";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
export const metadata: Metadata = {
  title: "Privacy — Emilia Lab",
  description:
    "Come funzionano i dati, la lingua e i progressi nella prima versione di Emilia Lab.",
};
export default function Page() {
  return <PrivacyPage />;
}
