import { SITE_CONFIG } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { MarginNote } from "@/components/ui/MarginNote";
import {
  MailMarkIcon,
  PhoneMarkIcon,
  PinMarkIcon,
} from "@/components/icons/UiIcons";
import { AppointmentForm } from "@/components/contact/AppointmentForm";

interface ContactPageViewProps {
  locale: Locale;
  dict: Dictionary["contact"];
}

export function ContactPageView({ locale, dict }: ContactPageViewProps) {
  return (
    <>
      <PageHero
        stamp={dict.stamp}
        title={dict.title}
        subtitle={dict.subtitle}
      />

      <Section tone="paper" bordered={false}>
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[5px] border border-line bg-surface p-6 sm:p-7">
              <h2 className="font-serif text-2xl text-ink">
                {dict.infoHeading}
              </h2>
              <dl className="mt-6 space-y-5 text-sm sm:text-base">
                <div className="flex items-start gap-3">
                  <PinMarkIcon className="mt-1 h-4 w-4 shrink-0 text-olive" />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.08em] uppercase text-ink-muted">
                      {dict.addressLabel}
                    </dt>
                    <dd className="mt-0.5 text-ink">
                      {SITE_CONFIG.contact.address[locale]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneMarkIcon className="mt-1 h-4 w-4 shrink-0 text-olive" />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.08em] uppercase text-ink-muted">
                      {dict.phoneLabel}
                    </dt>
                    <dd className="mt-0.5 text-ink">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MailMarkIcon className="mt-1 h-4 w-4 shrink-0 text-olive" />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.08em] uppercase text-ink-muted">
                      {dict.emailLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="break-all text-ink underline underline-offset-4 hover:text-olive"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="border-t border-line pt-4">
                  <dt className="text-xs font-semibold tracking-[0.08em] uppercase text-ink-muted">
                    {dict.hoursLabel}
                  </dt>
                  <dd className="mt-1 text-ink-muted">{dict.hoursValue}</dd>
                </div>
              </dl>
            </div>

            <MarginNote label={dict.stamp} accent="citrus">
              {dict.placeholderNote}
            </MarginNote>
          </div>

          <div className="lg:col-span-7">
            <AppointmentForm locale={locale} copy={dict.form} />
          </div>
        </div>
      </Section>
    </>
  );
}
