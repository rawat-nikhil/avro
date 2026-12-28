import Image from "next/image";
import Link from "next/link";
import {
  company,
  engagementSteps,
  homeChapters,
  homeShowcase,
  stats,
} from "@/lib/content";
import { PillLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Chapter, ChapterInner } from "@/components/sections/Chapter";

export function HomeHero() {
  return (
    <Chapter
      tone="black"
      padded={false}
      className="relative min-h-hero overflow-hidden"
    >
      <Image
        src="/images/cavity-machining.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-40"
        priority
      />
      <div className="absolute inset-0 bg-surface-black/50" />
      <div className="relative z-10 flex min-h-hero flex-col items-center justify-center px-6 py-24 text-center">
        <p className="typo-eyebrow text-primary-on-dark">{company.iso}</p>
        <h1 className="typo-hero mt-5 text-on-dark">{company.headline}</h1>
        <p className="typo-lead mt-5 text-body-muted">{company.lead}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <PillLink href="/injection-moulding">Injection moulding</PillLink>
          <PillLink href="/contact" variant="secondary">
            Get a quotation
          </PillLink>
        </div>
      </div>
    </Chapter>
  );
}

export function HomeChapterLinks() {
  return (
    <Chapter tone="light">
      <ChapterInner wide className="grid gap-6 laptop:grid-cols-2">
        {homeChapters.map((chapter) => (
          <Link
            key={chapter.href}
            href={chapter.href}
            className="group relative block overflow-hidden rounded-lg bg-surface-tile-1"
          >
            <div className="relative aspect-video w-full">
              <Image
                src={chapter.image}
                alt={chapter.alt}
                fill
                sizes="(max-width: 1068px) 100vw, 50vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div
                className="absolute inset-0 bg-linear-to-t from-surface-black via-surface-black/35 to-transparent"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col p-5 laptop:p-8">
                <p className="typo-eyebrow text-primary-on-dark">
                  {chapter.eyebrow}
                </p>
                <h2 className="typo-display-md mt-2 text-on-dark laptop:mt-3">
                  {chapter.title}
                </h2>
                <span className="typo-caption-strong mt-2 text-primary-on-dark laptop:mt-4">
                  Explore →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </ChapterInner>
    </Chapter>
  );
}

export function HomeShowcase() {
  return (
    <Chapter tone="parchment">
      <ChapterInner wide className="grid gap-10 laptop:grid-cols-2">
        {homeShowcase.map((item) => (
          <figure key={item.src}>
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 1068px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-6">
              <p className="typo-body-strong text-ink">{item.title}</p>
              <p className="typo-body mt-2 text-ink-muted-80">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </ChapterInner>
    </Chapter>
  );
}

export function HomeStats() {
  return (
    <Chapter tone="light">
      <ChapterInner wide>
        <ul className="grid gap-10 tablet:grid-cols-4">
          {stats.map((s, i) => (
            <li key={s.value} className="text-center tablet:text-left">
              <p className="typo-display text-ink">
                <CountUp value={s.value} delay={i * 120} />
              </p>
              <p className="typo-body mt-2 text-ink-muted-80">{s.label}</p>
            </li>
          ))}
        </ul>
      </ChapterInner>
    </Chapter>
  );
}

export function HomeEngagement() {
  return (
    <Chapter tone="parchment">
      <ChapterInner wide className="grid gap-12 laptop:grid-cols-2 laptop:gap-20">
        <div>
          <p className="typo-eyebrow text-primary">How we work</p>
          <h2 className="typo-display mt-4">Typical engagement</h2>
          <p className="typo-body mt-5 max-w-lead text-ink-muted-80">
            From part data to dispatch, on a weekly plan.
          </p>
          <div className="mt-10">
            <PillLink href="/capabilities" variant="secondary">
              See capabilities
            </PillLink>
          </div>
        </div>
        <ol className="mt-12 laptop:mt-0">
          {engagementSteps.map((step) => (
            <li
              key={step.n}
              className="flex gap-x-6 border-t border-hairline py-6 first:border-t-0 first:pt-0 last:pb-0"
            >
              <span
                className="typo-caption-strong tabular-nums text-primary"
                aria-hidden
              >
                {step.n}
              </span>
              <div>
                <h3 className="typo-body-strong text-ink">{step.title}</h3>
                <p className="typo-caption mt-2 text-ink-muted-80">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </ChapterInner>
    </Chapter>
  );
}

export function HomeContactCta() {
  return (
    <Chapter tone="black">
      <ChapterInner className="flex flex-col items-center text-center">
        <p className="typo-eyebrow text-primary-on-dark">
          Let&apos;s build your next tool
        </p>
        <h2 className="typo-hero mt-5 max-w-heading-tight text-on-dark">
          Send us your part data.
        </h2>
        <p className="typo-lead mt-4 text-body-muted">
          Get a DFM-backed quotation.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <PillLink href="/contact" variant="store">
            Request a quotation
          </PillLink>
          <PillLink href={company.whatsappHref} variant="secondary" external>
            WhatsApp
          </PillLink>
        </div>
      </ChapterInner>
    </Chapter>
  );
}
