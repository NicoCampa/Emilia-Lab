"use client";

import { useState } from "react";
import { forgetLanguage } from "@/lib/browserData";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { useCopy } from "./LanguageProvider";

export function BrowserPrivacyControls() {
  const t = useCopy();
  const { reset } = useLearningProgress();
  const [status, setStatus] = useState<"cleared" | "unavailable">();

  function clearSavedData() {
    const progressCleared = reset();
    try {
      forgetLanguage();
      setStatus(progressCleared ? "cleared" : "unavailable");
    } catch {
      setStatus("unavailable");
    }
  }

  return (
    <div className="privacy-controls">
      <button className="pill" type="button" onClick={clearSavedData}>
        {t("Cancella lingua e progressi salvati", "Clear saved language and progress")}
      </button>
      {status && (
        <p role="status">
          {status === "cleared"
            ? t("I dati di questo sito sono stati cancellati dal browser.", "This site's saved data has been cleared from the browser.")
            : t("Non è stato possibile accedere ai dati salvati. Puoi cancellarli dalle impostazioni del browser.", "Saved data could not be accessed. You can clear it in your browser settings.")}
        </p>
      )}
    </div>
  );
}
