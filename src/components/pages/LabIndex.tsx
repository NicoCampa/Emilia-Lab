"use client";
import { useCopy } from "../LanguageProvider";
import { ToolLinks } from "../studio/StudioLinks";
export function LabIndex() {
  const t = useCopy();
  return (
    <div className="studio-wrap inner-page split lab-index">
      <div>
        <h1>{t("Laboratorio.", "Lab.")}</h1>
        <p className="intro-text">
          {t(
            "Sei strumenti da provare. Esplora i progetti dimostrativi, controlla il tuo sito o stima quanto tempo puoi recuperare ogni mese.",
            "Six tools to try. Explore the concept projects, check your website or estimate how much time you could save each month.",
          )}
        </p>
      </div>
      <ToolLinks />
    </div>
  );
}
