"use client";
import { useCopy } from "@/components/LanguageProvider";
import { Button } from "@/components/Button";
export default function NotFound() {
  const t = useCopy();
  return (
    <div className="container not-found">
      <p className="section-label">404</p>
      <h1>{t("Pagina non trovata.", "Page not found.")}</h1>
      <p>
        {t(
          "Riparti dai servizi e dai progetti di Emilia Lab.",
          "Explore Emilia Lab’s services and projects.",
        )}
      </p>
      <Button href="/">{t("Torna alla home", "Back to the homepage")}</Button>
    </div>
  );
}
