import Hero from "@/components/Hero";
import HomeDoors from "@/components/HomeDoors";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <HomeDoors />
    </>
  );
}
