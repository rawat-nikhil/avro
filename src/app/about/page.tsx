import type { Metadata } from "next";
import Image from "next/image";
import {
  about,
  company,
  confidentiality,
  programs,
  stats,
} from "@/lib/content";
import { PillLink } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { StatCard } from "@/components/ui/Card";
import {
  ContentLock,
  ProductTile,
  TileHeader,
} from "@/components/sections/ProductTile";

export const metadata: Metadata = {
  title: "About",
  description: about.title,
};

export default function AboutPage() {
  return (
    <>
      <ProductTile tone="light">
        <TileHeader
          eyebrow={about.eyebrow}
          title={about.title}
          tagline={company.lead}
        />
        <ContentLock className="mt-12 space-y-5">
          {about.paragraphs.map((p) => (
            <p key={p} className="typo-body text-ink-muted-80">
              {p}
            </p>
          ))}
          <p className="typo-body-strong text-ink">{about.callout}</p>
        </ContentLock>
      </ProductTile>

      <ProductTile tone="parchment">
        <ContentLock
          wide
          className="grid gap-4 phone:grid-cols-2 laptop:grid-cols-4"
        >
          {stats.map((s) => (
            <StatCard key={s.value} value={s.value} label={s.label} />
          ))}
        </ContentLock>
      </ProductTile>

      <ProductTile tone="dark">
        <TileHeader
          eyebrow="Program experience"
          title="Trusted on automotive sealing programs."
          onDark
        />
        <ContentLock
          wide
          className="mt-12 grid items-start gap-12 laptop:grid-cols-2"
        >
          <ul className="space-y-5">
            {programs.map((item) => (
              <li key={item} className="typo-body text-body-muted">
                {item}
              </li>
            ))}
            <li className="typo-caption-strong text-on-dark">
              {confidentiality}
            </li>
          </ul>
          <div className="grid gap-4">
            <ProductImage
              src="/images/hardtop-seal.jpg"
              alt="Hardtop seal section from an extrusion die program"
              width={1448}
              height={1086}
            />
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
        </ContentLock>
      </ProductTile>

      <ProductTile tone="light">
        <ContentLock className="flex flex-col items-center text-center">
          <Image
            src="/images/logo.jpg"
            alt={company.name}
            width={240}
            height={118}
            className="h-16 w-auto"
          />
          <p className="typo-tagline mt-6 text-ink">{company.name}</p>
          <p className="typo-body mt-2 text-ink-muted-80">{company.tagline}</p>
          <div className="mt-8">
            <PillLink href="/contact">Work with us</PillLink>
          </div>
        </ContentLock>
      </ProductTile>
    </>
  );
}
