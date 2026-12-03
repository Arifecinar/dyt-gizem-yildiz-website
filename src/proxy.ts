import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, type Locale } from "@/i18n/config";

function detectPreferredLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) {
    return defaultLocale;
  }

  const parsed = acceptLanguage
    .split(",")
    .map((part) => {
      const [langRange, ...params] = part.trim().split(";");
      const qParam = params.find((p) => p.trim().startsWith("q="));
      const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
      return {
        lang: langRange.trim().toLowerCase(),
        q: Number.isFinite(q) ? q : 0,
      };
    })
    .sort((a, b) => b.q - a.q);

  for (const entry of parsed) {
    if (entry.lang.startsWith("tr")) {
      return "tr";
    }
    if (entry.lang.startsWith("en")) {
      return "en";
    }
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    const preferredLocale = detectPreferredLocale(
      request.headers.get("accept-language")
    );
    const url = request.nextUrl.clone();
    url.pathname = `/${preferredLocale}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
