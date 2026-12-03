import { buildWhatsAppUrl } from "@/config/site";
import type { Dictionary } from "@/i18n/get-dictionary";
import { MessageBubbleIcon } from "@/components/icons/UiIcons";

interface WhatsAppButtonProps {
  labels: Dictionary["common"]["whatsapp"];
}

export function WhatsAppButton({ labels }: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(labels.defaultMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={labels.floatingAriaLabel}
      className="fixed right-4 bottom-4 z-50 inline-flex items-center rounded-[4px] border border-ink bg-surface p-1 text-sm font-medium text-ink shadow-[3px_3px_0_0_#5c6b3a] transition-[transform,box-shadow,background-color] duration-200 hover:bg-paper motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <span className="inline-flex items-center gap-2 rounded-[3px] border border-dashed border-olive/60 px-3 py-1.5">
        <MessageBubbleIcon className="h-4 w-4 shrink-0 text-olive" />
        <span>{labels.floatingLabel}</span>
      </span>
    </a>
  );
}
