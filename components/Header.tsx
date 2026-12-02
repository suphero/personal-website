"use client";

import { Link, usePathname } from "@/i18n/routing";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { Moon, Sun, Monitor, Check } from "lucide-react";
import { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Container from "@/components/Container";

const navItems = [
  { href: "/", labelKey: "home" },
  { href: "/projects", labelKey: "projects" },
  { href: "/experience", labelKey: "experience" },
  { href: "/media", labelKey: "media" },
  { href: "/awards", labelKey: "awards" },
] as const;

export default function Header() {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const t = useTranslations("header");

  useEffect(() => {
    // next-themes hydration-guard: tema yalnızca istemcide bilinir, bu yüzden
    // mount sonrası bir kez işaretliyoruz (tek seferlik, cascading render değil).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const linkClass = (href: string) =>
    `transition-colors hover:text-foreground ${
      pathname === href ? "font-semibold text-foreground" : "text-muted-foreground"
    }`;

  const themes = [
    { value: "system", icon: Monitor },
    { value: "light", icon: Sun },
    { value: "dark", icon: Moon },
  ] as const;
  const ThemeIcon = themes.find((x) => x.value === theme)?.icon ?? Monitor;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <Container as="nav" className="flex h-[72px] items-center justify-between gap-6 md:h-[82px]">
        <Link href="/" className="text-[17px] font-semibold tracking-tight text-foreground">
          Harun Sokullu
        </Link>

        <div className="flex items-center gap-5 md:gap-8">
          <ul className="hidden items-center gap-8 text-[15px] md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={linkClass(item.href)}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>

          <LanguageSwitcher />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="cursor-pointer rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                aria-label={t("toggleTheme")}
              >
                {mounted ? <ThemeIcon className="size-[18px]" /> : <span className="block size-[18px]" />}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {themes.map(({ value, icon: Icon }) => (
                <DropdownMenuItem key={value} onClick={() => setTheme(value)}>
                  <Icon className="mr-2 size-4" />
                  {t(`theme.${value}`)}
                  {theme === value && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Container>

      {/* Mobil: kalıcı alt satır (ikinci nav satırı) */}
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 border-t border-border px-4 py-2 text-sm md:hidden">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={linkClass(item.href)}>
              {t(item.labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
}
