"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname() || "/tr";
  const isEn = pathname.startsWith("/en");

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Card stamped className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-citrus-ink">
            {isEn ? "Temporary notice" : "Geçici bir aksaklık"}
          </p>
          <h1 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
            {isEn
              ? "Something did not load as expected"
              : "Sayfa beklenildiği gibi yüklenemedi"}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {isEn
              ? "Please try refreshing this page or return to the home notebook."
              : "Lütfen sayfayı yeniden yüklemeyi deneyin veya ana sayfaya dönün."}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <Button onClick={reset}>
              {isEn ? "Try again" : "Yeniden dene"}
            </Button>
            <Link
              href={isEn ? "/en" : "/tr"}
              className="border-b border-ink pb-0.5 text-sm font-medium text-ink hover:border-olive hover:text-olive"
            >
              {isEn ? "Back to Home" : "Ana Sayfaya Dön"}
            </Link>
          </div>
        </Card>
      </Container>
    </section>
  );
}
