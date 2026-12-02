import type { MetadataRoute } from "next";
import { defaultLocale, locales } from "@/i18n/config";

const baseUrl = "https://harunsokullu.com";

const routes = ["", "/experience", "/projects", "/media", "/awards"];

export const dynamic = "force-static";

// English (default) has no prefix; other locales are prefixed (next-intl localePrefix: "as-needed").
const url = (locale: string, route: string) =>
  locale === defaultLocale ? `${baseUrl}${route || "/"}` : `${baseUrl}/${locale}${route}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = (route: string) => Object.fromEntries(locales.map((l) => [l, url(l, route)]));

  return routes.flatMap((route) =>
    locales.map((locale) => ({
      url: url(locale, route),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
      alternates: { languages: languages(route) },
    }))
  );
}
