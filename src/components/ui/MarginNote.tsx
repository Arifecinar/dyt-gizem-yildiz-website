import type { ReactNode } from "react";

interface MarginNoteProps {
  label: string;
  children: ReactNode;
  accent?: "olive" | "citrus" | "sea";
  className?: string;
}

const accentBorders = {
  olive: "border-l-olive",
  citrus: "border-l-citrus",
  sea: "border-l-sea",
};

export function MarginNote({
  label,
  children,
  accent = "olive",
  className = "",
}: MarginNoteProps) {
  return (
    <aside
      aria-label={label}
      className={`rounded-[4px] border border-line border-l-4 ${accentBorders[accent]} bg-surface px-4 py-3.5 text-sm leading-relaxed text-ink-muted ${className}`}
    >
      <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-ink">
        {label}
      </p>
      <div className="mt-1.5">{children}</div>
    </aside>
  );
}
