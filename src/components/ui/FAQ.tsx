"use client";

import { useId, useState } from "react";
import { ChevronDownIcon } from "@/components/icons/UiIcons";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FaqItem[];
  allowMultiple?: boolean;
}

export function FAQ({ items, allowMultiple = false }: FAQProps) {
  const baseId = useId();
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  function toggleItem(index: number) {
    setOpenIndices((prev) => {
      const isOpen = prev.includes(index);
      if (isOpen) {
        return prev.filter((item) => item !== index);
      }
      return allowMultiple ? [...prev, index] : [index];
    });
  }

  return (
    <div className="divide-y divide-line rounded-[5px] border border-line bg-surface">
      {items.map((item, index) => {
        const isOpen = openIndices.includes(index);
        const buttonId = `${baseId}-btn-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question}>
            <h3 className="font-sans text-base font-medium sm:text-lg">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-ink transition-colors hover:bg-paper/70 sm:px-6 sm:py-5"
              >
                <span>{item.question}</span>
                <ChevronDownIcon
                  className={`h-4 w-4 shrink-0 text-olive transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-line/70 bg-paper/45 px-5 py-4 text-base leading-[1.65] text-ink-muted sm:px-6 sm:py-5"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
