import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons/UiIcons";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonSize = "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  className?: string;
}

type LinkButtonProps = BaseProps & {
  href: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = BaseProps & {
  href?: undefined;
  external?: never;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "rounded-[4px] border border-olive bg-olive text-surface shadow-[3px_3px_0_0_#23291c] transition-[transform,box-shadow,background-color] duration-200 hover:bg-olive-hover motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#23291c]",
  secondary:
    "group inline-flex items-center gap-2 border-b border-ink px-0.5 pb-1 text-ink transition-colors duration-200 hover:border-olive hover:text-olive",
  outline:
    "rounded-[4px] border border-ink bg-surface text-ink shadow-[2px_2px_0_0_#d9d1bf] transition-[transform,box-shadow,background-color] duration-200 hover:bg-paper motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5",
};

const sizeClasses: Record<ButtonVariant, Record<ButtonSize, string>> = {
  primary: {
    md: "px-5 py-2.5 text-sm font-medium",
    lg: "px-6 py-3 text-base font-medium",
  },
  outline: {
    md: "px-5 py-2.5 text-sm font-medium",
    lg: "px-6 py-3 text-base font-medium",
  },
  secondary: {
    md: "text-sm font-medium",
    lg: "text-base font-medium",
  },
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    showArrow = variant === "secondary",
    className = "",
  } = props;

  const classes = [
    "inline-flex items-center justify-center gap-2",
    "disabled:opacity-60 disabled:cursor-not-allowed",
    variantClasses[variant],
    sizeClasses[variant][size],
    className,
  ].join(" ");

  const content = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
      ) : null}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorProps } = props;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = props as NativeButtonProps;
  const { type = "button", ...rest } = buttonProps;
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
