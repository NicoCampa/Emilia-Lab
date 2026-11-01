"use client";

import { contactEmail } from "@/content/site";
import { useLanguage } from "../LanguageProvider";

export function PrivacyPage() {
  const { content } = useLanguage();
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <h1 className="line-breaks">{content.privacy.title}</h1>
          <p>{content.privacy.intro}</p>
        </div>
      </section>
      <div className="container privacy-content">
        {content.privacy.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
        <p>
          {content.privacy.contact}{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
        </p>
      </div>
    </>
  );
}
