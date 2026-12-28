import Link from "next/link";
import {
  Chapter,
  ChapterHeader,
  ChapterInner,
} from "@/components/sections/Chapter";
import { PillLink } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { company } from "@/lib/content";
import { business, pageMetadata, pages } from "@/lib/seo";

const path = "/injection-moulding";
export const metadata = pageMetadata(path);

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Plastic injection moulding",
  alternateName: "Plastic injection molding",
  url: company.web + path,
  provider: { "@id": business["@id"] },
  description: pages[path].description,
};

export default function InjectionMouldingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }}
      />
      <Chapter>
        <ChapterInner wide className="grid items-center gap-12 laptop:grid-cols-2">
          <div>
            <ChapterHeader
              as="h1"
              eyebrow="Binola, Haryana · Delhi NCR"
              title="Plastic injection moulding near Manesar"
              tagline="AVRO Engineers & Technocrafts designs moulds and produces plastic parts for automotive sealing systems at our ISO 9001:2015 certified facility in the Gurugram–Manesar industrial belt."
            />
            <div className="mt-8">
              <PillLink href="/contact">Request a moulding quote</PillLink>
            </div>
          </div>
          <ProductImage
            src="/images/push-clips.jpg"
            alt="Injection-moulded plastic push clips for automotive seals"
            width={854}
            height={641}
            priority
          />
        </ChapterInner>
      </Chapter>
      <Chapter tone="parchment">
        <ChapterInner>
          <h2 className="typo-display">Can we mould your part?</h2>
          <div className="mt-10 divide-y divide-hairline">
            <section className="py-6">
              <h3 className="typo-lead">Which parts and materials do we work with?</h3>
              <p className="typo-body mt-3 text-ink-muted-80">
                We make push clips, fasteners and cover plates for seal assemblies.
                We process engineering plastics including PA46, PA66 and POM.
                See our <Link className="text-primary" href="/products">moulded components</Link> for
                examples of textured and gloss finishes.
              </p>
            </section>
            <section className="py-6">
              <h3 className="typo-lead">What press sizes are available?</h3>
              <p className="typo-body mt-3 text-ink-muted-80">
                Our <Link className="text-primary" href="/infrastructure">moulding shop</Link> has
                five injection moulding machines ranging from 80 to 260 tonnes of
                clamping force. Share your part dimensions, resin grade and expected
                volumes so we can review the tooling and press requirements.
              </p>
            </section>
            <section className="py-6">
              <h3 className="typo-lead">Can AVRO build the mould and supply production parts?</h3>
              <p className="typo-body mt-3 text-ink-muted-80">
                Yes. Our <Link className="text-primary" href="/engineering">mould design team</Link> reviews
                how the part will fill and release. We machine and assemble the tool
                in Binola, run the first trial (T0) and document corrections.
                After <Link className="text-primary" href="/quality">trial approval</Link>,
                we mould production parts at the same facility.
              </p>
            </section>
          </div>
        </ChapterInner>
      </Chapter>
      <Chapter tone="dark">
        <ChapterInner className="flex flex-col items-center text-center">
          <h2 className="typo-display">What do you need for a quote?</h2>
          <p className="typo-lead mt-5 max-w-lead-wide text-body-muted">
            Start with a 2D drawing, 3D model or physical sample. Mark critical
            dimensions and tell us the finish, quantity and first sample date you
            need. If you only have photos, include measurements and views from
            several angles.
          </p>
          <div className="mt-8">
            <PillLink href="/contact">Discuss your part with AVRO</PillLink>
          </div>
        </ChapterInner>
      </Chapter>
    </>
  );
}
