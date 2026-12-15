"use client";
import Link from "@/components/Link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { services, serviceUrl, tools } from "@/content/studio";
import { useCopy, useLanguage } from "../LanguageProvider";
import { Photography, Assistant } from "../studio/CreativeTools";
import { Compare, Savings } from "../studio/ComparisonTools";
import { Leads, Visibility } from "../studio/AnalysisTools";

export function ToolPage({
  tool,
  enabled,
}: {
  tool: (typeof tools)[number];
  enabled: boolean;
}) {
  const { locale, localize, content } = useLanguage();
  const t = useCopy();
  const service = services.find((s) => s.slug === tool.service)!;
  const demos = {
    fotografia: <Photography />,
    assistente: <Assistant />,
    modelli: <Compare />,
    risparmio: <Savings />,
    contatti: <Leads enabled={enabled} />,
    visibilita: <Visibility />,
  };
  return (
    <div className="studio-wrap inner-page">
      <Link href="/laboratorio" className="back">
        <ArrowLeft aria-hidden="true" />
        {content.nav.lab}
      </Link>
      <div className="tool-layout">
        <h1>{localize(tool)}.</h1>
        <div className="demo-area" key={locale}>
          {demos[tool.slug]}
        </div>
        <Link href={serviceUrl(service.slug)} className="line-link">
          {t("Scopri", "Explore")} {t(service.name, service.name)}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
