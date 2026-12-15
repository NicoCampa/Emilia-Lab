import { pageCopy } from "@/lib/catalog";
import { LearnPage } from "@/components/pages/LearnPage";
export async function generateMetadata() {
  const { content, t, metadata } = await pageCopy();
  return metadata(
    "/learn",
    t("Academy e formazione AI", "Academy and AI training") + " — Emilia Lab",
    content.learn.body,
  );
}
export default function Page() {
  return <LearnPage />;
}
