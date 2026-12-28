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

export function Chapter({
  tone = "light",
  id,
  className,
  children,
  padded = true,
  animate = true,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: ReactNode;
  padded?: boolean;
  animate?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "w-full rounded-none",
        tones[tone],
        animate && "chapter-enter",
        padded &&
          "px-6 py-16 tablet:px-12 tablet:py-24 laptop:px-20 laptop:py-section",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function ChapterInner({
  className,
  children,
  wide,
}: {
  className?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        wide ? "max-w-360" : "max-w-245",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ChapterHeader({
  as: Heading = "h2",
  eyebrow,
  title,
  tagline,
  align = "left",
  onDark,
}: {
  as?: "h1" | "h2";
  eyebrow?: string;
  title: string;
  tagline?: string;
  align?: "center" | "left";
  onDark?: boolean;
}) {
  return (
    <header
      className={cn(
        "max-w-245",
        align === "center" && "mx-auto text-center",
        align === "left" && "text-left",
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
      <Heading className="typo-display">{title}</Heading>
      {tagline ? (
        <p
          className={cn(
            "typo-lead mt-5 max-w-lead-wide",
            onDark ? "text-body-muted" : "text-ink-muted-80",
          )}
        >
          {tagline}
        </p>
      ) : null}
    </header>
  );
}