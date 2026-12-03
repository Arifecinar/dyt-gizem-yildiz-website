import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath, type RouteKey } from "@/i18n/routes";
import {
  MailMarkIcon,
  NotebookMarkIcon,
  PhoneMarkIcon,
  PinMarkIcon,
} from "@/components/icons/UiIcons";
import { Container } from "@/components/ui/Container";

interface FooterProps {
  locale: Locale;
  dict: Dictionary["common"];
}

const footerLinks: Array<{ key: RouteKey; labelKey: keyof Dictionary["common"]["nav"] }> = [
  { key: "calendar", labelKey: "calendar" },
  { key: "about", labelKey: "about" },
  { key: "services", labelKey: "services" },
  { key: "online", labelKey: "online" },
  { key: "blog", labelKey: "blog" },
  { key: "faq", labelKey: "faq" },
  { key: "contact", labelKey: "contact" },
];

export function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="mt-auto border-t-2 border-ink/25 bg-surface pt-14 pb-10">
      <Container>
        <div className="border-b border-line pb-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Link
                href={getLocalizedPath("home", locale)}
                className="inline-flex items-center gap-2.5 rounded-[4px] py-1"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-line bg-paper text-olive">
                  <NotebookMarkIcon className="h-5 w-5" />
                </span>
                <span className="font-serif text-lg text-ink">
                  {dict.brandName}
                </span>
              </Link>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
                {dict.footer.aboutText}
              </p>
              <div className="mt-5 rounded-[4px] border border-line border-l-4 border-l-citrus bg-paper p-4 text-xs leading-relaxed text-ink">
                <p className="font-medium">{dict.footer.conceptNotice}</p>
                <p className="mt-1 text-ink-muted">
                  {dict.footer.conceptNoticeOtherLang}
                </p>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-serif text-base text-ink">
                {dict.footer.quickLinksTitle}
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {footerLinks.map(({ key, labelKey }) => (
                  <li key={key}>
                    <Link
                      href={getLocalizedPath(key, locale)}
                      className="text-ink-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                    >
                      {dict.nav[labelKey]}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={getLocalizedPath("privacy", locale)}
                    className="text-ink-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                  >
                    {dict.footer.privacyLink}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h2 className="font-serif text-base text-ink">
                {dict.footer.contactTitle}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-muted">
                <li className="flex items-start gap-2.5">
                  <PinMarkIcon className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
                  <span>{SITE_CONFIG.contact.address[locale]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <PhoneMarkIcon className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MailMarkIcon className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="break-all underline-offset-4 hover:text-ink hover:underline"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{dict.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              {dict.footer.editorLabel}{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-medium text-ink underline-offset-4 hover:underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-line bg-paper px-2.5 py-0.5">
              <span>{dict.footer.lastUpdatedLabel}</span>
              <time
                dateTime={SITE_CONFIG.lastUpdatedIso}
                className="font-medium text-ink"
              >
                {SITE_CONFIG.lastUpdatedFormatted[locale]}
              </time>
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
