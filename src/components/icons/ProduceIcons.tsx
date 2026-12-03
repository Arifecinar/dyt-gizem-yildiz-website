import type { SVGProps } from "react";

export type ProduceIconId =
  | "narenciye"
  | "avokado"
  | "domates"
  | "salatalik"
  | "biber"
  | "muz"
  | "cilek"
  | "yaprak"
  | "zeytin";

interface ProduceIconProps extends SVGProps<SVGSVGElement> {
  icon: ProduceIconId;
}

const commonProps = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.35",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

export function ProduceIcon({
  icon,
  className = "h-7 w-7",
  ...props
}: ProduceIconProps) {
  switch (icon) {
    case "narenciye":
      return (
        <svg {...commonProps} className={className} {...props}>
          <circle cx="16" cy="17.5" r="9.5" />
          <circle cx="16" cy="17.5" r="6" strokeDasharray="1.5 2.5" />
          <path d="M16 8V4.8" />
          <path d="M16 7.5c2.2-2.2 5-2 6.8-.5-1.6 2-4.2 2.4-6.8.5Z" />
        </svg>
      );

    case "avokado":
      return (
        <svg {...commonProps} className={className} {...props}>
          <path d="M16 4.5c3.5 0 7.5 8.5 7.5 14.5a7.5 7.5 0 1 1-15 0c0-6 4-14.5 7.5-14.5Z" />
          <circle cx="16" cy="19.5" r="3.4" />
          <path d="M16 4.5V3" />
        </svg>
      );

    case "domates":
      return (
        <svg {...commonProps} className={className} {...props}>
          <path d="M16 9.5c-5.5 0-9.5 3.8-9.5 8.8 0 5.2 4 8.7 9.5 8.7s9.5-3.5 9.5-8.7c0-5-4-8.8-9.5-8.8Z" />
          <path d="M16 9.5V5.5" />
          <path d="M16 9.5c-2.2-1.8-4.5-1.5-5.5-.2 1.8.8 3.6 1 5.5.2Z" />
          <path d="M16 9.5c2.2-1.8 4.5-1.5 5.5-.2-1.8.8-3.6 1-5.5.2Z" />
        </svg>
      );

    case "salatalik":
      return (
        <svg {...commonProps} className={className} {...props}>
          <path d="M23.5 6.5c2 2 1.8 6.4-2.8 11l-3.2 3.2c-4.6 4.6-9 4.8-11 2.8s-1.8-6.4 2.8-11l3.2-3.2c4.6-4.6 9-4.8 11-2.8Z" />
          <path d="M12.5 14.5h.01" />
          <path d="M16 12h.01" />
          <path d="M15.5 17.5h.01" />
          <path d="M19.5 14.5h.01" />
          <path d="M23.5 6.5 25.5 4.5" />
        </svg>
      );

    case "biber":
      return (
        <svg {...commonProps} className={className} {...props}>
          <path d="M16 8.5c-4.2 0-7.5 2.4-7.5 6.5 0 5.2 2.4 11.5 5.2 12.2 1 .2 1.7-.4 2.3-1 .6.6 1.3 1.2 2.3 1 2.8-.7 5.2-7 5.2-12.2 0-4.1-3.3-6.5-7.5-6.5Z" />
          <path d="M16 8.5c0-2.5 1-4 2.8-4.5" />
          <path d="M12.5 13c-.6 2.5-.4 5.5.5 8" />
        </svg>
      );

    case "muz":
      return (
        <svg {...commonProps} className={className} {...props}>
          <path d="M23.5 6c1 5.8-1.4 12.6-6.7 17-3.4 2.8-7.8 3.8-11.3 2.5-.7-.3-.8-1.3-.1-1.7 4-2.1 7.6-5.7 9.9-10.3 1.3-2.6 2-5.3 2.1-7.8 0-.7.7-1.2 1.4-1.1l3.6.7c.6.1 1 .4 1.1.7Z" />
          <path d="M18.8 4.4V3" />
        </svg>
      );

    case "cilek":
      return (
        <svg {...commonProps} className={className} {...props}>
          <path d="M16 9.5c-4.8 0-7.8 3.2-7.8 7.2 0 5.2 4.5 10.3 7.8 10.8 3.3-.5 7.8-5.6 7.8-10.8 0-4-3-7.2-7.8-7.2Z" />
          <path d="M16 9.5V5.5" />
          <path d="M11.5 9.2c1.4-1.6 3-1.4 4.5.3 1.5-1.7 3.1-1.9 4.5-.3" />
          <path d="M13 15.2h.01M19 15.2h.01M16 18.5h.01M13.8 21.5h.01M18.2 21.5h.01" />
        </svg>
      );

    case "yaprak":
      return (
        <svg {...commonProps} className={className} {...props}>
          <path d="M7.5 25.5C8 14.5 14.5 7.5 25 6.5c-.5 10.5-6.5 17-17.5 19Z" />
          <path d="M7 26c4.2-4.8 9.2-9.8 15-15" />
          <path d="M13 19.5c0-2.5.4-4.2 1.2-5.8" />
          <path d="M16.2 16.5c2.2 0 4-.4 5.5-1.1" />
        </svg>
      );

    case "zeytin":
      return (
        <svg {...commonProps} className={className} {...props}>
          <path d="M6.5 11.5c5.5-3.2 12-4 19-3" />
          <path d="M11.5 9.6v3.4" />
          <ellipse cx="11.5" cy="18.2" rx="4" ry="5.5" />
          <path d="M20.5 8.5v4" />
          <ellipse cx="20.5" cy="17.8" rx="3.8" ry="5.2" />
          <path d="M14.5 9.2c1.4-2.4 3.8-3.4 6.3-2.6-1.4 2-3.7 3-6.3 2.6Z" />
        </svg>
      );
  }
}
