"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Archive, Box, ChevronDown, FileText, Globe, type LucideIcon } from "lucide-react";
import Container from "@/components/Container";
import ListRow from "@/components/ListRow";
import LogoTile from "@/components/LogoTile";
import PageHeader from "@/components/PageHeader";
import { linkConfig } from "@/components/ProjectLinkIcons";
import {
  type ProjectEntry,
  activeProjects,
  archivedProjects,
  featuredProjects,
} from "@/lib/projects";

type T = ReturnType<typeof useTranslations>;

const fallbackGlyph: Record<string, LucideIcon> = {
  personalwebsite: Globe,
  cvgenerator: FileText,
};

/** One short platform label for a project, from its links. */
function platformLabel(p: ProjectEntry, t: T): string | undefined {
  const types = new Set(p.links?.map((l) => l.type));
  if (types.has("ios") || types.has("android")) return t("projectsPage.platformMobile");
  if (types.has("chrome")) return "Chrome";
  if (types.has("shopify")) return "Shopify";
  if (types.has("telegram")) return "Telegram";
  if (types.has("website")) return t("projectsPage.platformWeb");
  if (types.has("github")) return "GitHub";
  return undefined;
}

function ProductCard({ project, t }: { project: ProjectEntry; t: T }) {
  return (
    <article className="flex flex-col gap-4 rounded-[18px] border border-border p-6 md:p-8">
      <div className="flex items-center gap-4">
        <LogoTile src={project.icon} fallback={Box} size="lg" />
        <h3 className="text-2xl font-bold tracking-tight text-foreground">
          {t(`projects.${project.key}.title`)}
        </h3>
        {project.key === "mxtrue" && (
          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-400/15 dark:text-amber-400">
            {t("projectsPage.privateBeta")}
          </span>
        )}
      </div>
      <p className="flex-1 leading-relaxed text-muted-foreground">
        {t(`projects.${project.key}.description`)}
      </p>
      {project.links && (
        <ul className="flex flex-wrap gap-2">
          {project.links.map((link) => {
            const { icon: Icon, labelKey } = linkConfig[link.type];
            return (
              <li key={link.type}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-[7px] text-[13px] font-semibold text-foreground transition-colors hover:bg-border"
                >
                  <Icon className="size-3.5" />
                  {t(labelKey)}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
}

function ProjectRow({ project, t, subtitleKey }: { project: ProjectEntry; t: T; subtitleKey: "short" | "description" }) {
  return (
    <ListRow
      href={project.links?.[0]?.url}
      icon={<LogoTile src={project.icon} fallback={fallbackGlyph[project.key] ?? Box} />}
      title={t(`projects.${project.key}.title`)}
      subtitle={t(`projects.${project.key}.${subtitleKey}`)}
      meta={platformLabel(project, t)}
    />
  );
}

function TwoColumns({ items, render }: { items: ProjectEntry[]; render: (p: ProjectEntry) => React.ReactNode }) {
  const half = Math.ceil(items.length / 2);
  return (
    <div className="grid gap-x-14 md:grid-cols-2">
      <div>{items.slice(0, half).map(render)}</div>
      <div>{items.slice(half).map(render)}</div>
    </div>
  );
}

export default function ProjectsPage() {
  const t = useTranslations();
  const [showArchived, setShowArchived] = useState(false);
  const tools = activeProjects.filter((p) => !p.featured);

  return (
    <Container className="pb-24">
      <PageHeader
        kicker={t("projectsPage.kicker")}
        title={t("projectsPage.title")}
        description={t("projectsPage.description")}
      />

      <section id="products" className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((p) => (
          <ProductCard key={p.key} project={p} t={t} />
        ))}
      </section>

      <section id="tools" className="pt-16 md:pt-[72px]">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-[28px] font-bold tracking-tight text-foreground">{t("projectsPage.toolsTitle")}</h2>
          <p className="text-sm text-muted-foreground">{t("projectsPage.activeCount", { count: tools.length })}</p>
        </div>
        <TwoColumns
          items={tools}
          render={(p) => <ProjectRow key={p.key} project={p} t={t} subtitleKey="short" />}
        />
      </section>

      <section id="archive" className="pt-10">
        <button
          type="button"
          onClick={() => setShowArchived(!showArchived)}
          aria-expanded={showArchived}
          className="flex w-full cursor-pointer items-center gap-3 rounded-xl bg-secondary px-5 py-[18px] text-left transition-colors hover:bg-border"
        >
          <Archive className="size-[18px] text-muted-foreground" aria-hidden />
          <span className="font-semibold text-foreground">{t("projectsPage.archivedTitle")}</span>
          <span className="hidden text-sm text-muted-foreground sm:inline">
            {t("projectsPage.archivedDescription", { count: archivedProjects.length })}
          </span>
          <ChevronDown
            className={`ml-auto size-[18px] text-muted-foreground transition-transform ${showArchived ? "rotate-180" : ""}`}
            aria-hidden
          />
        </button>
        {showArchived && (
          <div className="pt-4">
            <TwoColumns
              items={archivedProjects}
              render={(p) => <ProjectRow key={p.key} project={p} t={t} subtitleKey="description" />}
            />
          </div>
        )}
      </section>
    </Container>
  );
}
