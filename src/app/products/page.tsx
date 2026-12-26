import type { Metadata } from "next";
import { products, toolBuilds } from "@/lib/content";
import { PhotoCard } from "@/components/ui/Card";
import { PillLink } from "@/components/ui/Button";
import {
  ContentLock,
  ProductTile,
  TileHeader,
} from "@/components/sections/ProductTile";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Weatherstrip sealing tooling, plastic moulds and moulded plastic components.",
};

export default function ProductsPage() {
  return (
    <>
      <ProductTile tone="light">
        <TileHeader
          eyebrow="Products & applications"
          title="From our toolroom to the sealing line."
        />
        <ContentLock
          wide
          className="mt-12 grid gap-5 phone:grid-cols-2 laptop:grid-cols-4"
        >
          {products.map((p, i) => (
            <PhotoCard key={p.src} {...p} priority={i < 4} />
          ))}
        </ContentLock>
      </ProductTile>

      <ProductTile tone="parchment">
        <TileHeader
          eyebrow="Tool builds"
          title="Complete moulds and special-purpose machines."
        />
        <ContentLock
          wide
          className="mt-12 grid gap-5 phone:grid-cols-2 laptop:grid-cols-3"
        >
          {toolBuilds.map((p) => (
            <PhotoCard key={p.src} {...p} />
          ))}
        </ContentLock>
      </ProductTile>

      <ProductTile tone="dark">
        <ContentLock className="flex flex-col items-center text-center">
          <h2 className="typo-display">Need a similar tool?</h2>
          <p className="typo-lead mt-4 text-body-muted">
            Send part data or a sample. We return a DFM-backed quotation.
          </p>
          <div className="mt-8">
            <PillLink href="/contact">Get a quotation</PillLink>
          </div>
        </ContentLock>
      </ProductTile>
    </>
  );
}
