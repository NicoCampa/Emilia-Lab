import { pageCopy } from "@/lib/catalog";
import { notFound } from "next/navigation";
import { lessons } from "@/content/lessons";
import { LessonPage } from "@/components/pages/LessonPage";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const lesson = lessons.find((l) => l.slug === slug);
  if (!lesson) notFound();
  const { localize, metadata } = await pageCopy();
  const { title, description } = localize(lesson);
  return metadata("/learn/" + slug, title + " — Emilia Lab", description);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!lessons.some((lesson) => lesson.slug === slug)) notFound();
  return <LessonPage key={slug} slug={slug} />;
}
