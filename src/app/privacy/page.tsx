import { pageCopy } from "@/lib/catalog";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
export async function generateMetadata() {
  const { content, metadata } = await pageCopy();
  return metadata(
    "/privacy",
    content.footer.privacy + " — Emilia Lab",
    content.privacy.intro,
  );
}
export default function Page() {
  return <PrivacyPage liveJev={Boolean(process.env.TYPESAFE_API_KEY)} />;
}
