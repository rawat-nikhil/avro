import type { Metadata } from "next";
import { productStories } from "@/lib/content";
import { PillLink } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import {
  Chapter,
  ChapterHeader,
  ChapterInner,
} from "@/components/sections/Chapter";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Weatherstrip sealing tooling, plastic moulds and moulded plastic components.",
};

export default function ProductsPage() {
  return (
    <>
      <Chapter tone="light">
        <ChapterInner wide>
          <ChapterHeader
            eyebrow="Products & applications"
            title="From our toolroom to the sealing line."
          />
        </ChapterInner>
      </Chapter>

      {productStories.map((story, index) => (
        <Chapter
          key={story.title}
          tone={index % 2 === 0 ? "parchment" : "light"}
        >
          <ChapterInner wide>
            <ChapterHeader
              eyebrow={story.eyebrow}
              title={story.title}
              tagline={story.body}
            />
            <div className="mt-12 grid gap-6 phone:grid-cols-2 laptop:grid-cols-4">
              {story.images.map((img) => (
                <figure
                  key={img.src}
                  className={cn(
                    "feature" in img && img.feature && "phone:col-span-2 laptop:col-span-2",
                  )}
                >
                  <ProductImage
                    src={img.src}
                    alt={img.alt}
                    width={900}
                    height={900}
                  />
                  <figcaption className="typo-caption mt-3 text-ink-muted-48">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </ChapterInner>
        </Chapter>
      ))}

      <Chapter tone="dark">
        <ChapterInner className="flex flex-col items-center text-center">
          <h2 className="typo-display">Need a similar tool?</h2>
          <p className="typo-lead mt-4 text-body-muted">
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