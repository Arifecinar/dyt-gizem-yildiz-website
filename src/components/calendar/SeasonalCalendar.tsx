"use client";

import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import Link from "next/link";
import seasonsData from "@/data/seasons.json";
import type { Locale } from "@/i18n/config";
import { getLocalizedPath } from "@/i18n/routes";
import { ProduceIcon, type ProduceIconId } from "@/components/icons/ProduceIcons";
import { ArrowRightIcon } from "@/components/icons/UiIcons";

type SeasonKey = "winter" | "spring" | "summer" | "autumn";
type ProduceType = "acik-tarla" | "sera" | "tropik";

interface ProduceItem {
  id: string;
  icon: ProduceIconId;
  ad: { tr: string; en: string };
  tur: ProduceType;
  tepeDonemi: boolean;
  kisaNot: { tr: string; en: string };
  verified: boolean;
}

interface MonthEntry {
  index: number;
  id: string;
  season: SeasonKey;
  name: { tr: string; en: string };
  shortName: { tr: string; en: string };
  seasonLabel: { tr: string; en: string };
  items: ProduceItem[];
}

const months = seasonsData.months as MonthEntry[];

const emptySubscribe = () => () => {};
function getClientMonth(): number {
  return new Date().getMonth();
}
function getServerMonth(): number {
  return 0;
}

const seasonThemes: Record<
  SeasonKey,
  {
    activeTab: string;
    borderAccent: string;
    badge: string;
    iconFrame: string;
  }
> = {
  winter: {
    activeTab: "border-citrus-ink bg-citrus-ink text-surface",
    borderAccent: "border-l-citrus",
    badge: "border-citrus/70 bg-paper text-citrus-ink",
    iconFrame: "border-citrus/60 bg-paper text-citrus-ink",
  },
  spring: {
    activeTab: "border-olive bg-olive text-surface",
    borderAccent: "border-l-olive",
    badge: "border-olive/50 bg-paper text-olive",
    iconFrame: "border-olive/45 bg-paper text-olive",
  },
  summer: {
    activeTab: "border-sea bg-sea text-surface",
    borderAccent: "border-l-sea",
    badge: "border-sea/50 bg-paper text-sea",
    iconFrame: "border-sea/45 bg-paper text-sea",
  },
  autumn: {
    activeTab: "border-olive bg-olive text-surface",
    borderAccent: "border-l-citrus",
    badge: "border-citrus/70 bg-paper text-olive",
    iconFrame: "border-citrus/60 bg-paper text-olive",
  },
};

const copy = {
  tr: {
    tablistLabel: "Aylara göre Antalya mevsim takvimi",
    peakHeading: "Açık Tarla Tepe Dönemi",
    peakSub: "Bu ay açık bahçe ve tarlalarda öne çıkan ürünler",
    yearRoundHeading: "Yıl Boyu Bulunanlar",
    yearRoundSub: "Antalya'da örtü altı sera ve tropik üretimle yıl boyu tezgâhta olanlar",
    typeLabels: {
      "acik-tarla": "Açık tarla",
      sera: "Sera",
      tropik: "Tropik",
    },
    disclaimer:
      "Bu takvim genel bilgilendirme amaçlıdır; ürün bulunabilirliği yıla ve bölgeye göre değişebilir.",
    fullCalendarCta: "12 aylık tam takvimi ve notları incele",
    emptyPeak: "Bu ay için açık tarla tepe dönemi kaydı bulunmuyor.",
  },
  en: {
    tablistLabel: "Antalya seasonal produce calendar by month",
    peakHeading: "Open-Field Peak Season",
    peakSub: "Produce currently in open-field or orchard harvest",
    yearRoundHeading: "Available Year-Round",
    yearRoundSub: "Grown in Antalya greenhouses and tropical areas across seasons",
    typeLabels: {
      "acik-tarla": "Open field",
      sera: "Greenhouse",
      tropik: "Tropical",
    },
    disclaimer:
      "This calendar is for general informational purposes; produce availability may vary by year and region.",
    fullCalendarCta: "Explore the full 12-month calendar",
    emptyPeak: "No open-field peak items are listed for this month.",
  },
} as const;

interface SeasonalCalendarProps {
  locale: Locale;
  compact?: boolean;
}

