"use client";

import Link from "@/components/Link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  RotateCcw,
} from "lucide-react";
import { lessons } from "@/content/lessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { training } from "@/content/studio";
import { earlyAccessUrl } from "@/content/site";
import { Offers } from "../studio/StudioLinks";
import { useCopy, useLanguage } from "../LanguageProvider";
import { LearningPaths } from "../LearningPaths";
import { Button } from "../Button";

export function LearnPage() {
  const { content, localize } = useLanguage();
  const copy = content.learn;
  const t = useCopy();
  const { completed, reset } = useLearningProgress();
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <h1 className="line-breaks">{copy.title}</h1>
          <p>{copy.body}</p>
          <div className="actions">
            <Link className="line-link" href="#formazione">
              {t("Consulenza e formazione", "Consulting and training")}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link href="/playground" className="line-link">
              {t("Playground", "AI playground")}{" "}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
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
                    <h3>{localize(lesson).title}</h3>
                    <p>{localize(lesson).description}</p>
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
              {t("Playground", "AI playground")}
            </Button>
          </div>
        </section>
      ) : null}
      <section className="studio-wrap split service-block" id="formazione">
        <div>
          <h2>{t("Consulenza e formazione", "Consulting and training")}</h2>
          <p className="intro-text">
            {t(
              "Porta in aula un caso di lavoro. Insieme scegliamo il modello, lo proviamo con esempi e scriviamo una procedura che il team possa riutilizzare.",
              "Bring a real task to a workshop. Together we’ll choose a model, test it on examples and document the process for your team.",
            )}
          </p>
        </div>
        <Offers items={localize(training)} slug="academy" />
      </section>
      <section className="paths-section section-space">
        <div className="container">
          <div className="section-heading">
            <h2>{t("Capire e usare l’AI", "Understanding and using AI")}</h2>
            <p>
              {t(
                "Corso in preparazione. Prezzo previsto di 99 € in un’unica soluzione per 12 mesi di accesso, senza rinnovo automatico.",
                "Course in development. Planned price of €99 for 12 months of access, paid once with no automatic renewal.",
              )}{" "}
              <a className="inline-link" href={earlyAccessUrl(t)}>
                {copy.notify}
              </a>
            </p>
          </div>
          <LearningPaths includeIntro={false} upcomingOnly />
        </div>
      </section>
    </>
  );
}
