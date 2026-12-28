import type { Metadata } from "next";
import Image from "next/image";
import { about, company, stats } from "@/lib/content";
import { PillLink } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/Card";
import {
  Chapter,
  ChapterHeader,
  ChapterInner,
} from "@/components/sections/Chapter";

export const metadata: Metadata = {
  title: "About",
  description: about.title,
};

export default function AboutPage() {
  return (
    <>
      <Chapter tone="light">
        <ChapterInner wide>
          <ChapterHeader
            eyebrow={about.eyebrow}
            title={about.title}
            tagline={company.lead}
          />
          <div className="mt-16 grid gap-12 laptop:grid-cols-split laptop:items-start">
            <div className="space-y-5">
              {about.paragraphs.map((p) => (
                <p key={p} className="typo-body text-ink-muted-80">
                  {p}
                </p>
              ))}
              <p className="typo-body-strong text-ink">{about.callout}</p>
            </div>
            <h2 className="sr-only">Key figures</h2>
            <div className="grid gap-4 phone:grid-cols-2">
              {stats.map((s, i) => (
                <StatCard
                  key={s.value}
                  value={s.value}
                  label={s.label}
                  delay={i * 120}
                />
              ))}
            </div>
          </div>
          <div className="mt-12">
            <PillLink href="/programs" variant="secondary">
              Program experience
            </PillLink>
          </div>
        </ChapterInner>
      </Chapter>

      <Chapter tone="parchment">
        <ChapterInner className="flex flex-col items-center text-center">
          <Image
            src="/images/avro.svg"
            alt={company.name}
            width={418}
            height={209}
            className="h-auto w-64 max-w-full"
          />
          <p className="typo-tagline mt-6 text-ink">{company.name}</p>
          <p className="typo-body mt-2 text-ink-muted-80">{company.tagline}</p>
          <div className="mt-8">
            <PillLink href="/contact">Work with us</PillLink>
          </div>
        </ChapterInner>
      </Chapter>
    </>
  );
}