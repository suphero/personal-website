"use client";

import { useTranslations } from "next-intl";
import { BookOpen, FileText } from "lucide-react";
import Container from "@/components/Container";
import LogoTile from "@/components/LogoTile";
import PageHeader from "@/components/PageHeader";
import { formatMonthYear, dateSortKey } from "@/lib/date";
import { type Honor, honors } from "@/lib/awards";
import { certificateFiles } from "@/lib/certificates";

type T = ReturnType<typeof useTranslations>;

function Organization({ honor }: { honor: Honor }) {
  return honor.organizationUrl ? (
    <a href={honor.organizationUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
      {honor.organization}
    </a>
  ) : (
    <>{honor.organization}</>
  );
}

function CertificateLink({ honor, t }: { honor: Honor; t: T }) {
  const file = certificateFiles[honor.key];
  if (!file) return null;
  return (
    <a
      href={`/certificates/${file}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
    >
      <FileText className="size-3.5" aria-hidden />
      {t("awardsPage.viewCertificate")}
    </a>
  );
}

export default function AwardsPage() {
  const t = useTranslations();
  const byDateDesc = (a: Honor, b: Honor) => dateSortKey(b.date) - dateSortKey(a.date);
  const fellowships = honors.filter((h) => h.section === "fellowship").sort(byDateDesc);
  const juries = honors.filter((h) => h.section === "jury").sort(byDateDesc);
  const when = (h: Honor) =>
    `${formatMonthYear(h.date, t)}${h.current ? ` – ${t("awardsPage.present")}` : ""}`;

  return (
    <Container className="pb-24">
      <PageHeader
        kicker={t("awardsPage.kicker")}
        title={t("awardsPage.title")}
        description={t("awardsPage.description")}
      />

      <section id="fellowships" className="flex flex-col gap-5">
        <h2 className="text-[28px] font-bold tracking-tight text-foreground">
          {t("awardsPage.sections.fellowship")}
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {fellowships.map((h) => (
            <article key={h.key} className="flex flex-col gap-4 rounded-[18px] border border-border p-7">
              <LogoTile src={h.logo} fallback={BookOpen} size="lg" />
              <div>
                <h3 className="text-[22px] font-bold tracking-tight text-foreground">
                  {t(`awards.honors.${h.key}.title`)}
                </h3>
                <p className="text-sm font-semibold text-faint">
                  <Organization honor={h} />  ·  {when(h)}
                </p>
              </div>
              <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground">
                {t(`awards.honors.${h.key}.description`)}
              </p>
              <CertificateLink honor={h} t={t} />
            </article>
          ))}
        </div>
      </section>

      <section id="jury" className="flex flex-col gap-5 pt-16 md:pt-[72px]">
        <h2 className="text-[28px] font-bold tracking-tight text-foreground">{t("awardsPage.sections.jury")}</h2>
        <ul className="border-b border-border">
          {juries.map((h) => (
            <li key={h.key} className="flex gap-5 border-t border-border py-6">
              <LogoTile src={h.logo} fallback={BookOpen} size="md" />
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <h3 className="text-lg font-semibold text-foreground">{t(`awards.honors.${h.key}.title`)}</h3>
                  <span className="text-sm text-muted-foreground">
                    <Organization honor={h} />
                  </span>
                  <span className="text-sm text-faint sm:ml-auto">{when(h)}</span>
                </div>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {t(`awards.honors.${h.key}.description`)}
                </p>
                <CertificateLink honor={h} t={t} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
