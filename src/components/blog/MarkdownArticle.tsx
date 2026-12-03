import type { ReactNode } from "react";

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export function MarkdownArticle({ content }: { content: string }) {
  const blocks = content
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6 text-[17px] leading-[1.75] text-ink-muted sm:text-[18px]">
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) {
          return (
            <h3
              key={index}
              className="pt-2 font-serif text-xl text-ink sm:text-2xl"
            >
              {block.slice(4)}
            </h3>
          );
        }

        if (block.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="border-t border-line pt-6 font-serif text-2xl text-ink sm:text-[26px]"
            >
              {block.slice(3)}
            </h2>
          );
        }

        if (block.startsWith("> ")) {
          const quoteText = block
            .split("\n")
            .map((line) => line.replace(/^>\s?/, ""))
            .join(" ");
          return (
            <blockquote
              key={index}
              className="rounded-[4px] border border-line border-l-4 border-l-olive bg-surface px-5 py-4 font-serif text-lg leading-relaxed text-ink"
            >
              {renderInline(quoteText)}
            </blockquote>
          );
        }

        const lines = block.split("\n");
        if (lines.every((line) => line.trim().startsWith("- "))) {
          return (
            <ul key={index} className="space-y-2.5 pl-5">
              {lines.map((line, itemIdx) => (
                <li
                  key={itemIdx}
                  className="relative pl-3 before:absolute before:top-[0.65em] before:-left-3 before:h-1.5 before:w-1.5 before:rounded-full before:bg-olive"
                >
                  {renderInline(line.trim().slice(2))}
                </li>
              ))}
            </ul>
          );
        }

        return <p key={index}>{renderInline(block.replace(/\n/g, " "))}</p>;
      })}
    </div>
  );
}
