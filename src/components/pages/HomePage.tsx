"use client";

import Image from "next/image";
import { BookOpen, FileText, FlaskConical, Play } from "lucide-react";
import Link from "next/link";
import { firstLessonUrl } from "@/content/site";
import { Button } from "../Button";
import { useLanguage } from "../LanguageProvider";
import { LearningPaths } from "../LearningPaths";
import { ModelComparison } from "../ModelComparison";
import { Membership } from "../Membership";

const featureIcons = [FileText, FlaskConical, BookOpen];

export function HomePage() {
  const { content } = useLanguage();
  const hero = content.hero;
  return (
    <>
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero-layout">
            <div className="hero-copy">
              <h1 id="hero-title">
                {hero.title}
                <span>{hero.accent}</span>
              </h1>
              <p>{hero.body}</p>
              <div className="hero-actions">
                <Button href={firstLessonUrl}>{hero.start}</Button>
                <Button href="/learn" variant="text" arrow={false}>
                  {hero.explore}
                </Button>
              </div>
              <p className="hero-note">{hero.note}</p>
            </div>
            <div className="hero-art">
              <Image
                alt=""
                src="/learning-ribbon.webp"
                fill
                priority
                sizes="(max-width: 760px) 100vw, 50vw"
                className="hero-sculpture"
              />
              <Link className="hero-lesson" href={firstLessonUrl}>
                <span className="hero-lesson-title">
                  <span>01 /</span>
                  {hero.lesson}
                </span>
                <span className="lesson-line" />
                <span className="play-button">
                  <Play size={18} fill="currentColor" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
          <div className="hero-features">
            {hero.features.map((feature, index) => {
              const Icon = featureIcons[index];
              return (
                <div key={index}>
                  <span className={`feature-icon feature-icon-${index}`}>
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <span>{feature}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section
        className="paths-section section-space"
        id="paths"
        aria-label={content.nav.paths}
      >
        <div className="container">
          <LearningPaths />
          <div className="method-rail" id="method">
            {content.method.items.map((item, index) => (
              <div key={index}>
                <span className="method-number">{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        className="playground-section section-space"
        aria-labelledby="playground-title"
      >
        <div className="container playground-layout">
          <div className="playground-copy">
            <h2 className="line-breaks" id="playground-title">
              {content.playground.title}
            </h2>
            <p className="section-body">{content.playground.body}</p>
            <Button href="/playground" variant="text">
              {content.playground.open}
            </Button>
          </div>
          <ModelComparison />
        </div>
      </section>
      <Membership />
    </>
  );
}
