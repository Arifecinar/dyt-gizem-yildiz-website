import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/i18n/routes";
import { buildWhatsAppUrl } from "@/config/site";
import { getAllBlogPosts } from "@/lib/blog";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { MarginNote } from "@/components/ui/MarginNote";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ } from "@/components/ui/FAQ";
import { ArrowRightIcon } from "@/components/icons/UiIcons";
import { HeroBotanicalIllustration } from "@/components/illustrations/BotanicalIllustrations";
import { SeasonalCalendar } from "@/components/calendar/SeasonalCalendar";
import { ConsultationTimeline } from "@/components/sections/ConsultationTimeline";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);
  const h = dict.home;
  const posts = getAllBlogPosts(locale).slice(0, 3);
  const [featuredPost, ...sidePosts] = posts;

  return (
    <>
      {/* 1. Asymmetric Editorial Hero */}
      <section className="border-b border-line bg-paper py-14 sm:py-22">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-[4px] border border-ink/30 bg-surface px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
                {h.hero.stamp}
              </span>
              <h1 className="mt-6 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl lg:text-[3.4rem]">
                {h.hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-[1.65] text-ink-muted">
                {h.hero.subtitle}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Button href={getLocalizedPath("contact", locale)} size="lg">
                  {h.hero.primaryCta}
                </Button>
                <Button
                  href={buildWhatsAppUrl(dict.common.whatsapp.defaultMessage)}
                  external
                  variant="secondary"
                  size="lg"
                >
                  {h.hero.secondaryCta}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroBotanicalIllustration alt={h.hero.illustrationAlt} />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Signature Seasonal Calendar Preview */}
      <Section tone="surface">
        <Reveal>
          <div className="mb-8 grid items-end gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-[4px] border border-ink/30 bg-paper px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
                {h.calendarPreview.stamp}
              </span>
              <h2 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">
                {h.calendarPreview.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-ink-muted lg:col-span-5">
              {h.calendarPreview.intro}
            </p>
          </div>
          <SeasonalCalendar locale={locale} compact />
        </Reveal>
      </Section>

      {/* 3. Asymmetric Services Overview */}
      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-[4px] border border-ink/30 bg-surface px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
              {h.servicesOverview.stamp}
            </span>
            <h2 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">
              {h.servicesOverview.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {h.servicesOverview.intro}
            </p>
            <MarginNote
              label={h.servicesOverview.marginLabel}
              accent="citrus"
              className="mt-7"
            >
              {h.servicesOverview.marginText}
            </MarginNote>
            <div className="mt-7">
              <Button
                href={getLocalizedPath("services", locale)}
                variant="secondary"
              >
                {h.servicesOverview.allServicesCta}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-line rounded-[5px] border border-line bg-surface">
              {h.servicesOverview.items.map((item) => (
                <Reveal key={item.number}>
                  <div className="grid gap-3 p-6 sm:grid-cols-12 sm:gap-6 sm:p-7">
                    <div className="sm:col-span-2">
                      <span className="font-serif text-xl text-olive">
                        {item.number}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-serif text-xl text-ink sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 4. First Consultation Timeline */}
      <Section tone="surface">
        <ConsultationTimeline
          locale={locale}
          stamp={h.timeline.stamp}
          heading={h.timeline.heading}
          intro={h.timeline.intro}
          marginLabel={h.timeline.marginLabel}
          marginText={h.timeline.marginText}
          steps={h.timeline.steps}
        />
      </Section>

      {/* 5. About Summary */}
      <Section tone="paper">
        <Reveal>
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-[4px] border border-ink/30 bg-surface px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
                {h.aboutSummary.stamp}
              </span>
              <h2 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">
                {h.aboutSummary.heading}
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-ink-muted sm:text-lg">
                {h.aboutSummary.body}
              </p>
              <div className="mt-7">
                <Button
                  href={getLocalizedPath("about", locale)}
                  variant="secondary"
                >
                  {h.aboutSummary.cta}
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pt-10">
              <MarginNote label={h.aboutSummary.marginLabel} accent="olive">
                {h.aboutSummary.marginText}
              </MarginNote>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 6. Editorial Blog Preview (Asymmetric Magazine Layout) */}
      <Section tone="surface">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <div>
              <span className="inline-block rounded-[4px] border border-ink/30 bg-paper px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
                {h.blogSection.stamp}
              </span>
              <h2 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">
                {h.blogSection.heading}
              </h2>
              <p className="mt-2 max-w-xl text-base text-ink-muted">
                {h.blogSection.intro}
              </p>
            </div>
            <Button
              href={getLocalizedPath("blog", locale)}
              variant="secondary"
            >
              {h.blogSection.allPostsCta}
            </Button>
          </div>

          {featuredPost ? (
            <div className="grid gap-8 lg:grid-cols-12">
              <article className="flex flex-col justify-between rounded-[5px] border border-line bg-paper p-6 shadow-[4px_4px_0_0_#d9d1bf] sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-ink-muted">
                    <span className="rounded-[3px] border border-line bg-surface px-2.5 py-0.5 text-ink">
                      {featuredPost.category}
                    </span>
                    <time dateTime={featuredPost.date}>{featuredPost.date}</time>
                    <span>·</span>
                    <span>{featuredPost.readingTime}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl leading-snug text-ink sm:text-3xl">
                    <Link
                      href={`${getLocalizedPath("blog", locale)}/${featuredPost.slug}`}
                      className="underline-offset-4 hover:text-olive hover:underline"
                    >
                      {featuredPost.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-ink-muted">
                    {featuredPost.summary}
                  </p>
                </div>
                <div className="mt-8">
                  <Link
                    href={`${getLocalizedPath("blog", locale)}/${featuredPost.slug}`}
                    className="group inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-sm font-medium text-ink hover:border-olive hover:text-olive"
                  >
                    <span>{h.blogSection.readMore}</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>

              <div className="divide-y divide-line rounded-[5px] border border-line bg-paper lg:col-span-5">
                {sidePosts.map((post) => (
                  <article key={post.slug} className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      <span className="font-medium text-olive">
                        {post.category}
                      </span>
                      <span>·</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl leading-snug text-ink">
                      <Link
                        href={`${getLocalizedPath("blog", locale)}/${post.slug}`}
                        className="underline-offset-4 hover:text-olive hover:underline"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {post.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </Reveal>
      </Section>

      {/* 7. FAQ Preview */}
      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-block rounded-[4px] border border-ink/30 bg-surface px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
              {h.faqPreview.stamp}
            </span>
            <h2 className="mt-4 font-serif text-3xl text-ink">
              {h.faqPreview.heading}
            </h2>
            <div className="mt-6">
              <Button
                href={getLocalizedPath("faq", locale)}
                variant="secondary"
              >
                {h.faqPreview.allFaqCta}
              </Button>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FAQ items={h.faqPreview.items} />
          </div>
        </div>
      </Section>

      {/* 8. Contact Callout */}
      <Section tone="surface" bordered={false}>
        <div className="rounded-[5px] border border-line bg-paper p-8 shadow-[5px_5px_0_0_#d9d1bf] sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-[4px] border border-ink/30 bg-surface px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
                {h.contactCallout.stamp}
              </span>
              <h2 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">
                {h.contactCallout.heading}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
                {h.contactCallout.body}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 lg:col-span-5 lg:justify-end">
              <Button href={getLocalizedPath("contact", locale)} size="lg">
                {h.contactCallout.primaryCta}
              </Button>
              <Button
                href={getLocalizedPath("online", locale)}
                variant="secondary"
              >
                {h.contactCallout.secondaryCta}
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
