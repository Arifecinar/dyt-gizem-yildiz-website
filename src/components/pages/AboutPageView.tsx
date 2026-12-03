import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/i18n/routes";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { MarginNote } from "@/components/ui/MarginNote";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface AboutPageViewProps {
  locale: Locale;
  dict: Dictionary["about"];
}

export function AboutPageView({ locale, dict }: AboutPageViewProps) {
  return (
    <>
      <PageHero
        stamp={dict.stamp}
        title={dict.title}
        subtitle={dict.subtitle}
        aside={
          <MarginNote label={dict.marginLabel} accent="citrus">
            {dict.marginText}
          </MarginNote>
        }
      />

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">
              {dict.storyHeading}
            </h2>
          </div>
          <div className="space-y-5 text-base leading-[1.75] text-ink-muted sm:text-[18px] lg:col-span-8">
            {dict.storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl text-ink sm:text-3xl">
                {dict.educationHeading}
              </h2>
            </div>
            <div className="divide-y divide-line rounded-[5px] border border-line bg-paper lg:col-span-8">
              {dict.educationItems.map((item) => (
                <div key={item.title} className="p-6 sm:p-7">
                  <span className="inline-block rounded-[3px] border border-line bg-surface px-2.5 py-0.5 text-xs font-medium text-olive">
                    {item.period}
                  </span>
                  <h3 className="mt-3 font-serif text-xl text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      <Section tone="paper" bordered={false}>
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">
              {dict.areasHeading}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-3 sm:grid-cols-2">
              {dict.areas.map((area) => (
                <li
                  key={area}
                  className="rounded-[4px] border border-line bg-surface p-4 text-base text-ink"
                >
                  {area}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href={getLocalizedPath("services", locale)}>
                {dict.cta}
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
