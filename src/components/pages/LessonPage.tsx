"use client";

import Link from "@/components/Link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lightbulb,
  Play,
} from "lucide-react";
import { useRef, useState } from "react";
import { lessons } from "@/content/lessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { Button } from "../Button";
import { useLanguage } from "../LanguageProvider";

export function LessonPage({ slug }: { slug: string }) {
  const { content, localize, t } = useLanguage();

  const copy = content.lesson;
  const index = lessons.findIndex((item) => item.slug === slug);
  const lesson = lessons[index];
  const lessonCopy = localize(lesson);
  const { complete } = useLearningProgress();
  const [step, setStep] = useState(0);
  const [variant, setVariant] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [rememberProgress, setRememberProgress] = useState(false);
  const stage = useRef<HTMLElement>(null);
  function go(next: number) {
    setStep(next);
    requestAnimationFrame(() => stage.current?.focus({ preventScroll: false }));
  }
  function finish() {
    complete(slug, rememberProgress);
    setFinished(true);
    requestAnimationFrame(() => stage.current?.focus({ preventScroll: false }));
  }
  const practice = lessonCopy.variants[variant];
  const next = lessons[index + 1];
  return (
    <div className="lesson-page">
      <div className="container">
        <Link href="/learn" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          {copy.back}
        </Link>
        <div className="lesson-layout">
          <aside className="lesson-sidebar">
            <span className="section-label">{copy.course}</span>
            <nav aria-label={copy.course}>
              {lessons.map((item, position) => (
                <Link
                  href={`/learn/${item.slug}`}
                  key={item.slug}
                  aria-current={slug === item.slug ? "page" : undefined}
                >
                  <span>{`0${position + 1}`}</span>
                  {localize(item).title}
                </Link>
              ))}
            </nav>
            <p className="storage-note">{content.learn.saved}</p>
          </aside>
          <div className="lesson-main">
            <div className="lesson-topline">
              <span>
                {copy.lesson} {index + 1} {copy.of} {lessons.length}
              </span>
              <span>
                {lesson.duration} {content.learn.minutes} · {content.learn.free}
              </span>
            </div>
            <h1>{lessonCopy.title}</h1>
            <ol className="lesson-steps" aria-label={copy.progress}>
              {copy.steps.map((label, position) => (
                <li
                  key={position}
                  className={
                    finished || position < step
                      ? "step-done"
                      : position === step
                        ? "step-active"
                        : ""
                  }
                  aria-current={
                    !finished && position === step ? "step" : undefined
                  }
                >
                  <span>
                    {finished || position < step ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      position + 1
                    )}
                  </span>
                  {label}
                </li>
              ))}
            </ol>
            <section
              className="lesson-stage"
              ref={stage}
              tabIndex={-1}
              aria-label={finished ? copy.done : copy.steps[step]}
            >
              {finished ? (
                <div className="lesson-success">
                  <span className="success-icon">
                    <CheckCircle2 size={38} aria-hidden="true" />
                  </span>
                  <h2>{copy.done}</h2>
                  <p>{copy.doneBody}</p>
                  <div className="takeaway-box">
                    <Lightbulb size={21} aria-hidden="true" />
                    <div>
                      <strong>{copy.takeaway}</strong>
                      <p>{lessonCopy.takeaway}</p>
                    </div>
                  </div>
                  <Button href={next ? `/learn/${next.slug}` : "/learn"}>
                    {next ? copy.nextLesson : copy.allDone}
                  </Button>
                </div>
              ) : (
                <>
                  {step === 0 ? (
                    <div className="lesson-explanation">
                      <span className="section-label">{copy.read}</span>
                      <h2>{lessonCopy.description}</h2>
                      {lessonCopy.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      <div className="takeaway-box">
                        <Lightbulb size={21} aria-hidden="true" />
                        <div>
                          <strong>{copy.takeaway}</strong>
                          <p>{lessonCopy.takeaway}</p>
                        </div>
                      </div>
                    </div>
                  ) : null}
                  {step === 1 ? (
                    <div className="lesson-practice">
                      <span className="section-label">{copy.experiment}</span>
                      <h2>{lessonCopy.practiceTitle}</h2>
                      <div
                        className="segmented-control"
                        role="group"
                        aria-label={copy.experiment}
                      >
                        {lessonCopy.variants.map((item, position) => (
                          <button
                            type="button"
                            key={position}
                            aria-pressed={variant === position}
                            onClick={() => setVariant(position)}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                      <div className="practice-prompt">
                        <span>{t("Prompt", "AI prompt")}</span>
                        <p>{practice.prompt}</p>
                      </div>
                      <div className="practice-response" aria-live="polite">
                        <span>
                          <Play size={14} aria-hidden="true" />
                          {content.playground.response}
                        </span>
                        <p>{practice.response}</p>
                      </div>
                      <p className="practice-note">{practice.note}</p>
                      <p className="comparison-disclosure">{copy.prepared}</p>
                    </div>
                  ) : null}
                  {step === 2 ? (
                    <div className="lesson-quiz">
                      <span className="section-label">{copy.quiz}</span>
                      <h2>{lessonCopy.question}</h2>
                      <div
                        className="quiz-answers"
                        role="group"
                        aria-label={lessonCopy.question}
                      >
                        {lessonCopy.answers.map((option, position) => (
                          <button
                            type="button"
                            key={position}
                            aria-pressed={answer === position}
                            className={
                              answer === position
                                ? position === lesson.correctAnswer
                                  ? "answer-correct"
                                  : "answer-retry"
                                : ""
                            }
                            onClick={() => setAnswer(position)}
                          >
                            <span className="answer-letter">
                              {String.fromCharCode(65 + position)}
                            </span>
                            <span>{option}</span>
                            {answer === position &&
                            position === lesson.correctAnswer ? (
                              <Check size={19} aria-hidden="true" />
                            ) : null}
                          </button>
                        ))}
                      </div>
                      {answer !== null ? (
                        <div
                          className={`quiz-feedback ${answer === lesson.correctAnswer ? "feedback-correct" : "feedback-retry"}`}
                          role="status"
                        >
                          <strong>
                            {answer === lesson.correctAnswer
                              ? copy.correct
                              : copy.retry}
                          </strong>
                          <p>{lessonCopy.feedback[answer]}</p>
                        </div>
                      ) : (
                        <p className="quiz-hint">{copy.choose}</p>
                      )}
                    </div>
                  ) : null}
                  <div className="lesson-controls">
                    {step > 0 ? (
                      <button
                        className="button button-secondary"
                        type="button"
                        onClick={() => go(step - 1)}
                      >
                        <ArrowLeft size={17} aria-hidden="true" />
                        {copy.previous}
                      </button>
                    ) : (
                      <span />
                    )}
                    {step < 2 ? (
                      <button
                        className="button button-primary"
                        type="button"
                        onClick={() => go(step + 1)}
                      >
                        {step === 0 ? copy.try : copy.next}
                        <ArrowRight size={18} aria-hidden="true" />
                      </button>
                    ) : (
                      <div className="lesson-finish">
                        <label className="remember-choice">
                          <input
                            type="checkbox"
                            checked={rememberProgress}
                            onChange={(event) => setRememberProgress(event.target.checked)}
                          />
                          {t("Salva i progressi su questo dispositivo", "Save my progress on this device")}
                        </label>
                        <Link className="browser-storage-link" href="/privacy#browser-data">
                          {t("Opzioni di memoria locale", "Local storage settings")}
                        </Link>
                        <button
                          type="button"
                          className="button button-primary"
                          disabled={answer !== lesson.correctAnswer}
                          onClick={finish}
                        >
                          {copy.finish}
                          <Check size={18} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
