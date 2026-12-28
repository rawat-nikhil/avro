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
import { Chapter, ChapterInner } from "@/components/sections/Chapter";

export function HomeHero() {
  return (
    <Chapter tone="black" padded={false} className="relative min-h-hero overflow-hidden">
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
        <h1 className="typo-hero mt-5 max-w-heading-tight text-on-dark">
          {company.headline}
        </h1>
        <p className="typo-lead mt-5 max-w-lead-wide text-body-muted">
          {company.lead}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <PillLink href="/about">Learn more</PillLink>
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
              <div className="absolute inset-0 bg-surface-black/35 transition duration-500 group-hover:bg-surface-black/25" />
            </div>
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <p className="typo-eyebrow text-primary-on-dark">{chapter.eyebrow}</p>
              <h2 className="typo-display-md mt-3 text-on-dark">{chapter.title}</h2>
              <span className="typo-caption-strong mt-4 text-primary-on-dark">
                Explore →
              </span>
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
          {stats.map((s) => (
            <li key={s.value} className="text-center tablet:text-left">
              <p className="typo-display text-ink">{s.value}</p>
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
    <Chapter tone="light">
      <ChapterInner wide>
        <p className="typo-eyebrow text-primary">How we work</p>
        <h2 className="typo-display mt-4">Typical engagement</h2>
        <ol className="mt-12 flex flex-wrap items-center gap-4 laptop:gap-6">
          {engagementSteps.map((step, i) => (
            <li key={step} className="flex items-center gap-4 laptop:gap-6">
              <span className="typo-body-strong text-ink">{step}</span>
              {i < engagementSteps.length - 1 ? (
                <span
                  className="typo-caption text-ink-muted-48"
                  aria-hidden
                >
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <PillLink href="/capabilities" variant="secondary">
            See capabilities
          </PillLink>
        </div>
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