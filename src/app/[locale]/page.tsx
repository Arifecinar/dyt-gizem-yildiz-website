import { notFound } from "next/navigation";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/i18n/routes";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroBotanicalIllustration } from "@/components/illustrations/BotanicalIllustrations";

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

  return (
    <section className="border-b border-line bg-paper py-14 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-[4px] border border-ink/30 bg-surface px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
              {dict.stageShell.badge}
            </span>
            <h1 className="mt-6 font-serif text-4xl leading-[1.12] text-ink sm:text-5xl lg:text-6xl">
              {dict.stageShell.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-[1.65] text-ink-muted">
              {dict.stageShell.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Button href={getLocalizedPath("contact", locale)} size="lg">
                {dict.stageShell.primaryCta}
              </Button>
              <Button
                href={getLocalizedPath("calendar", locale)}
                variant="secondary"
                size="lg"
              >
                {dict.stageShell.secondaryCta}
              </Button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroBotanicalIllustration
              alt={
                locale === "tr"
                  ? "Defter sayfası üzerinde zeytin dalı, narenciye ve tabak çizimi"
                  : "Notebook page line drawing featuring an olive branch, citrus, and plate"
              }
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
