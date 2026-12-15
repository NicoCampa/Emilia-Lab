import { pageCopy } from "@/lib/catalog";
import { PlaygroundPage } from "@/components/pages/PlaygroundPage";
export async function generateMetadata() {
  const { content, t, metadata } = await pageCopy();
  return metadata(
    "/playground",
    t("Playground guidato", "AI playground") + " — Emilia Lab",
    content.playground.intro,
  );
}
export default function Page() {
  return <PlaygroundPage />;
}
