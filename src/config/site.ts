import type { Locale } from "@/i18n/config";

export const SITE_CONFIG = {
  brandName: {
    tr: "Dyt. Gizem Yıldız",
    en: "Dt. Gizem Yıldız",
  },
  titleSuffix: {
    tr: "Dyt. Gizem Yıldız | Beslenme ve Diyet Danışmanlığı",
    en: "Dt. Gizem Yıldız | Nutrition & Dietetics Consultancy",
  },
  // Single source of truth for footer "Last updated" and sitemap
  lastUpdatedIso: "2026-12-03",
  lastUpdatedFormatted: {
    tr: "3 Aralık 2026",
    en: "December 3, 2026",
  },
  contact: {
    phoneDisplay: "+90 5XX XXX XX XX",
    email: "iletisim@dytgizemyildiz.example",
    address: {
      tr: "Muratpaşa, Antalya",
      en: "Muratpaşa, Antalya",
    },
    city: "Antalya",
    district: "Muratpaşa",
    country: "TR",
  },
  siteUrl:
    (process.env.NEXT_PUBLIC_SITE_URL || "https://dytgizemyildiz.example").replace(
      /\/+$/,
      ""
    ),
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(
    /\D/g,
    ""
  ),
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const number = SITE_CONFIG.whatsappNumber;
  const base = number ? `https://wa.me/${number}` : "https://wa.me/";
  if (!message) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getBrandName(locale: Locale): string {
  return SITE_CONFIG.brandName[locale];
}
