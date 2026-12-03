import type { Locale } from "@/i18n/config";
import { Reveal } from "@/components/ui/Reveal";
import { MarginNote } from "@/components/ui/MarginNote";

export interface TimelineStep {
  number: string;
  title: string;
  description: string;
  duration?: string;
}

interface ConsultationTimelineProps {
  locale: Locale;
  stamp: string;
  heading: string;
  intro: string;
  marginLabel: string;
  marginText: string;
  steps: TimelineStep[];
}

export function ConsultationTimeline({
  stamp,
  heading,
  intro,
  marginLabel,
  marginText,
  steps,
}: ConsultationTimelineProps) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <span className="inline-block rounded-[4px] border border-ink/30 bg-paper px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
            {stamp}
          </span>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {intro}
          </p>
          <MarginNote label={marginLabel} accent="sea" className="mt-8">
            {marginText}
          </MarginNote>
        </div>
      </div>

      <div className="lg:col-span-7">
        <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-8">
          {steps.map((step) => (
            <li key={step.number} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-olive bg-paper sm:-left-[39px]"
              />
              <Reveal>
                <div className="rounded-[5px] border border-line bg-surface p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-serif text-sm text-olive">
                      {step.number}
                    </span>
                    {step.duration ? (
                      <span className="rounded-[3px] border border-line bg-paper px-2.5 py-0.5 text-xs font-medium text-ink-muted">
                        {step.duration}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 font-serif text-xl text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
