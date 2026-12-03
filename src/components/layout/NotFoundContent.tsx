"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/i18n/routes";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface NotFoundContentProps {
  tr: Dictionary["common"]["notFound"];
  en: Dictionary["common"]["notFound"];
}

export function NotFoundContent({ tr, en }: NotFoundContentProps) {
  const pathname = usePathname() || "/tr";
  const locale: Locale = pathname.startsWith("/en") ? "en" : "tr";
  const copy = locale === "en" ? en : tr;

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Card stamped className="mx-auto max-w-2xl text-center">
          <svg
            viewBox="0 0 120 70"
            aria-hidden="true"
            className="mx-auto h-16 w-28 text-olive"
            fill="none"
          >
            <path
              d="M16 54c24-2 46-12 66-34"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M52 40c-6-10-4-20 4-28 10 4 14 14 8 24-4 4-8 5-12 4Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M72 28c10-6 20-4 28 3-4 10-14 13-24 7"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <p className="mt-3 text-xs font-semibold tracking-[0.12em] uppercase text-olive">
            {copy.badge}
          </p>
          <h1 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
            {copy.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {copy.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <Button href={getLocalizedPath("home", locale)}>
              {copy.homeCta}
            </Button>
            <Button
              href={getLocalizedPath("contact", locale)}
              variant="secondary"
            >
              {copy.contactCta}
            </Button>
          </div>
        </Card>
      </Container>
    </section>
  );
}
