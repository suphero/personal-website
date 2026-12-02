import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/Hero";
import HomeDoors from "@/components/HomeDoors";
import { defaultLocale } from "@/i18n/config";

export default function Home() {
  setRequestLocale(defaultLocale);
  return (
    <>
      <Hero />
      <HomeDoors />
    </>
  );
}
