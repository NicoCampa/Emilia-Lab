import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lessons } from "@/content/lessons";
import { LessonPage } from "@/components/pages/LessonPage";
export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = lessons.find((item) => item.slug === slug);
  return {
    title: lesson
      ? `${lesson.it.title} — Emilia Lab`
      : "Lezione non trovata — Emilia Lab",
    description: lesson?.it.description,
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!lessons.some((lesson) => lesson.slug === slug)) notFound();
  return <LessonPage key={slug} slug={slug} />;
}
