"use client";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "@/components/Link";
import Image from "next/image";
import { contactUrl, toolUrl, tools, type Service } from "@/content/studio";
import { useCopy, useLanguage } from "../LanguageProvider";
import { Offers } from "../studio/StudioLinks";

export function ServicePage({ service }: { service: Service }) {
  const { localize, content } = useLanguage();
  const t = useCopy();
  const copy = localize(service);
  return (
    <article className="studio-wrap inner-page">
      <Link href="/#servizi" className="back">
        <ArrowLeft aria-hidden="true" />
        {content.nav.services}
      </Link>
      <h1>{t(service.name, service.name)}.</h1>
      <div className="split service-intro">
        <div>
          <p className="intro-text">{copy.pitch}</p>
          <Link href={contactUrl(service.slug)} className="pill">
            {copy.action}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <Image
          src={`/studio/${service.slug}.webp`}
          width={764}
          height={337}
          priority
          unoptimized
          alt=""
        />
      </div>
      <div className="split service-block">
        <div>
          <h2>{t("Cosa posso fare", "What I can do")}</h2>
          <div className="demo-links">
            {tools
              .filter((item) => item.service === service.slug)
              .map((item) => (
                <Link
                  className="line-link"
                  key={item.slug}
                  href={toolUrl(item.slug)}
                >
                  {t("Prova", "Try")} · {localize(item)}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
          </div>
        </div>
        <div className="scope">
          {copy.scope.map(([title, text]) => (
            <section key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </div>
      <div className="split service-block">
        <h2>{t("Quanto costa", "Pricing")}</h2>
        <Offers items={copy.packages} slug={service.slug} />
      </div>
    </article>
  );
}
