import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "store" | "utility";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary rounded-pill px-[22px] py-[11px] typo-body min-h-11",
  secondary:
    "bg-transparent text-primary border border-primary rounded-pill px-[22px] py-[11px] typo-body min-h-11",
  store:
    "bg-primary text-on-primary rounded-pill px-7 py-3.5 typo-button-lg min-h-11",
  utility:
    "bg-ink text-on-dark rounded-sm px-[15px] py-2 typo-caption min-h-11",
};

type Common = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
};

export function Button({
  children,
  className,
  variant = "primary",
  type = "button",
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center text-center transition-transform duration-150 ease-out active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function PillLink({
  href,
  children,
  className,
  variant = "primary",
  external,
}: Common & { href: string; variant?: Variant; external?: boolean }) {
  const classes = cn(
    "inline-flex items-center justify-center text-center transition-transform duration-150 ease-out active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus",
    variants[variant],
    className,
  );

  if (external) {
    return (
      <a href={href} className={classes} rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  onDark,
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  onDark?: boolean;
  className?: string;
  external?: boolean;
}) {
  const classes = cn(
    "typo-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus",
    onDark ? "text-primary-on-dark" : "text-primary",
    className,
  );

  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
