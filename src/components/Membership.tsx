"use client";

import { Asterisk, Check, ChevronDown } from "lucide-react";
import { earlyAccessUrl } from "@/content/site";
import { Button } from "./Button";
import { useLanguage } from "./LanguageProvider";

export function Membership() {
  const { content, language } = useLanguage();
  const copy = content.membership;
  return (
    <>
      <section
        className="membership-section section-space"
        id="membership"
        aria-labelledby="membership-title"
      >
        <Asterisk className="membership-asterisk" aria-hidden="true" />
        <div className="container membership-layout">
          <div className="membership-copy">
            <h2 className="line-breaks" id="membership-title">
              {copy.title}
            </h2>
            <p className="section-body">{copy.body}</p>
            <p className="membership-note">{copy.note}</p>
          </div>
          <article className="membership-card">
            <p className="membership-name">
              <strong>{copy.name}</strong>
              <span>· {copy.soon}</span>
            </p>
            <p className="price">
              {language === "it" ? "€24,90" : "€24.90"}
              <span>{copy.month}</span>
            </p>
            <p className="price-note">{copy.price}</p>
            <ul>
              {copy.features.map((feature) => (
                <li key={feature}>
                  <span>
                    <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <Button variant="lime" href={earlyAccessUrl(language)}>
              {copy.cta}
            </Button>
            <p className="no-payment">{copy.noPayment}</p>
          </article>
        </div>
      </section>
      <section
        className="faq-section section-space"
        aria-labelledby="faq-title"
      >
        <div className="container faq-container">
          <h2 id="faq-title">{content.faq.title}</h2>
          <div className="faq-list">
            {content.faq.items.map((item, index) => (
              <details key={index}>
                <summary>
                  {item.question}
                  <ChevronDown size={21} aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
