import Image from "next/image";
import { CountUp } from "@/components/ui/CountUp";
import { cn } from "@/lib/cn";

export function UtilityCard({
  title,
  body,
  className,
}: {
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "rounded-lg border border-hairline bg-canvas p-6",
        className,
      )}
    >
      <h3 className="typo-body-strong text-ink">{title}</h3>
      <p className="typo-body mt-2 text-ink-muted-80">{body}</p>
    </article>
  );
}

export function PhotoCard({
  src,
  alt,
  title,
  priority,
}: {
  src: string;
  alt: string;
  title: string;
  priority?: boolean;
}) {
  return (
    <article className="relative rounded-lg border border-hairline bg-canvas p-6 shadow-card transition duration-500 ease-in-out hover:z-10 hover:scale-101 hover:shadow-product motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:hover:shadow-card">
      <div className="relative aspect-square overflow-hidden rounded-sm bg-canvas-parchment">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1068px) 50vw, 25vw"
          className="object-cover"
          priority={priority}
        />
      </div>
      <h3 className="typo-body-strong mt-4 text-ink">{title}</h3>
    </article>
  );
}

export function StatCard({
  value,
  label,
  onDark,
  delay,
}: {
  value: string;
  label: string;
  onDark?: boolean;
  delay?: number;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border p-6",
        onDark
          ? "border-white/10 bg-surface-tile-2"
          : "border-hairline bg-canvas",
      )}
    >
      <p
        className={cn(
          "typo-display tracking-tight",
          onDark ? "text-on-dark" : "text-ink",
        )}
      >
        <CountUp value={value} delay={delay} />
      </p>
      <p
        className={cn(
          "typo-caption mt-2",
          onDark ? "text-body-muted" : "text-ink-muted-80",
        )}
      >
        {label}
      </p>
    </div>
  );
}
