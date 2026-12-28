"use client";

import { useEffect, useRef, useState } from "react";

function parseStat(value: string) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  return { amount: Number(match[1]), suffix: match[2] ?? "" };
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export function CountUp({
  value,
  duration = 1400,
  delay = 0,
}: {
  value: string;
  duration?: number;
  delay?: number;
}) {
  const parsed = parseStat(value);
  const [display, setDisplay] = useState(
    parsed ? `0${parsed.suffix}` : value,
  );
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const stat = parseStat(value);
    const el = ref.current;
    if (!stat || !el) return;

    let frame = 0;
    let cancelled = false;

    const run = () => {
      if (started.current || cancelled) return;
      started.current = true;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDisplay(value);
        return;
      }

      const startAt = performance.now() + delay;
      const tick = (now: number) => {
        if (cancelled) return;
        if (now < startAt) {
          frame = requestAnimationFrame(tick);
          return;
        }
        const t = Math.min(1, (now - startAt) / duration);
        const n = Math.round(stat.amount * easeOutCubic(t));
        setDisplay(`${n}${stat.suffix}`);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [value, duration, delay]);

  if (!parsed) return <>{value}</>;

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span className="inline-grid tabular-nums" aria-hidden>
        <span className="invisible col-start-1 row-start-1">{value}</span>
        <span className="col-start-1 row-start-1">{display}</span>
      </span>
    </span>
  );
}
