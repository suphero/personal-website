"use client";

import { useTranslations } from "next-intl";
import Container from "@/components/Container";
import { socialLinks } from "@/lib/links";

const links = [
  { name: "LinkedIn", href: socialLinks.linkedin },
  { name: "GitHub", href: socialLinks.github },
  { name: "X", href: socialLinks.x },
];

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-border bg-background">
      <Container className="flex flex-col items-center justify-between gap-4 py-7 text-sm text-muted-foreground sm:flex-row">
        <p>{t("copyright", { year: new Date().getFullYear() })}</p>
        <ul className="flex gap-6">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
