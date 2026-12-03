import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/i18n/routes";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { MarginNote } from "@/components/ui/MarginNote";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface ServicesPageViewProps {
  locale: Locale;
  dict: Dictionary["services"];
}

export function ServicesPageView({ locale, dict }: ServicesPageViewProps) {
  return (
    <>
      <PageHero
        stamp={dict.stamp}
        title={dict.title}
        subtitle={dict.subtitle}
        aside={
          <MarginNote label={dict.marginLabel} accent="olive">
            {dict.marginText}
          </MarginNote>
        }
      />

      <Section tone="paper">
        <div className="space-y-8">
          {dict.items.map((service) => (
            <Reveal key={service.number}>
              <article className="grid gap-6 rounded-[5px] border border-line bg-surface p-6 shadow-[4px_4px_0_0_#d9d1bf] sm:p-9 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <span className="font-serif text-2xl text-olive">
                    {service.number}
                  </span>
                  <h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                </div>

                <div className="border-t border-line pt-6 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <ul className="space-y-3">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-5 text-base leading-relaxed text-ink before:absolute before:top-[0.65em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-olive"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 rounded-[4px] border border-line bg-paper px-4 py-3 text-sm leading-relaxed text-ink-muted">
                    {service.note}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="surface" bordered={false}>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="font-serif text-2xl text-ink sm:text-3xl">
            {dict.ctaHeading}
          </h2>
          <div className="flex flex-wrap items-center gap-5">
            <Button href={getLocalizedPath("contact", locale)}>
              {dict.ctaPrimary}
            </Button>
            <Button href={getLocalizedPath("faq", locale)} variant="secondary">
              {dict.ctaSecondary}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
