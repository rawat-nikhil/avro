import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "light" | "parchment" | "dark" | "dark-2" | "dark-3" | "black";

const tones: Record<Tone, string> = {
  light: "bg-canvas text-ink",
  parchment: "bg-canvas-parchment text-ink",
  dark: "bg-surface-tile-1 text-on-dark",
  "dark-2": "bg-surface-tile-2 text-on-dark",
  "dark-3": "bg-surface-tile-3 text-on-dark",
  black: "bg-surface-black text-on-dark",
};

export function ProductTile({
  tone = "light",
  id,
  className,
  children,
  padded = true,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: ReactNode;
  padded?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "w-full rounded-none",
        tones[tone],
        padded &&
          "px-6 py-12 tablet:px-12 tablet:py-20 laptop:px-20 laptop:py-[80px]",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function TileHeader({
  eyebrow,
  title,
  tagline,
  align = "center",
  onDark,
}: {
  eyebrow?: string;
  title: string;
  tagline?: string;
  align?: "center" | "left";
  onDark?: boolean;
}) {
  return (
    <header
      className={cn(
        "mx-auto max-w-[980px]",
        align === "center" ? "text-center" : "text-left",
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "typo-eyebrow mb-4",
            onDark ? "text-primary-on-dark" : "text-primary",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className="typo-display">{title}</h2>
      {tagline ? (
        <p
          className={cn(
            "typo-lead mt-4",
            onDark ? "text-body-muted" : "text-ink-muted-80",
          )}
        >
          {tagline}
        </p>
      ) : null}
    </header>
  );
}

export function ContentLock({
  children,
  className,
  wide,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        wide ? "max-w-[1440px]" : "max-w-[980px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
