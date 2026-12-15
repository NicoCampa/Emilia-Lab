"use client";

import { useState } from "react";
import Link from "@/components/Link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { services, serviceUrl, toolUrl } from "@/content/studio";
import { useLanguage, useCopy } from "../LanguageProvider";
import { ToolLinks } from "../studio/StudioLinks";

function Landscapes() {
  const t = useCopy();
  const [headline, accent] = t(
    "L’AI per la tua\nimpresa.",
    "AI for your\nbusiness.",
  ).split("\n");
  const [{ slide, previous }, setScene] = useState<{ slide: number; previous: number | null }>({
    slide: 0,
    previous: null,
  });
  const scenes = [
    [
      "colli",
      t("Casale tra le colline emiliane", "Farmhouse in the hills of Emilia"),
    ],
    [
      "mare",
      t(
        "Ombrelloni sulla riviera romagnola",
        "Beach umbrellas on the Adriatic coast",
      ),
    ],
    [
      "torri",
      t("Le torri di Bologna al crepuscolo", "Bologna’s towers at twilight"),
    ],
  ];

  function changeScene(direction: number) {
    setScene(({ slide }) => ({
      slide: (slide + direction + scenes.length) % scenes.length,
      previous: slide,
    }));
  }

  return (
    <section
      className="landscapes"
      data-scene-changed={previous !== null}
      aria-label={t(
        "Paesaggi dell’Emilia-Romagna",
        "Emilia-Romagna landscapes",
      )}
    >
      {scenes.map(([name, alt], i) => (
        <picture
          className={slide === i ? "active" : previous === i ? "previous" : ""}
          key={name}
          aria-hidden={i !== slide}
        >
          {i === 0 && (
            <source
              media="(max-aspect-ratio: 4/5)"
              srcSet="/studio/vertical.webp"
            />
          )}
          <img
            alt={alt}
            src={`/studio/${name}.webp`}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        </picture>
      ))}
      <div className="studio-wrap scene-inner">
        <div className="scene-copy">
          <h1>
            {headline}
            <em>{accent}</em>
          </h1>
          <p>
            {t(
              "Creo siti web, contenuti e automazioni AI\nper aiutare la tua azienda a crescere.",
              "I build websites, content and AI automations to help your business grow.",
            )}
          </p>
          <Link href="#servizi" className="pill light">
            {t("Esplora i servizi", "Explore services")}
            <ArrowDown aria-hidden="true" />
          </Link>
        </div>
        <div className="scene-controls">
          <div className="scene-count" aria-live="polite">
            <span className="sr-only">{scenes[slide][1]}</span>
            {String(slide + 1).padStart(2, "0")}
            <span className="scene-line" aria-hidden="true">
              <span style={{ transform: `scaleX(${(slide + 1) / scenes.length})` }} />
            </span>
            {String(scenes.length).padStart(2, "0")}
          </div>
          <span className="scene-caption">
            {t("Paesaggi generati con AI", "AI-generated landscapes")}
          </span>
          <div className="scene-arrows">
            {[ArrowLeft, ArrowRight].map((Icon, i) => (
              <button
                type="button"
                key={i}
                aria-label={
                  i
                    ? t("Paesaggio successivo", "Next landscape")
                    : t("Paesaggio precedente", "Previous landscape")
                }
                onClick={() => changeScene(i ? 1 : -1)}
              >
                <Icon aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const {
    localize,
    content: { nav },
  } = useLanguage();
  const t = useCopy();
  return (
    <>
      <Landscapes />
      <section className="studio-wrap service-index" id="servizi">
        <h2 className="serif">{nav.services}.</h2>
        {services.map((service, index) => (
          <Link
            className="service-row"
            key={service.slug}
            href={serviceUrl(service.slug)}
          >
            <span className="ordinal">0{index + 1}</span>
            <span className="service-photo">
              <Image
                src={`/studio/${service.slug}.webp`}
                width={764}
                height={337}
                unoptimized
                alt=""
              />
            </span>
            <h3>{t(service.name, service.name)}</h3>
            <p>{localize(service).summary}</p>
            <ArrowUpRight aria-hidden="true" strokeWidth={1.4} />
          </Link>
        ))}
        <Link href="/learn#formazione" className="line-link">
          {t("Consulenza e formazione", "Consulting and training")}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>
      <section className="studio-wrap projects" id="progetti">
        <div className="project-heading">
          <h2>{nav.projects}.</h2>
          <p>{t("Concept dimostrativi", "Demo concepts")}</p>
        </div>
        <div className="project-pair">
          <Link href={toolUrl("fotografia")}>
            <div className="project-image">
              <Image
                src="/studio/limone.webp"
                width={1440}
                height={960}
                alt=""
                unoptimized
              />
            </div>
            <h3>
              Limone — {t("Campagna di prodotto", "Product campaign")}
              <ArrowUpRight aria-hidden="true" />
            </h3>
          </Link>
          <Link href={toolUrl("assistente")}>
            <div className="project-image">
              <Image
                src="/studio/casa.webp"
                width={1440}
                height={960}
                alt=""
                unoptimized
              />
              <span className="serif" aria-hidden="true">
                Casa sui colli
              </span>
            </div>
            <h3>
              Casa sui colli — {t("Assistente virtuale", "Virtual assistant")}
              <ArrowUpRight aria-hidden="true" />
            </h3>
          </Link>
        </div>
      </section>
      <section className="lab-band">
        <div className="studio-wrap split">
          <div>
            <h2>{nav.lab}.</h2>
            <p className="serif">
              {t("Sei strumenti da provare.", "Six tools to try.")}
            </p>
            <Link href="/laboratorio" className="pill">
              {t("Entra nel laboratorio", "Explore the lab")}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <ToolLinks preview />
        </div>
      </section>
      <section className="academy-band">
        <div className="studio-wrap">
          <h2>{t("Academy", "Academy")}.</h2>
          <p>
            {t(
              "Lezioni gratuite, workshop e consulenza per il tuo team.",
              "Free lessons, workshops and advice for your team.",
            )}
          </p>
          <Link href="/learn" className="pill">
            {t("Scopri l’Academy", "Explore the Academy")}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <Image
          src="/studio/ribbon.webp"
          loading="eager"
          alt=""
          width={1000}
          height={667}
          unoptimized
        />
      </section>
    </>
  );
}
