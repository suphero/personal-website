"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { locales } from "@/i18n/config";

export default function LanguageSwitcher() {
  const t = useTranslations("header");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 text-[15px]" role="group" aria-label={t("language")}>
      {locales.map((loc, i) => (
        <span key={loc} className="flex items-center gap-1">
          {i > 0 && <span className="text-faint" aria-hidden>/</span>}
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: loc })}
            aria-pressed={locale === loc}
            aria-label={t(`languages.${loc}`)}
            className={`cursor-pointer transition-colors hover:text-foreground ${
              locale === loc ? "font-semibold text-foreground" : "text-muted-foreground"
            }`}
          >
            {loc.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
