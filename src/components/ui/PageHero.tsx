import type { ReactNode } from "react";
import { Container } from "./Container";

interface PageHeroProps {
  stamp?: string;
  title: string;
  subtitle?: string;
  aside?: ReactNode;
  children?: ReactNode;
}

export function PageHero({
  stamp,
  title,
  subtitle,
  aside,
  children,
}: PageHeroProps) {
  return (
    <section className="border-b border-line bg-surface py-14 sm:py-20">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className={aside ? "lg:col-span-8" : "lg:col-span-9"}>
            {stamp ? (
              <span className="inline-block rounded-[4px] border border-ink/30 bg-paper px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
                {stamp}
              </span>
            ) : null}
            <h1 className="mt-5 font-serif text-3xl leading-[1.15] text-ink sm:text-5xl">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-muted sm:text-lg">
                {subtitle}
              </p>
            ) : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
          {aside ? <div className="lg:col-span-4">{aside}</div> : null}
        </div>
      </Container>
    </section>
  );
}
