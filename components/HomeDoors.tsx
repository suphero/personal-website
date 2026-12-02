"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Box, GraduationCap } from "lucide-react";
import { Link } from "@/i18n/routing";
import Container from "@/components/Container";
import ListRow from "@/components/ListRow";
import LogoTile from "@/components/LogoTile";
import { featuredProjects } from "@/lib/projects";
import { companies, companyYears, education, latestRole } from "@/lib/experience";

function Door({
  kicker,
  title,
  description,
  link,
  children,
}: {
  kicker: string;
  title: string;
  description: string;
  link: { href: "/projects" | "/experience"; label: string };
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-[18px] border border-border p-6 md:p-9">
      <p className="text-[13px] font-semibold text-faint">{kicker}</p>
      <h2 className="text-[30px] font-bold tracking-tight text-foreground">{title}</h2>
      <p className="pt-2.5 pb-6 leading-relaxed text-muted-foreground">{description}</p>
      <div className="flex-1">{children}</div>
      <Link
        href={link.href}
        className="mt-6 inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline"
      >
        {link.label}
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </div>
  );
}

export default function HomeDoors() {
  const t = useTranslations();

  return (
    <Container as="section" id="doors" className="grid gap-7 pt-4 pb-20 md:grid-cols-2 md:pt-16 md:pb-[88px]">
      <Door
        kicker={t("home.apps.kicker")}
        title={t("home.apps.title")}
        description={t("home.apps.description")}
        link={{ href: "/projects", label: t("home.apps.link") }}
      >
        {featuredProjects.map((p) => (
          <ListRow
            key={p.key}
            href={p.links?.[0]?.url}
            icon={<LogoTile src={p.icon} fallback={Box} />}
            title={t(`projects.${p.key}.title`)}
            subtitle={t(`projects.${p.key}.short`)}
            meta={
              p.key === "mxtrue" ? (
                <span className="text-xs font-bold text-amber-800 dark:text-amber-400">
                  {t("projectsPage.beta")}
                </span>
              ) : undefined
            }
          />
        ))}
      </Door>

      <Door
        kicker={t("home.career.kicker")}
        title={t("home.career.title")}
        description={t("home.career.description")}
        link={{ href: "/experience", label: t("home.career.link") }}
      >
        {companies.map((c) => {
          const { start, end } = companyYears(c);
          return (
            <ListRow
              key={c.key}
              href={c.url}
              icon={<LogoTile src={c.logo} fallback={Box} />}
              title={c.name}
              subtitle={t(`experiences.${latestRole(c).key}.title`)}
              meta={`${start} – ${end ?? t("home.career.present")}`}
            />
          );
        })}
        <ListRow
          href={education.url}
          icon={<LogoTile src={education.logo} fallback={GraduationCap} />}
          title={t("education.school")}
          subtitle={t("education.degree")}
          meta={`${education.dateStart.slice(0, 4)} – ${education.dateEnd.slice(0, 4)}`}
        />
      </Door>
    </Container>
  );
}
