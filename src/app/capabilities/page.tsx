import { pageMetadata } from "@/lib/seo";
import { capabilities, engagement, screenToSteel } from "@/lib/content";
import { PillLink } from "@/components/ui/Button";
import { UtilityCard } from "@/components/ui/Card";
import { ProductImage } from "@/components/ui/ProductImage";
import {
  Chapter,
  ChapterHeader,
  ChapterInner,
} from "@/components/sections/Chapter";

export const metadata = pageMetadata("/capabilities");

export default function CapabilitiesPage() {
  return (
    <>
      <Chapter tone="light">
        <ChapterInner wide>
          <ChapterHeader
            as="h1"
            eyebrow="What we do"
            title="Mould design, toolmaking and production."
            tagline="One vendor answers for design, tool build and moulded supply."
          />
          <div className="mt-16 grid gap-5 phone:grid-cols-2 laptop:grid-cols-3">
            {capabilities.map((c) => (
              <UtilityCard key={c.title} title={c.title} body={c.body} />
            ))}
          </div>
          <div className="mt-8">
            <PillLink href="/injection-moulding">Explore plastic injection moulding</PillLink>
          </div>
          <p className="mt-12 rounded-lg bg-surface-tile-1 px-6 py-5 text-center typo-caption-strong text-on-dark">
            {engagement}
          </p>
        </ChapterInner>
      </Chapter>

      <Chapter tone="dark">
        <ChapterInner wide className="grid items-center gap-12 laptop:grid-cols-2">
          <div>
            <ChapterHeader
              eyebrow="From screen to steel"
              title="CATIA V5. Checklist. Then steel."
              onDark
            />
            <div className="mt-10 grid gap-8">
              {screenToSteel.map((item) => (
                <div key={item.title}>
                  <h3 className="typo-body-strong text-on-dark">{item.title}</h3>
                  <p className="typo-body mt-2 text-body-muted">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <PillLink href="/engineering" variant="secondary">
                Engineering detail
              </PillLink>
            </div>
          </div>
          <ProductImage
            src="/images/cad-slider.jpg"
            alt="Slider and insert detail designed in CATIA V5"
            width={1600}
            height={900}
            priority
          />
        </ChapterInner>
      </Chapter>

      <Chapter tone="parchment">
        <ChapterInner className="flex flex-col items-center text-center">
          <h2 className="typo-display">Send part data. Get a DFM-backed quote.</h2>
          <div className="mt-8">
            <PillLink href="/contact">Get a quotation</PillLink>
          </div>
        </ChapterInner>
      </Chapter>
    </>
  );
}