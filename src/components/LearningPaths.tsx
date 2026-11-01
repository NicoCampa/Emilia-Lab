"use client";

import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { CourseArtwork } from "./CourseArtwork";
import { Button } from "./Button";
import { earlyAccessUrl, firstLessonUrl } from "@/content/site";

export function LearningPaths({
  includeIntro = true,
  upcomingOnly = false,
}: {
  includeIntro?: boolean;
  upcomingOnly?: boolean;
}) {
  const { content, language } = useLanguage();
  const [program, setProgram] = useState<number | null>(null);
  const paths = content.paths;
  return (
    <div>
      {includeIntro ? (
        <div className="section-heading">
          <h2 className="line-breaks">{paths.title}</h2>
          <p>{paths.body}</p>
        </div>
      ) : null}
      <div className={`path-grid ${upcomingOnly ? "path-grid-two" : ""}`}>
        {paths.items.map((path, index) =>
          upcomingOnly && index === 0 ? null : (
            <article className="path-card" key={index}>
              <CourseArtwork type={index} />
              <span className="path-number">0{index + 1}</span>
              <h3>{path.title}</h3>
              <p>{path.description}</p>
              <div className="path-bottom">
                <span className="path-status">
                  {index === 0 ? paths.available : paths.soon}
                </span>
                {index === 0 ? (
                  <Button href={firstLessonUrl}>{paths.start}</Button>
                ) : (
                  <button
                    type="button"
                    className="button button-secondary"
                    aria-expanded={program === index}
                    aria-controls={`program-${index}`}
                    onClick={() => setProgram(program === index ? null : index)}
                  >
                    {paths.program}
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                )}
              </div>
              {program === index ? (
                <div className="program-preview" id={`program-${index}`}>
                  <div className="program-header">
                    <strong>{content.learn.program}</strong>
                    <button
                      type="button"
                      className="icon-button"
                      onClick={() => setProgram(null)}
                      aria-label={content.learn.close}
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <ul>
                    {path.topics.map((topic) => (
                      <li key={topic}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                  <p>{content.learn.availability}</p>
                  <a className="inline-link" href={earlyAccessUrl(language)}>
                    {content.learn.notify}
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              ) : null}
            </article>
          ),
        )}
      </div>
    </div>
  );
}
