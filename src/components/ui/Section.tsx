import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionTone = "paper" | "surface";

interface SectionProps {
  children: ReactNode;
  tone?: SectionTone;
  id?: string;
  bordered?: boolean;
  className?: string;
  containerClassName?: string;
}

const toneClasses: Record<SectionTone, string> = {
  paper: "bg-paper",
  surface: "bg-surface",
};

export function Section({
  children,
  tone = "paper",
  id,
  bordered = true,
  className = "",
  containerClassName = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-24 ${toneClasses[tone]} ${
        bordered ? "border-b border-line" : ""
      } ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