export function SeasonalCalendar({
  locale,
  compact = false,
}: SeasonalCalendarProps) {
  const clientMonth = useSyncExternalStore(
    emptySubscribe,
    getClientMonth,
    getServerMonth
  );
  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const selectedIndex = manualIndex ?? clientMonth;

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeMonth = months[selectedIndex] ?? months[0];
  const theme = seasonThemes[activeMonth.season];
  const t = copy[locale];

  const peakItems = activeMonth.items.filter((item) => item.tepeDonemi);
  const yearRoundItems = activeMonth.items.filter((item) => !item.tepeDonemi);

  function selectAndFocus(nextIndex: number) {
    const normalized = (nextIndex + months.length) % months.length;
    setManualIndex(normalized);
    tabRefs.current[normalized]?.focus();
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        selectAndFocus(index + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        selectAndFocus(index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectAndFocus(0);
        break;
      case "End":
        event.preventDefault();
        selectAndFocus(months.length - 1);
        break;
    }
  }

  const tabId = (id: string) => `season-tab-${compact ? "compact" : "full"}-${id}`;
  const panelId = `season-panel-${compact ? "compact" : "full"}-${activeMonth.id}`;

  return (
    <div className="rounded-[5px] border border-line bg-surface shadow-[4px_4px_0_0_#d9d1bf]">
      {/* Notebook-style 12-month horizontal tab strip */}
      <div className="border-b border-line bg-paper/70 px-3 pt-3 sm:px-5">
        <div
          role="tablist"
          aria-label={t.tablistLabel}
          className="flex gap-1.5 overflow-x-auto pb-0 [scrollbar-width:thin]"
        >
          {months.map((month, idx) => {
            const isSelected = idx === selectedIndex;
            const monthTheme = seasonThemes[month.season];
            return (
              <button
                key={month.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={tabId(month.id)}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setManualIndex(idx)}
                onKeyDown={(event) => handleTabKeyDown(event, idx)}
                className={`shrink-0 rounded-t-[4px] border border-b-0 px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isSelected
                    ? monthTheme.activeTab
                    : "border-line bg-surface text-ink-muted hover:bg-paper hover:text-ink"
                }`}
              >
                <span className="hidden sm:inline">{month.name[locale]}</span>
                <span className="sm:hidden">{month.shortName[locale]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected month panel */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(activeMonth.id)}
        tabIndex={0}
        className={`border-l-4 p-5 transition-colors duration-300 sm:p-8 ${theme.borderAccent}`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
          <div>
            <span
              className={`inline-block rounded-[4px] border px-2.5 py-0.5 text-xs font-medium tracking-wide uppercase ${theme.badge}`}
            >
              {activeMonth.seasonLabel[locale]}
            </span>
            <h3 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
              {activeMonth.name[locale]}
            </h3>
          </div>
          {compact ? (
            <Link
              href={getLocalizedPath("calendar", locale)}
              className="group inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-sm font-medium text-ink transition-colors hover:border-olive hover:text-olive"
            >
              <span>{t.fullCalendarCta}</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
            </Link>
          ) : null}
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Open-field peak season */}
          <div className="lg:col-span-7">
            <div className="mb-4">
              <h4 className="font-serif text-xl text-ink">{t.peakHeading}</h4>
              <p className="mt-0.5 text-sm text-ink-muted">{t.peakSub}</p>
            </div>

            {peakItems.length === 0 ? (
              <p className="rounded-[4px] border border-line bg-paper px-4 py-3 text-sm text-ink-muted">
                {t.emptyPeak}
              </p>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2">
                {peakItems.map((item, idx) => (
                  <li
                    key={`${activeMonth.id}-${item.id}`}
                    className={`flex flex-col justify-between rounded-[4px] border border-line bg-paper p-4 ${
                      idx === 0 && peakItems.length % 2 === 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border transition-colors duration-300 ${theme.iconFrame}`}
                      >
                        <ProduceIcon icon={item.icon} className="h-6 w-6" />
                      </span>
                      <div>
                        <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-ink-muted">
                          {t.typeLabels[item.tur]}
                        </span>
                        <p className="font-serif text-lg leading-snug text-ink">
                          {item.ad[locale]}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {item.kisaNot[locale]}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Year-round greenhouse & tropical list */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-[4px] border border-line bg-paper/75 p-5">
              <h4 className="font-serif text-lg text-ink">
                {t.yearRoundHeading}
              </h4>
              <p className="mt-1 text-sm text-ink-muted">{t.yearRoundSub}</p>

              <ul className="mt-4 divide-y divide-line">
                {yearRoundItems.map((item) => (
                  <li
                    key={`${activeMonth.id}-${item.id}`}
                    className="flex items-start gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-line bg-surface text-ink-muted">
                      <ProduceIcon icon={item.icon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-ink">
                          {item.ad[locale]}
                        </p>
                        <span className="rounded-[3px] border border-line bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-muted">
                          {t.typeLabels[item.tur]}
                        </span>
                      </div>
                      {!compact ? (
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          {item.kisaNot[locale]}
                        </p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
          {t.disclaimer}
        </p>
      </div>
    </div>
  );
}
