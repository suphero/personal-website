import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export async function siteMetadata(locale: string): Promise<Metadata> {
  const messages = await getMessages({ locale });
  const metadata = messages.metadata as { title: string; description: string };

  return {
    metadataBase: new URL("https://harunsokullu.com"),
    title: metadata.title,
    description: metadata.description,
    authors: [{ name: "Harun Sokullu" }],
    keywords: ["Backend", "Team Lead", "Software Engineering", "Open Source", "Enterprise Software"],
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      type: "website",
    },
  };
}

/** The <html> shell shared by the English (root) and locale-prefixed routes. */
export default async function SiteShell({ locale, children }: { locale: string; children: React.ReactNode }) {
  setRequestLocale(locale);
  const messages = await getMessages({ locale });
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={inter.className}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
