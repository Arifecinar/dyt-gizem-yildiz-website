import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Instrument_Sans, Young_Serif } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { isValidLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SITE_CONFIG } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const youngSerif = Young_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    title: {
      default: SITE_CONFIG.titleSuffix[locale],
      template: `%s | ${SITE_CONFIG.brandName[locale]}`,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${instrumentSans.variable} ${youngSerif.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink antialiased">
        <a href="#main-content" className="skip-link">
          {dict.common.skipToContent}
        </a>
        <Header locale={locale} dict={dict.common} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dict={dict.common} />
        <WhatsAppButton labels={dict.common.whatsapp} />
      </body>
    </html>
  );
}
