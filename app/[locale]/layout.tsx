import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell, { siteMetadata } from "@/components/SiteShell";
import { locales } from "@/i18n/config";

// "en" is still generated so old /en/... links keep working; English lives at the root.
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return siteMetadata(locale);
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as (typeof locales)[number])) notFound();
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
