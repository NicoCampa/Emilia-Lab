"use client";

import { contactEmail } from "@/content/site";
import Link from "@/components/Link";
import { BrowserPrivacyControls } from "@/components/BrowserPrivacyControls";
import { useLanguage } from "../LanguageProvider";

export function PrivacyPage({ liveJev, studioAssistant }: { liveJev: boolean; studioAssistant: boolean }) {
  const { content, t } = useLanguage();
  const [controller, storage, playground, lab, contact, hosting, transfers, rights] =
    content.privacy.sections;
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <h1 className="line-breaks">{content.privacy.title}</h1>
          <p>{content.privacy.intro}</p>
        </div>
      </section>
      <div className="container privacy-content">
        <section>
          <h2>{controller.title}</h2>
          <p>{controller.body} <Link href="/impressum">{t("Informazioni legali", "Legal notice")}</Link></p>
        </section>
        <section id="browser-data">
          <h2>{storage.title}</h2>
          <p>{storage.body}</p>
          <BrowserPrivacyControls />
        </section>
        {studioAssistant && (
          <section id="studio-assistant">
            <h2>{t("Assistente AI", "AI assistant")}</h2>
            <p>
              {t(
                "I messaggi vengono elaborati sul server di Emilia Lab per capire a quali servizi si riferiscono. A DeepSeek, fornitore in Cina, inviamo solo il catalogo pubblico del sito e indicazioni predefinite sugli argomenti riconosciuti. Il sito non inoltra al fornitore il testo dei messaggi, gli indirizzi IP o gli identificativi dei visitatori. La conversazione resta aperta nella scheda corrente e le risposte AI possono contenere errori.",
                "Emilia Lab processes messages on its server to identify the relevant services. DeepSeek, a provider in China, receives only public site content and preset prompts about the matched topics. The site does not forward message text, visitor IP addresses or identifiers to the provider. The conversation remains in the current tab and AI responses may contain errors.",
              )}
            </p>
          </section>
        )}
        {[playground, lab, contact, hosting, transfers, rights].map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
            {section === lab && liveJev && (
              <p>
                {t(
                  "Se attivi la modalità Jev, il server inoltra il testo di esempio a TypeSafe AI negli Stati Uniti per restituire la classificazione richiesta. Usa solo esempi inventati senza dati personali.",
                  "If you enable Jev mode, the server forwards your sample text to TypeSafe AI in the United States to return the classification you requested. Use fictional examples without personal information.",
                )}{" "}
                <a href="https://help.typesafe.ai/articles/5974925716">TypeSafe AI</a>
              </p>
            )}
            {section === hosting && (
              <p>
                {t(
                  "Su Vercel Hobby, i log di esecuzione sono consultabili per un’ora e le tracce delle richieste per tre giorni.",
                  "On Vercel Hobby, runtime logs are available for one hour and request traces for three days.",
                )}
              </p>
            )}
            {section === transfers && (
              <p>
                <a href="https://vercel.com/legal/privacy-notice">Vercel</a>
                {" · "}
                <a href="https://www.apple.com/legal/privacy/en-ww/">Apple iCloud Mail</a>
              </p>
            )}
            {section === rights && (
              <>
                <p>
                  {content.privacy.contact}{" "}
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
                </p>
                <p>
                  <a href="https://www.lda.bayern.de/de/beschwerde.html">Bayerisches Landesamt für Datenschutzaufsicht</a>
                  {" · "}
                  <a href="https://www.edpb.europa.eu/about-edpb/our-members_en">
                    {t("Elenco delle autorità di controllo", "List of supervisory authorities")}
                  </a>
                </p>
              </>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
