import type { Metadata } from "next";
import { PlaygroundPage } from "@/components/pages/PlaygroundPage";
export const metadata: Metadata = {
  title: "Playground guidato — Emilia Lab",
  description:
    "Confronta risposte preparate, cambia il contesto del prompt e scopri cosa osservare nei risultati dell’AI.",
};
export default function Page() {
  return <PlaygroundPage />;
}
