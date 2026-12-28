import type { Metadata } from "next";
import {
  confidentiality,
  programs,
  programsPage,
} from "@/lib/content";
import { PillLink } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import {
  Chapter,
  ChapterHeader,
  ChapterInner,
} from "@/components/sections/Chapter";

export const metadata: Metadata = {
  title: "Programs",
  description: programsPage.title,
};

export default function ProgramsPage() {
  return (
    <>
      <Chapter tone="light">
        <ChapterInner wide>
          <ChapterHeader
            eyebrow={programsPage.eyebrow}
            title={programsPage.title}
          />
          <div className="mt-16 grid items-start gap-12 laptop:grid-cols-2">
            <ul className="space-y-6">
              {programs.map((item) => (
                <li key={item} className="flex gap-4 typo-body text-ink-muted-80">
                  <span
                    className="mt-2 size-2 shrink-0 rounded-full bg-primary"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ProgramsGallery />
          </div>
          <p className="mt-12 max-w-lead-wide rounded-lg border border-hairline bg-canvas-parchment px-6 py-5 typo-body-strong text-ink">
            {confidentiality}
          </p>
        </ChapterInner>
      </Chapter>

      <Chapter tone="dark">
        <ChapterInner className="flex flex-col items-center text-center">
          <h2 className="typo-display">Start a sealing program with us.</h2>
          <p className="typo-lead mt-4 max-w-lead-wide text-body-muted">
            Send part data or a sample. We return a DFM-backed quotation.
          </p>
          <div className="mt-8">
            <PillLink href="/contact">Get a quotation</PillLink>
          </div>
        </ChapterInner>
      </Chapter>
    </>
  );
}

function ProgramsGallery() {
  return (
    <div className="grid gap-4">
      <ProductImage
        src="/images/hardtop-seal.jpg"
        alt="Hardtop seal section from an extrusion die program"
        width={1448}
        height={1086}
        priority
      />
      <p className="typo-caption text-ink-muted-48">
        Hardtop seal section (D101) from an extrusion die program.
      </p>
      <div className="grid grid-cols-2 gap-4">
        <ProductImage
          src="/images/seal-in-hand.jpg"
          alt="Moulded seal joint held in hand"
          width={819}
          height={546}
        />
        <ProductImage
          src="/images/seal-clip-part.jpg"
          alt="Injection-moulded clip for a sealing assembly"
          width={819}
          height={546}
        />
      </div>
    </div>
  );
}