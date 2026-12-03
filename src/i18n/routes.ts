import { defaultLocale, type Locale } from "./config";

export const routeSegments = {
  home: { tr: "", en: "" },
  calendar: { tr: "takvim", en: "calendar" },
  about: { tr: "hakkimda", en: "about" },
  services: { tr: "hizmetler", en: "services" },
  online: { tr: "online-danismanlik", en: "online-consulting" },
  blog: { tr: "blog", en: "blog" },
  faq: { tr: "sss", en: "faq" },
  contact: { tr: "iletisim", en: "contact" },
  privacy: { tr: "kvkk-gizlilik", en: "privacy" },
} as const;

export type RouteKey = keyof typeof routeSegments;

export function getLocalizedPath(route: RouteKey, locale: Locale): string {
  const segment = routeSegments[route][locale];
  return segment ? `/${locale}/${segment}` : `/${locale}`;
}

const blogSlugTranslations: Record<string, Record<Locale, string>> = {
  "dengeli-tabak-nedir": {
    tr: "dengeli-tabak-nedir",
    en: "what-is-a-balanced-plate",
  },
  "what-is-a-balanced-plate": {
    tr: "dengeli-tabak-nedir",
    en: "what-is-a-balanced-plate",
  },
  "gebelikte-beslenmeye-genel-bakis": {
    tr: "gebelikte-beslenmeye-genel-bakis",
    en: "overview-of-nutrition-during-pregnancy",
  },
  "overview-of-nutrition-during-pregnancy": {
    tr: "gebelikte-beslenmeye-genel-bakis",
    en: "overview-of-nutrition-during-pregnancy",
  },
  "cocuklarda-saglikli-atistirmaliklar": {
    tr: "cocuklarda-saglikli-atistirmaliklar",
    en: "healthy-snacks-for-children",
  },
  "healthy-snacks-for-children": {
    tr: "cocuklarda-saglikli-atistirmaliklar",
    en: "healthy-snacks-for-children",
  },
};

export function switchLocalePath(
  pathname: string,
  targetLocale: Locale
): string {
  const parts = pathname.split("/").filter(Boolean);
  const currentLocale: Locale =
    parts[0] === "tr" || parts[0] === "en" ? parts[0] : defaultLocale;
  const rest = parts[0] === currentLocale ? parts.slice(1) : parts;

  if (rest.length === 0) {
    return `/${targetLocale}`;
  }

  const firstSegment = rest[0];

  if (firstSegment === "blog" && rest[1]) {
    const mappedSlug =
      blogSlugTranslations[rest[1]]?.[targetLocale] ?? rest[1];
    return `/${targetLocale}/blog/${mappedSlug}`;
  }

  for (const key of Object.keys(routeSegments) as RouteKey[]) {
    if (
      routeSegments[key].tr === firstSegment ||
      routeSegments[key].en === firstSegment
    ) {
      return getLocalizedPath(key, targetLocale);
    }
  }

  return `/${targetLocale}`;
}
