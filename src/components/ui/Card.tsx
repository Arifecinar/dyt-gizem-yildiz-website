import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  stamped?: boolean;
}

export function Card({
  children,
  className = "",
  stamped = false,
}: CardProps) {
  return (
    <div
      className={`rounded-[5px] border border-line bg-surface p-6 sm:p-8 ${
        stamped ? "shadow-[4px_4px_0_0_#d9d1bf]" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
