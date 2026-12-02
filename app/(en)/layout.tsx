import type { Metadata } from "next";
import SiteShell, { siteMetadata } from "@/components/SiteShell";
import { defaultLocale } from "@/i18n/config";

// English is the default locale and is served without a prefix (/, /projects, ...).
export function generateMetadata(): Promise<Metadata> {
  return siteMetadata(defaultLocale);
}

export default function DefaultLocaleLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale={defaultLocale}>{children}</SiteShell>;
}
