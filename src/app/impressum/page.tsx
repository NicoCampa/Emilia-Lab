import { businessAddress, businessName, vatId } from "@/content/business";
import { contactEmail } from "@/content/site";
import { pageCopy } from "@/lib/catalog";

export async function generateMetadata() {
  const { t, metadata } = await pageCopy();
  return metadata(
    "/impressum",
    t("Informazioni legali", "Legal notice") + " — Emilia Lab",
    t("Dati del titolare di Emilia Lab.", "Details of the operator of Emilia Lab."),
  );
}

export default async function Page() {
  const { t } = await pageCopy();
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <h1>{t("Informazioni legali", "Legal notice")}</h1>
          <p>§ 5 DDG</p>
        </div>
      </section>
      <div className="container privacy-content">
        <section>
          <h2>{t("Titolare del sito", "Site operator")}</h2>
          <address>
            <p className="line-breaks">{businessName}{"\n"}Emilia Lab</p>
            {businessAddress && <p className="line-breaks">{businessAddress}</p>}
            <p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
          </address>
        </section>
        <section>
          <h2>{t("Identificativo IVA tedesco", "German VAT identification number")}</h2>
          <p>USt-IdNr. (§ 27a UStG) · {vatId}</p>
        </section>
      </div>
    </>
  );
}
