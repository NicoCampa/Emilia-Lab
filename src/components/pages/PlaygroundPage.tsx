"use client";

import { firstLessonUrl } from "@/content/site";
import { Button } from "../Button";
import { useLanguage } from "../LanguageProvider";
import { ModelComparison } from "../ModelComparison";

export function PlaygroundPage() {
  const { content } = useLanguage();
  return (
    <>
      <section className="page-intro playground-intro">
        <div className="container">
          <h1 className="line-breaks">{content.playground.title}</h1>
          <p>{content.playground.intro}</p>
        </div>
      </section>
      <section className="playground-page">
        <div className="container playground-page-inner">
          <ModelComparison expanded />
          <div className="playground-next">
            <h2>{content.playground.next}</h2>
            <Button href={firstLessonUrl}>{content.playground.lesson}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
