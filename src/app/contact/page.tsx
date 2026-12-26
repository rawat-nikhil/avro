import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { company } from "@/lib/content";
import { ContactForm } from "@/components/sections/ContactForm";
import { TextLink } from "@/components/ui/Button";
import {
  ContentLock,
  ProductTile,
  TileHeader,
} from "@/components/sections/ProductTile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send part data and get a DFM-backed quotation.",
};

export default function ContactPage() {
  return (
    <>
      <ProductTile tone="light">
        <TileHeader
          eyebrow="Let's build your next tool"
          title="Send us your part data."
          tagline="Get a DFM-backed quotation."
        />
        <ContentLock className="mt-12 grid gap-12 laptop:grid-cols-2">
          <ContactForm />
          <div>
            <dl className="space-y-6">
              <Row label="Works" value={company.address} />
              <Row
                label="Phone / WhatsApp"
                value={
                  <>
                    <TextLink href={company.phoneHref}>{company.phone}</TextLink>
                    <span className="mx-2 text-ink-muted-48">·</span>
                    <TextLink href={company.whatsappHref} external>
                      WhatsApp
                    </TextLink>
                  </>
                }
              />
              <Row
                label="Email"
                value={
                  <>
                    <TextLink href={`mailto:${company.email}`}>
                      {company.email}
                    </TextLink>
                    <span className="mx-2 text-ink-muted-48">·</span>
                    <TextLink href={`mailto:${company.emailAlt}`}>
                      {company.emailAlt}
                    </TextLink>
                  </>
                }
              />
              <Row
                label="Web"
                value={
                  <TextLink href={company.web} external>
                    {company.webLabel}
                  </TextLink>
                }
              />
              <Row label="GSTIN" value={company.gstin} />
            </dl>
            <Image
              src="/images/logo.jpg"
              alt={company.name}
              width={240}
              height={118}
              className="mt-10 h-14 w-auto"
            />
            <p className="typo-caption mt-3 text-ink-muted-80">
              {company.name} — {company.tagline}
            </p>
          </div>
        </ContentLock>
      </ProductTile>
    </>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div>
      <dt className="typo-caption-strong text-primary">{label}</dt>
      <dd className="typo-body mt-1 text-ink">{value}</dd>
    </div>
  );
}
