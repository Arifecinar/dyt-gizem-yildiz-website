"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/i18n/routes";
import { buildWhatsAppUrl } from "@/config/site";
import { Button } from "@/components/ui/Button";

type SessionType = "in-person" | "online";
type TimeWindow = "morning" | "midday" | "evening";

interface FormErrors {
  fullName?: string;
  phone?: string;
  preferredDay?: string;
  consent?: string;
}

interface AppointmentFormProps {
  locale: Locale;
  copy: Dictionary["contact"]["form"];
}

export function AppointmentForm({ locale, copy }: AppointmentFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [sessionType, setSessionType] = useState<SessionType>("in-person");
  const [preferredDay, setPreferredDay] = useState("");
  const [preferredTime, setPreferredTime] = useState<TimeWindow>("morning");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsAppHref, setWhatsAppHref] = useState<string | null>(null);

  function validate(): FormErrors {
    const next: FormErrors = {};
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      next.fullName = copy.errors.fullNameRequired;
    } else if (trimmedName.length < 2) {
      next.fullName = copy.errors.fullNameShort;
    }

    const trimmedPhone = phone.trim();
    if (trimmedPhone) {
      const digits = trimmedPhone.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        next.phone = copy.errors.phoneInvalid;
      }
    }

    if (!preferredDay.trim()) {
      next.preferredDay = copy.errors.dayRequired;
    }

    if (!consent) {
      next.consent = copy.errors.consentRequired;
    }

    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setWhatsAppHref(null);
      return;
    }

    const t = copy.messageTemplate;
    const typeLabel =
      sessionType === "in-person" ? copy.sessionInPerson : copy.sessionOnline;
    const timeLabel = copy.timeOptions[preferredTime];

    const lines = [
      t.header,
      "",
      `${t.name}: ${fullName.trim()}`,
      `${t.phone}: ${phone.trim() || t.notProvided}`,
      `${t.type}: ${typeLabel}`,
      `${t.day}: ${preferredDay.trim()}`,
      `${t.time}: ${timeLabel}`,
    ];

    if (note.trim()) {
      lines.push(`${t.note}: ${note.trim()}`);
    }

    const url = buildWhatsAppUrl(lines.join("\n"));
    setWhatsAppHref(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "mt-1.5 w-full rounded-[4px] border border-line bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/65 focus:border-olive focus:bg-surface";

  return (
    <div
      id="randevu-formu"
      className="rounded-[5px] border border-line bg-surface p-6 shadow-[4px_4px_0_0_#d9d1bf] sm:p-9"
    >
      <h2 className="font-serif text-2xl text-ink sm:text-3xl">
        {copy.heading}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
        {copy.intro}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="appointment-fullname"
              className="block text-sm font-medium text-ink"
            >
              {copy.fullNameLabel} <span aria-hidden="true">*</span>
            </label>
            <input
              id="appointment-fullname"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder={copy.fullNamePlaceholder}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "error-fullname" : undefined}
              className={inputClass}
            />
            {errors.fullName ? (
              <p
                id="error-fullname"
                role="alert"
                className="mt-1.5 text-xs font-medium text-citrus-ink"
              >
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="appointment-phone"
              className="block text-sm font-medium text-ink"
            >
              {copy.phoneLabel}
            </label>
            <input
              id="appointment-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder={copy.phonePlaceholder}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone" : undefined}
              className={inputClass}
            />
            {errors.phone ? (
              <p
                id="error-phone"
                role="alert"
                className="mt-1.5 text-xs font-medium text-citrus-ink"
              >
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <fieldset>
          <legend className="block text-sm font-medium text-ink">
            {copy.sessionTypeLabel}
          </legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <label
              className={`flex cursor-pointer items-center gap-3 rounded-[4px] border px-4 py-3 text-sm transition-colors ${
                sessionType === "in-person"
                  ? "border-olive bg-paper font-medium text-ink"
                  : "border-line bg-paper/50 text-ink-muted hover:text-ink"
              }`}
            >
              <input
                type="radio"
                name="sessionType"
                value="in-person"
                checked={sessionType === "in-person"}
                onChange={() => setSessionType("in-person")}
                className="h-4 w-4 accent-olive"
              />
              <span>{copy.sessionInPerson}</span>
            </label>

            <label
              className={`flex cursor-pointer items-center gap-3 rounded-[4px] border px-4 py-3 text-sm transition-colors ${
                sessionType === "online"
                  ? "border-olive bg-paper font-medium text-ink"
                  : "border-line bg-paper/50 text-ink-muted hover:text-ink"
              }`}
            >
              <input
                type="radio"
                name="sessionType"
                value="online"
                checked={sessionType === "online"}
                onChange={() => setSessionType("online")}
                className="h-4 w-4 accent-olive"
              />
              <span>{copy.sessionOnline}</span>
            </label>
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="appointment-day"
              className="block text-sm font-medium text-ink"
            >
              {copy.preferredDayLabel} <span aria-hidden="true">*</span>
            </label>
            <input
              id="appointment-day"
              name="preferredDay"
              type="text"
              required
              placeholder={copy.preferredDayPlaceholder}
              value={preferredDay}
              onChange={(e) => setPreferredDay(e.target.value)}
              aria-invalid={Boolean(errors.preferredDay)}
              aria-describedby={errors.preferredDay ? "error-day" : undefined}
              className={inputClass}
            />
            {errors.preferredDay ? (
              <p
                id="error-day"
                role="alert"
                className="mt-1.5 text-xs font-medium text-citrus-ink"
              >
                {errors.preferredDay}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="appointment-time"
              className="block text-sm font-medium text-ink"
            >
              {copy.preferredTimeLabel}
            </label>
            <select
              id="appointment-time"
              name="preferredTime"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value as TimeWindow)}
              className={inputClass}
            >
              <option value="morning">{copy.timeOptions.morning}</option>
              <option value="midday">{copy.timeOptions.midday}</option>
              <option value="evening">{copy.timeOptions.evening}</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="appointment-note"
            className="block text-sm font-medium text-ink"
          >
            {copy.noteLabel}
          </label>
          <textarea
            id="appointment-note"
            name="note"
            rows={3}
            maxLength={500}
            placeholder={copy.notePlaceholder}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            aria-describedby="note-health-warning"
            className={inputClass}
          />
          <p
            id="note-health-warning"
            className="mt-2 rounded-[4px] border border-line border-l-4 border-l-citrus bg-paper px-3.5 py-2.5 text-xs leading-relaxed text-ink"
          >
            {copy.healthWarning}
          </p>
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
            <input
              id="appointment-consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "error-consent" : undefined}
              className="mt-1 h-4 w-4 shrink-0 rounded-[2px] border-line accent-olive"
            />
            <span>
              {copy.consentPrefix}
              <Link
                href={getLocalizedPath("privacy", locale)}
                className="font-medium text-olive underline underline-offset-4 hover:text-ink"
              >
                {copy.consentLinkText}
              </Link>
              <span aria-hidden="true"> *</span>
            </span>
          </label>
          {errors.consent ? (
            <p
              id="error-consent"
              role="alert"
              className="mt-1.5 text-xs font-medium text-citrus-ink"
            >
              {errors.consent}
            </p>
          ) : null}
        </div>

        <div className="pt-2">
          <Button type="submit" size="lg">
            {copy.submitLabel}
          </Button>
        </div>
      </form>

      {whatsAppHref ? (
        <div
          role="status"
          className="mt-6 rounded-[4px] border border-olive bg-paper p-5"
        >
          <p className="font-serif text-lg text-ink">{copy.readyHeading}</p>
          <p className="mt-1 text-sm text-ink-muted">{copy.readyDescription}</p>
          <div className="mt-4">
            <Button href={whatsAppHref} external variant="outline" size="md">
              {copy.openWhatsAppLink}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
