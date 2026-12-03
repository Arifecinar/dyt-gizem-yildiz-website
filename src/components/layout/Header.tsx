"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath, type RouteKey } from "@/i18n/routes";
import {
  CloseMarkIcon,
  MenuLinesIcon,
  NotebookMarkIcon,
} from "@/components/icons/UiIcons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary["common"];
}

const navKeys: Array<{ key: RouteKey; labelKey: keyof Dictionary["common"]["nav"] }> = [
  { key: "home", labelKey: "home" },
  { key: "calendar", labelKey: "calendar" },
  { key: "about", labelKey: "about" },
  { key: "services", labelKey: "services" },
  { key: "online", labelKey: "online" },
  { key: "blog", labelKey: "blog" },
  { key: "faq", labelKey: "faq" },
  { key: "contact", labelKey: "contact" },
];

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const menuOpen = openPathname === pathname;

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function isActivePath(href: string, key: RouteKey): boolean {
    if (key === "home") {
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-20">
          <Link
            href={getLocalizedPath("home", locale)}
            className="flex items-center gap-3 rounded-[4px] py-1 pr-2"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-line bg-surface text-olive">
              <NotebookMarkIcon className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-base text-ink sm:text-lg">
                {dict.brandName}
              </span>
              <span className="hidden text-xs text-ink-muted sm:block">
                {dict.brandRole}
              </span>
            </span>
          </Link>

          <nav
            aria-label={locale === "tr" ? "Ana menü" : "Main navigation"}
            className="hidden items-center gap-1 lg:flex"
          >
            {navKeys.map(({ key, labelKey }) => {
              const href = getLocalizedPath(key, locale);
              const active = isActivePath(href, key);
              return (
                <Link
                  key={key}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-[4px] px-2.5 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "border-b-2 border-olive text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {dict.nav[labelKey]}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher locale={locale} labels={dict.languageSwitcher} />
            <Button href={getLocalizedPath("contact", locale)} size="md">
              {dict.nav.appointmentCta}
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher locale={locale} labels={dict.languageSwitcher} />
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? dict.mobileMenu.close : dict.mobileMenu.open}
              onClick={() =>
                setOpenPathname((prev) => (prev === pathname ? null : pathname))
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-line bg-surface text-ink hover:bg-paper"
            >
              {menuOpen ? (
                <CloseMarkIcon className="h-5 w-5" />
              ) : (
                <MenuLinesIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-surface lg:hidden"
        >
          <Container className="py-4">
            <nav
              aria-label={locale === "tr" ? "Mobil menü" : "Mobile navigation"}
              className="flex flex-col gap-1"
            >
              {navKeys.map(({ key, labelKey }) => {
                const href = getLocalizedPath(key, locale);
                const active = isActivePath(href, key);
                return (
                  <Link
                    key={key}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenPathname(null)}
                    className={`rounded-[4px] px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "border-l-2 border-olive bg-paper text-ink"
                        : "text-ink-muted hover:bg-paper hover:text-ink"
                    }`}
                  >
                    {dict.nav[labelKey]}
                  </Link>
                );
              })}
              <div className="mt-3 border-t border-line pt-3">
                <Button
                  href={getLocalizedPath("contact", locale)}
                  className="w-full"
                  onClick={() => setOpenPathname(null)}
                >
                  {dict.nav.appointmentCta}
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
