"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { formatMonthYear } from "@/lib/date";
import { mediaStories } from "@/lib/media";

export default function MediaPage() {
  const t = useTranslations();

  return (
    <Container className="pb-24">
      <PageHeader
        kicker={t("mediaPage.kicker")}
        title={t("mediaPage.title")}
        description={t("mediaPage.description")}
      />

      <div className="border-b border-border">
        {mediaStories.map((story) => (
          <article
            key={story.key}
            id={story.key}
            className="flex flex-col gap-3 border-t border-border py-9 md:flex-row md:gap-16"
          >
            <p className="shrink-0 text-[15px] font-semibold text-faint md:w-[200px]">
              {formatMonthYear(story.date, t)}
            </p>
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-[26px]">
                {t(`media.stories.${story.key}.title`)}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-faint">{t("mediaPage.appearedIn")}</span>
                {story.outlets.map((outlet) => (
                  <a
                    key={outlet.url}
                    href={outlet.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-[7px] text-[13px] font-semibold text-foreground transition-colors hover:bg-border"
                  >
                    {outlet.name}
                    <ArrowUpRight className="size-[13px] text-muted-foreground" aria-hidden />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
