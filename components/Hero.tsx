"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Download, Github, Linkedin } from "lucide-react";
import Container from "@/components/Container";
import XLogo from "@/components/XLogo";
import { cvUrl, socialLinks } from "@/lib/links";

const socials = [
  { name: "LinkedIn", href: socialLinks.linkedin, icon: Linkedin, size: "size-[18px]" },
  { name: "GitHub", href: socialLinks.github, icon: Github, size: "size-[18px]" },
  { name: "X", href: socialLinks.x, icon: XLogo, size: "size-4" },
];

export default function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <Container
      as="section"
      id="hero"
      className="flex flex-col-reverse items-center gap-12 pt-12 pb-14 md:flex-row md:gap-20 md:pt-20 md:pb-[72px]"
    >
      <div className="flex w-full flex-col gap-5">
        <a
          href="https://www.ozan.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 text-[15px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Image src="/logos/ozan.png" alt="" width={20} height={20} className="size-5 rounded-full" />
          {t("eyebrow")}
        </a>
        <h1 className="text-5xl leading-none font-bold tracking-[-0.035em] text-foreground md:text-[72px]">
          {t("name")}
        </h1>
        <p className="max-w-[720px] text-lg leading-[1.55] text-muted-foreground md:text-[21px]">
          {t("lede")}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-3">
          <a
            href={cvUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[9px] bg-foreground px-5 py-3 text-[15px] font-semibold text-background transition-opacity hover:opacity-90"
          >
            <Download className="size-4" aria-hidden />
            {t("downloadCV")}
          </a>
          <span className="mx-1 hidden h-7 w-px bg-border sm:block" aria-hidden />
          {socials.map(({ name, href, icon: Icon, size }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="grid size-11 place-items-center rounded-[9px] border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Icon className={size} aria-hidden />
            </a>
          ))}
        </div>
      </div>

      <div className="relative w-full max-w-[380px] shrink-0 pb-2 pl-10">
        <div className="relative aspect-[340/380] overflow-hidden rounded-[20px] bg-secondary">
          <Image
            src="/profile.png"
            alt="Harun Sokullu"
            fill
            sizes="340px"
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute bottom-0 left-0 flex items-center gap-3 rounded-[14px] border border-border bg-card py-3 pr-4 pl-3 shadow-[0_8px_24px_rgba(15,17,21,0.08)]">
          <Image
            src="/logos/ieee.jpg"
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-[10px]"
          />
          <div>
            <p className="text-[15px] font-semibold text-foreground">{t("badgeTitle")}</p>
            <p className="text-[13px] text-muted-foreground">{t("badgeSub")}</p>
          </div>
        </div>
      </div>
    </Container>
  );
}
