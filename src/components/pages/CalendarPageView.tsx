import type { Locale } from "@/i18n/config";
import { getLocalizedPath } from "@/i18n/routes";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { MarginNote } from "@/components/ui/MarginNote";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SeasonalCalendar } from "@/components/calendar/SeasonalCalendar";

interface CalendarPageViewProps {
  locale: Locale;
}

const pageCopy = {
  tr: {
    stamp: "Mevsim Defteri · Antalya",
    title: "Antalya Mevsim Takvimi",
    subtitle:
      "Antalya'nın açık tarla hasat dönemleri ile örtü altı ve tropik üretimin yıl boyu devam eden akışını ay ay inceleyin.",
    marginLabel: "Neden iki ayrı liste?",
    marginText:
      "Antalya'da sera ve tropik üretim sayesinde domates, salatalık, biber ve muz gibi ürünler yıl boyunca bulunabilir. Açık tarla tepe dönemi ise ürünlerin doğal mevsiminde yoğunlaştığı haftaları gösterir.",
    ctaHeading: "Mevsime uygun günlük düzeni birlikte planlamak ister misiniz?",
    ctaBody:
      "Görüşmelerde bulunduğunuz bölgedeki ürün çeşitliliğini ve mutfak alışkanlıklarınızı dikkate alarak sade bir çerçeve oluşturuyoruz.",
    ctaPrimary: "Randevu Talebi Oluştur",
    ctaSecondary: "Hizmetleri İncele",
  },
  en: {
    stamp: "Seasonal Notebook · Antalya",
    title: "Antalya Seasonal Produce Calendar",
    subtitle:
      "Explore month by month which local crops reach open-field peak harvest in Antalya and which remain available year-round from greenhouses.",
    marginLabel: "Why two separate lists?",
    marginText:
      "Because Antalya has extensive greenhouse and tropical cultivation, staples like tomatoes, cucumbers, peppers, and bananas appear year-round. The open-field peak section highlights natural seasonal abundance.",
    ctaHeading: "Would you like to build a calm routine around local seasons?",
    ctaBody:
      "During consultations, we keep local market availability and your daily kitchen habits at the center of our planning.",
    ctaPrimary: "Request an Appointment",
    ctaSecondary: "View Services",
  },
} as const;

export function CalendarPageView({ locale }: CalendarPageViewProps) {
  const c = pageCopy[locale];

  return (
    <>
      <PageHero
        stamp={c.stamp}
        title={c.title}
        subtitle={c.subtitle}
        aside={
          <MarginNote label={c.marginLabel} accent="citrus">
            {c.marginText}
          </MarginNote>
        }
      />

      <Section tone="paper">
        <Reveal>
          <SeasonalCalendar locale={locale} />
        </Reveal>
      </Section>

      <Section tone="surface" bordered={false}>
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">
              {c.ctaHeading}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              {c.ctaBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 lg:col-span-4 lg:justify-end">
            <Button href={getLocalizedPath("contact", locale)}>
              {c.ctaPrimary}
            </Button>
            <Button
              href={getLocalizedPath("services", locale)}
              variant="secondary"
            >
              {c.ctaSecondary}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
