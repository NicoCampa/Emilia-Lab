"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  RotateCcw,
} from "lucide-react";
import { lessons } from "@/content/lessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { useLanguage } from "../LanguageProvider";
import { LearningPaths } from "../LearningPaths";
import { Button } from "../Button";

export function LearnPage() {
  const { content, language } = useLanguage();
  const copy = content.learn;
  const { completed, reset } = useLearningProgress();
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <h1 className="line-breaks">{copy.title}</h1>
          <p>{copy.body}</p>
        </div>
      </section>
      <section className="learning-section">
        <div className="container course-layout">
          <div className="course-summary">
            <span className="section-label">{copy.intro}</span>
            <h2>{copy.course}</h2>
            <p>{copy.description}</p>
            <div className="course-meta">
              <span>
                <Clock3 size={16} aria-hidden="true" />
                16 {copy.minutes}
              </span>
              <span className="free-label">{copy.free}</span>
            </div>
            <div className="progress-summary">
              <div>
                <strong>{copy.progress}</strong>
                <span>
                  {completed.length}/3 {copy.completed}
                </span>
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-label={copy.progress}
                aria-valuemin={0}
                aria-valuemax={3}
                aria-valuenow={completed.length}
              >
                <span style={{ width: `${(completed.length / 3) * 100}%` }} />
              </div>
            </div>
            <p className="storage-note">{copy.saved}</p>
            {completed.length ? (
              <button className="reset-progress" type="button" onClick={reset}>
                <RotateCcw size={14} aria-hidden="true" />
                {copy.reset}
              </button>
            ) : null}
          </div>
          <div className="lesson-list">
            {lessons.map((lesson, index) => {
              const done = completed.includes(lesson.slug);
              return (
                <Link
                  href={`/learn/${lesson.slug}`}
                  className={`lesson-row ${done ? "lesson-row-complete" : ""}`}
                  key={lesson.slug}
                >
                  <span className="lesson-index">
                    {done ? (
                      <Check size={21} aria-hidden="true" />
                    ) : (
                      `0${index + 1}`
                    )}
                  </span>
                  <div>
                    <span className="lesson-duration">
                      {lesson.duration} {copy.minutes}
                    </span>
                    <h3>{lesson[language].title}</h3>
                    <p>{lesson[language].description}</p>
                  </div>
                  <span className="lesson-go">
                    <span>{done ? copy.review : copy.start}</span>
                    <ArrowRight size={19} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      {completed.length === lessons.length ? (
        <section className="container">
          <div className="course-complete">
            <CheckCircle2 size={32} aria-hidden="true" />
            <div>
              <h2>{copy.complete}</h2>
              <p>{copy.completeBody}</p>
            </div>
            <Button href="/playground" variant="secondary">
              Playground
            </Button>
          </div>
        </section>
      ) : null}
      <section className="paths-section section-space">
        <div className="container">
          <div className="section-heading">
            <h2>{copy.upcoming}</h2>
          </div>
          <LearningPaths includeIntro={false} upcomingOnly />
        </div>
      </section>
    </>
  );
}
