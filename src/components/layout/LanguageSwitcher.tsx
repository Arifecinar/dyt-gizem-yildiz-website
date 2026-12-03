"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { switchLocalePath } from "@/i18n/routes";

interface LanguageSwitcherProps {
  locale: Locale;
  labels: Dictionary["common"]["languageSwitcher"];
}

export function LanguageSwitcher({ locale, labels }: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;
  const trHref = switchLocalePath(pathname, "tr");
  const enHref = switchLocalePath(pathname, "en");

  return (
    <div
      role="group"
      aria-label={labels.label}
      className="inline-flex items-center rounded-[4px] border border-line bg-surface p-0.5 text-xs font-medium"
    >
      <Link
        href={trHref}
        hrefLang="tr"
        aria-label={labels.switchToTr}
        aria-current={locale === "tr" ? "page" : undefined}
        className={`rounded-[3px] px-2.5 py-1 transition-colors ${
          locale === "tr"
            ? "bg-ink text-surface"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        {labels.tr}
      </Link>
      <Link
        href={enHref}
        hrefLang="en"
        aria-label={labels.switchToEn}
        aria-current={locale === "en" ? "page" : undefined}
        className={`rounded-[3px] px-2.5 py-1 transition-colors ${
          locale === "en"
            ? "bg-ink text-surface"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        {labels.en}
      </Link>
    </div>
  );
}
