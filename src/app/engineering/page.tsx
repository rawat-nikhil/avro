import type { Metadata } from "next";
import {
  engineering,
  engineeringPage,
  engineeringToolLifeCaption,
  screenToSteel,
} from "@/lib/content";
import { PillLink } from "@/components/ui/Button";
import { UtilityCard } from "@/components/ui/Card";
import { ProductImage } from "@/components/ui/ProductImage";
import {
  Chapter,
  ChapterHeader,
  ChapterInner,
} from "@/components/sections/Chapter";

export const metadata: Metadata = {
  title: "Engineering",
  description: engineeringPage.heroTagline,
};

export default function EngineeringPage() {
  return (
    <>
      <Chapter tone="light">
        <ChapterInner wide>
          <ChapterHeader
            eyebrow={engineeringPage.eyebrow}
            title={engineeringPage.heroTitle}
            tagline={engineeringPage.heroTagline}
          />
          <div className="mt-16 grid items-start gap-12 laptop:grid-cols-split-md">
            <div className="space-y-8">
              <div className="grid gap-5 phone:grid-cols-2">
                {engineering.map((item) => (
                  <UtilityCard key={item.title} title={item.title} body={item.body} />
                ))}
              </div>
              <div>
                <ProductImage
                src="/images/core-cavity-part.jpg"
                alt="Injection mould core and cavity with a moulded housing"
                width={1600}
                height={900}
                />
                <p className="typo-caption mt-4 text-ink-muted-48">
                  {engineeringToolLifeCaption}
                </p>
              </div>
            </div>
            <div>
              <ProductImage
                src="/images/door-seal-clips.jpg"
                alt="Multi-cavity door-seal clips moulded for an automotive sealing program"
                width={1379}
                height={1034}
                priority
              />
              <p className="typo-caption mt-4 text-ink-muted-48">
                Multi-cavity production: door-seal clips moulded for an automotive
                sealing program.
              </p>
            </div>
          </div>
        </ChapterInner>
      </Chapter>

      <Chapter tone="parchment">
        <ChapterInner wide className="grid items-center gap-12 laptop:grid-cols-split-md">
          <div>
            <ChapterHeader
              eyebrow={engineeringPage.eyebrow}
              title={engineeringPage.screenTitle}
              tagline={engineeringPage.screenTagline}
            />
            <div className="mt-10 grid gap-8">
              {screenToSteel.map((item) => (
                <div key={item.title}>
                  <h3 className="typo-body-strong text-ink">{item.title}</h3>
                  <p className="typo-body mt-2 text-ink-muted-80">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
          <ProductImage
            src="/images/cad-slider.jpg"
            alt="CATIA V5 slider and insert detail from a live mould program"
            width={1600}
            height={900}
          />
        </ChapterInner>
      </Chapter>

      <Chapter tone="dark">
        <ChapterInner wide>
          <ChapterHeader
            eyebrow="Tool design"
            title={engineeringPage.toolDesignTitle}
            tagline={engineeringPage.toolDesignTagline}
            onDark
          />
          <div className="mt-16 grid gap-6 laptop:grid-cols-split-lg">
            <ProductImage
              src="/images/mould-base.jpg"
              alt="Mould base with slider packs and weather-seal corner-mould mechanisms"
              width={1600}
              height={900}
            />
            <div className="grid gap-6">
              <ProductImage
                src="/images/four-cavity-studio.jpg"
                alt="Four-cavity injection mould with polished cavities and leader pins"
                width={1600}
                height={900}
              />
              <div className="grid gap-4 phone:grid-cols-2">
                <ProductImage
                  src="/images/mould-detail.jpg"
                  alt="Close detail of a weather-seal mould"
                  width={497}
                  height={287}
                />
                <ProductImage
                  src="/images/mould-cad-open.jpg"
                  alt="Open multi-plate tool design"
                  width={463}
                  height={257}
                />
              </div>
            </div>
          </div>
        </ChapterInner>
      </Chapter>

      <Chapter tone="light">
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