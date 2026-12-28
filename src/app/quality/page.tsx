import type { Metadata } from "next";
import { processSteps, qualityCards, whyStay } from "@/lib/content";
import { PillLink } from "@/components/ui/Button";
import { UtilityCard } from "@/components/ui/Card";
import {
  Chapter,
  ChapterHeader,
  ChapterInner,
} from "@/components/sections/Chapter";

export const metadata: Metadata = {
  title: "Quality",
  description: "ISO 9001:2015 certified design, machining and moulding.",
};

export default function QualityPage() {
  return (
    <>
      <Chapter tone="light">
        <ChapterInner wide>
          <ChapterHeader
            eyebrow="Quality & process"
            title="Serving quality simply."
            tagline="Certified system. Checked at every step. Promises kept visible."
          />
          <div className="mt-16 grid gap-5 tablet:grid-cols-3">
            {qualityCards.map((c) => (
              <UtilityCard key={c.title} title={c.title} body={c.body} />
            ))}
          </div>
        </ChapterInner>
      </Chapter>

      <Chapter tone="parchment">
        <ChapterInner wide>
          <ChapterHeader title="Design. Build. Trial. Supply." />
          <ol className="mt-16 grid gap-8 laptop:grid-cols-4">
            {processSteps.map((s) => (
              <li key={s.n} className="border-t border-hairline pt-6">
                <p className="typo-display text-primary">{s.n}</p>
                <h3 className="typo-body-strong mt-3 text-ink">{s.title}</h3>
                <p className="typo-body mt-2 text-ink-muted-80">{s.body}</p>
              </li>
            ))}
          </ol>
        </ChapterInner>
      </Chapter>

      <Chapter tone="dark">
        <ChapterInner className="flex flex-col items-center text-center">
          <p className="typo-lead-airy max-w-quote text-on-dark">{whyStay}</p>
          <div className="mt-8">
            <PillLink href="/contact">Start a program</PillLink>
          </div>
        </ChapterInner>
      </Chapter>
    </>
  );
}