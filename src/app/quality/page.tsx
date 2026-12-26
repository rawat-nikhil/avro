import type { Metadata } from "next";
import { processSteps, qualityCards, whyStay } from "@/lib/content";
import { UtilityCard } from "@/components/ui/Card";
import { PillLink } from "@/components/ui/Button";
import {
  ContentLock,
  ProductTile,
  TileHeader,
} from "@/components/sections/ProductTile";

export const metadata: Metadata = {
  title: "Quality",
  description: "ISO 9001:2015 certified design, machining and moulding.",
};

export default function QualityPage() {
  return (
    <>
      <ProductTile tone="light">
        <TileHeader
          eyebrow="Quality & process"
          title="Serving quality simply."
          tagline="Certified system. Checked at every step. Promises kept visible."
        />
        <ContentLock wide className="mt-12 grid gap-5 tablet:grid-cols-3">
          {qualityCards.map((c) => (
            <UtilityCard key={c.title} title={c.title} body={c.body} />
          ))}
        </ContentLock>
      </ProductTile>

      <ProductTile tone="parchment">
        <TileHeader title="Design. Build. Trial. Supply." />
        <ContentLock
          wide
          className="mt-12 grid gap-5 phone:grid-cols-2 laptop:grid-cols-4"
        >
          {processSteps.map((s) => (
            <article
              key={s.n}
              className="rounded-lg border border-hairline bg-canvas p-6"
            >
              <p className="typo-display text-primary">{s.n}</p>
              <h3 className="typo-body-strong mt-2 text-ink">{s.title}</h3>
              <p className="typo-body mt-2 text-ink-muted-80">{s.body}</p>
            </article>
          ))}
        </ContentLock>
      </ProductTile>

      <ProductTile tone="dark">
        <ContentLock className="flex flex-col items-center text-center">
          <p className="typo-lead-airy max-w-[40ch] text-on-dark">{whyStay}</p>
          <div className="mt-8">
            <PillLink href="/contact">Start a program</PillLink>
          </div>
        </ContentLock>
      </ProductTile>
    </>
  );
}
