"use client";
import {
  ArrowUpRight,
  Search,
  Camera,
  MessageCircleMore,
  Workflow,
  Columns2,
  Timer,
} from "lucide-react";
import Link from "@/components/Link";
import { tools, toolUrl, contactUrl } from "@/content/studio";
import { useLanguage, useCopy } from "../LanguageProvider";

const icons = [Search, Camera, MessageCircleMore, Workflow, Columns2, Timer];

export function ToolLinks({ preview = false }: { preview?: boolean }) {
  const { localize } = useLanguage();
  return (
    <div className="ruled-list tool-links">
      {tools.slice(0, preview ? 3 : undefined).map((tool, i) => {
        const Icon = icons[i];
        return (
          <Link key={tool.slug} href={toolUrl(tool.slug)}>
            <Icon strokeWidth={1.65} aria-hidden="true" />
            {localize(tool)}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        );
      })}
    </div>
  );
}

export function Offers({ items, slug }: { items: string[][]; slug: string }) {
  const t = useCopy();
  return (
    <div>
      <div className="ruled-list offers">
        {items.map(([name, price], i) => (
          <Link key={name} href={contactUrl(slug, i)}>
            <span>{name}</span>
            <strong>{price}</strong>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </div>
      <p className="fine">
        {t(
          "Prezzi di partenza indicativi. Pubblicità e software di terzi esclusi. Seleziona un’opzione per chiedere un preventivo.",
          "Indicative starting prices. Ad spend and third-party software are separate. Select an option to request a quote.",
        )}
      </p>
    </div>
  );
}
