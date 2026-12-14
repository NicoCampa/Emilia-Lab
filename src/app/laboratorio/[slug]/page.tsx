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
export function generateStaticParams() {
  return tools.map(({ slug }) => ({ slug }));
}
export async function generateMetadata(props: Props) {
  const tool = await getTool(props);
  return {
    title: tool.it + " — Laboratorio Emilia Lab",
    description:
      "Prova lo strumento gratuito di Emilia Lab dedicato a " +
      tool.it.toLowerCase() +
      ".",
    alternates: { canonical: toolUrl(tool.slug) },
  };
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
