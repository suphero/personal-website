"use client";

import { useLocale, useTranslations } from "next-intl";
import { Box, Download, GraduationCap } from "lucide-react";
import Container from "@/components/Container";
import LogoTile from "@/components/LogoTile";
import PageHeader from "@/components/PageHeader";
import { formatMonthYear } from "@/lib/date";
import { companies, companyYears, education } from "@/lib/experience";
import { cvUrl } from "@/lib/links";

export default function ExperiencePage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <Container className="pb-24">
      <PageHeader
        kicker={t("experiencePage.kicker")}
        title={t("experiencePage.title")}
        description={t("experiencePage.description")}
        action={
          <a
            href={cvUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-[9px] bg-foreground px-5 py-3 text-[15px] font-semibold text-background transition-opacity hover:opacity-90"
          >
            <Download className="size-4" aria-hidden />
            {t("experiencePage.downloadCV")}
          </a>
        }
      />

      {companies.map((c) => {
        const { start, end } = companyYears(c);
        return (
          <section
            key={c.key}
            id={c.key}
            className="flex flex-col gap-6 border-t border-border py-10 md:flex-row md:gap-16"
          >
            <div className="flex shrink-0 flex-col gap-3.5 md:w-[360px]">
              <LogoTile src={c.logo} fallback={Box} size="lg" />
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-[22px] font-bold tracking-tight text-foreground hover:underline"
              >
                {c.name}
              </a>
              <p className="text-sm text-muted-foreground">
                {t(`companies.${c.key}.sector`)}  ·  {start} – {end ?? t("experiencePage.present")}
              </p>
            </div>
            <ol className="flex flex-1 flex-col gap-7">
              {c.roles.map((r) => (
                <li key={r.key} className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <h3 className="text-lg font-semibold text-foreground">{t(`experiences.${r.key}.title`)}</h3>
                    {!r.dateEnd && (
                      <span className="rounded-md bg-primary-soft px-2 py-0.5 text-xs font-bold text-primary">
                        {t("experiencePage.current")}
                      </span>
                    )}
                    <span className="text-sm text-faint sm:ml-auto">
                      {formatMonthYear(r.dateStart, t)} –{" "}
                      {r.dateEnd ? formatMonthYear(r.dateEnd, t) : t("experiencePage.present")}
                    </span>
                  </div>
                  <p className="leading-relaxed text-muted-foreground">{t(`experiences.${r.key}.description`)}</p>
                </li>
              ))}
            </ol>
          </section>
        );
      })}

      <section id="education" className="flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:gap-16">
        <div className="flex shrink-0 flex-col gap-3.5 md:w-[360px]">
          <LogoTile src={education.logo} fallback={GraduationCap} size="lg" />
          <h2 className="text-[22px] font-bold tracking-tight text-foreground">{t("education.title")}</h2>
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className="text-lg font-semibold text-foreground">{t("education.degree")}</h3>
            <span className="text-sm text-faint sm:ml-auto">
              {formatMonthYear(education.dateStart, t)} – {formatMonthYear(education.dateEnd, t)}
            </span>
          </div>
          <a
            href={education.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-muted-foreground hover:underline"
          >
            {t("education.school")} (İTÜ)
          </a>
        </div>
      </section>
    </Container>
  );
}
