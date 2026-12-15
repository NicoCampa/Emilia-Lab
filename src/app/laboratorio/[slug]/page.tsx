import { pageCopy } from "@/lib/catalog";
import { notFound } from "next/navigation";
import { tools, toolUrl } from "@/content/studio";
import { ToolPage } from "@/components/pages/ToolPage";

type Props = { params: Promise<{ slug: string }> };
async function getTool({ params }: Props) {
  const { slug } = await params;
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) notFound();
  return tool;
}
export async function generateMetadata(props: Props) {
  const tool = await getTool(props);
  const { content, metadata, localize, t } = await pageCopy();
  return metadata(
    toolUrl(tool.slug),
    localize(tool) + " — " + content.nav.lab + " Emilia Lab",
    t("Sei strumenti da provare.", "Six tools to try.") +
      " " +
      localize(tool) +
      ".",
  );
}
export default async function Page(props: Props) {
  const tool = await getTool(props);
  return (
    <ToolPage
      key={tool.slug}
      tool={tool}
      enabled={Boolean(process.env.TYPESAFE_API_KEY)}
    />
  );
}
