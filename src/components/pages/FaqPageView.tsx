import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/i18n/routes";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { MarginNote } from "@/components/ui/MarginNote";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/ui/FAQ";

interface FaqPageViewProps {
  locale: Locale;
  dict: Dictionary["faq"];
}

export function FaqPageView({ locale, dict }: FaqPageViewProps) {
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

      <Section tone="paper" bordered={false}>
        <div className="mx-auto max-w-4xl">
          <FAQ items={dict.items} allowMultiple />
          <div className="mt-10 flex justify-end">
            <Button href={getLocalizedPath("contact", locale)}>
              {dict.ctaLabel}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
