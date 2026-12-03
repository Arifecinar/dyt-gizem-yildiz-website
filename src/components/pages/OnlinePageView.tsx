import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/i18n/routes";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { MarginNote } from "@/components/ui/MarginNote";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultationTimeline } from "@/components/sections/ConsultationTimeline";

interface OnlinePageViewProps {
  locale: Locale;
  dict: Dictionary["online"];
  timeline: Dictionary["home"]["timeline"];
  ctaLabel: string;
}

export function OnlinePageView({
  locale,
  dict,
  timeline,
  ctaLabel,
}: OnlinePageViewProps) {
  return (
    <>
      <PageHero
        stamp={dict.stamp}
        title={dict.title}
        subtitle={dict.subtitle}
        aside={
          <MarginNote label={dict.marginLabel} accent="sea">
            {dict.marginText}
          </MarginNote>
        }
      />

      <Section tone="paper">
        <h2 className="font-serif text-2xl text-ink sm:text-3xl">
          {dict.prepHeading}
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {dict.prepCards.map((card, idx) => (
            <div
              key={card.title}
              className={`rounded-[5px] border border-line bg-surface p-6 ${
                idx === 0 ? "lg:col-span-5" : idx === 1 ? "lg:col-span-4" : "lg:col-span-3"
              }`}
            >
              <span className="text-xs font-semibold tracking-[0.08em] uppercase text-sea">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-serif text-xl text-ink">{card.title}</h3>
              <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <ConsultationTimeline
          locale={locale}
          stamp={timeline.stamp}
          heading={timeline.heading}
          intro={timeline.intro}
          marginLabel={timeline.marginLabel}
          marginText={timeline.marginText}
          steps={timeline.steps}
        />
      </Section>

      <Section tone="paper" bordered={false}>
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl text-ink sm:text-3xl">
                {dict.comparisonHeading}
              </h2>
              <div className="mt-6">
                <Button href={getLocalizedPath("contact", locale)}>
                  {ctaLabel}
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto rounded-[5px] border border-line bg-surface lg:col-span-8">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-line bg-paper">
                    <th className="px-5 py-3.5 font-serif font-normal text-ink">
                      {dict.comparisonHeaders.aspect}
                    </th>
                    <th className="px-5 py-3.5 font-serif font-normal text-ink">
                      {dict.comparisonHeaders.inPerson}
                    </th>
                    <th className="px-5 py-3.5 font-serif font-normal text-ink">
                      {dict.comparisonHeaders.online}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {dict.comparisonRows.map((row) => (
                    <tr key={row.aspect}>
                      <td className="px-5 py-4 font-medium text-ink">
                        {row.aspect}
                      </td>
                      <td className="px-5 py-4 text-ink-muted">
                        {row.inPerson}
                      </td>
                      <td className="px-5 py-4 text-ink-muted">{row.online}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
