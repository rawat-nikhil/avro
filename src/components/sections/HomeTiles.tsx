import Image from "next/image";
import {
  about,
  capabilities,
  company,
  engagement,
  engineering,
  plantUtilities,
  processSteps,
  products,
  qualityCards,
  stats,
  toolBuilds,
  whyStay,
} from "@/lib/content";
import { PillLink } from "@/components/ui/Button";
import { PhotoCard, StatCard, UtilityCard } from "@/components/ui/Card";
import { ProductImage } from "@/components/ui/ProductImage";
import {
  ContentLock,
  ProductTile,
  TileHeader,
} from "@/components/sections/ProductTile";

export function HeroTile() {
  return (
    <ProductTile tone="light">
      <ContentLock className="flex flex-col items-center text-center">
        <p className="typo-eyebrow text-primary">{company.iso}</p>
        <h1 className="typo-hero mt-5 max-w-[18ch] text-ink">{company.headline}</h1>
        <p className="typo-lead mt-5 max-w-[34ch] text-ink-muted-80">
          {company.lead}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <PillLink href="/about">Learn more</PillLink>
          <PillLink href="/contact" variant="secondary">
            Get a quotation
          </PillLink>
        </div>
        <div className="mt-16 w-full max-w-[720px]">
          <ProductImage
            src="/images/hardtop-seal.jpg"
            alt="Hardtop seal section from an extrusion die program"
            width={1448}
            height={1086}
            priority
          />
          <p className="typo-caption mt-4 text-ink-muted-48">
            Hardtop seal section (D101) from an extrusion die program.
          </p>
        </div>
      </ContentLock>
    </ProductTile>
  );
}

export function ToolRoomTile() {
  return (
    <ProductTile tone="dark" padded={false}>
      <div className="relative min-h-[70vh] overflow-hidden">
        <Image
          src="/images/tool-room.jpg"
          alt="AVRO tool room floor with VMCs, EDM, grinding and bench assembly"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-surface-black/45" />
        <div className="relative z-10 flex min-h-[70vh] flex-col items-center justify-end px-6 py-16 text-center">
          <p className="typo-eyebrow text-primary-on-dark">Infrastructure</p>
          <h2 className="typo-display mt-4 max-w-[18ch] text-on-dark">
            One of the best tool rooms in Delhi-NCR.
          </h2>
          <p className="typo-lead mt-4 max-w-[36ch] text-body-muted">
            VMCs, die-sinking EDM, milling, surface grinding, tapping, laser
            marking and bench assembly, all under one roof.
          </p>
          <div className="mt-8">
            <PillLink href="/infrastructure">See the plant</PillLink>
          </div>
        </div>
      </div>
    </ProductTile>
  );
}

export function AboutTile() {
  return (
    <ProductTile tone="parchment">
      <TileHeader eyebrow={about.eyebrow} title={about.title} />
      <ContentLock className="mt-12 grid gap-10 laptop:grid-cols-[1.2fr_1fr] laptop:items-start">
        <div className="space-y-5">
          {about.paragraphs.map((p) => (
            <p key={p} className="typo-body text-ink-muted-80">
              {p}
            </p>
          ))}
          <p className="typo-body-strong text-ink">{about.callout}</p>
        </div>
        <div className="grid gap-4 phone:grid-cols-2">
          {stats.map((s) => (
            <StatCard key={s.value} value={s.value} label={s.label} />
          ))}
        </div>
      </ContentLock>
    </ProductTile>
  );
}

export function MouldingTile() {
  return (
    <ProductTile tone="dark-2">
      <ContentLock wide className="grid items-center gap-12 laptop:grid-cols-2">
        <div>
          <p className="typo-eyebrow text-primary-on-dark">Moulding shop</p>
          <h2 className="typo-display mt-4">
            Trials, corrections and production, back to back.
          </h2>
          <p className="typo-lead mt-4 text-body-muted">
            Five machines from 80 to 260 T on our own floor. A T0 trial never
            waits on an outside vendor.
          </p>
          <div className="mt-8 grid gap-4 phone:grid-cols-3">
            {plantUtilities.map((u) => (
              <StatCard
                key={u.value}
                value={u.value}
                label={u.label}
                onDark
              />
            ))}
          </div>
        </div>
        <ProductImage
          src="/images/moulding-machine.jpg"
          alt="In-house injection moulding machine"
          width={1856}
          height={696}
        />
      </ContentLock>
    </ProductTile>
  );
}

export function CapabilitiesTile() {
  return (
    <ProductTile tone="light">
      <TileHeader
        eyebrow="What we do"
        title="Six capabilities, one team."
      />
      <ContentLock wide className="mt-12 grid gap-5 phone:grid-cols-2 laptop:grid-cols-3">
        {capabilities.map((c) => (
          <UtilityCard key={c.title} title={c.title} body={c.body} />
        ))}
      </ContentLock>
      <ContentLock className="mt-10">
        <p className="rounded-lg bg-surface-tile-1 px-6 py-5 text-center typo-caption-strong text-on-dark">
          {engagement}
        </p>
      </ContentLock>
      <div className="mt-8 flex justify-center">
        <PillLink href="/capabilities" variant="secondary">
          Explore capabilities
        </PillLink>
      </div>
    </ProductTile>
  );
}

export function EngineeringTile() {
  return (
    <ProductTile tone="dark">
      <ContentLock wide className="grid items-center gap-12 laptop:grid-cols-2">
        <div>
          <p className="typo-eyebrow text-primary-on-dark">
            Design & engineering
          </p>
          <h2 className="typo-display mt-4">Engineered before it is machined.</h2>
          <div className="mt-8 grid gap-4">
            {engineering.map((item) => (
              <div key={item.title}>
                <h3 className="typo-body-strong text-on-dark">{item.title}</h3>
                <p className="typo-body mt-1 text-body-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <ProductImage
            src="/images/door-seal-clips.jpg"
            alt="Multi-cavity door-seal clips moulded for an automotive sealing program"
            width={1379}
            height={1034}
          />
          <p className="typo-caption mt-4 text-body-muted">
            Multi-cavity production: door-seal clips moulded for an automotive
            sealing program.
          </p>
        </div>
      </ContentLock>
    </ProductTile>
  );
}

export function CadTile() {
  return (
    <ProductTile tone="parchment">
      <TileHeader
        eyebrow="From screen to steel"
        title="Inside a live tool design."
        tagline="Slider and insert detail from a live mould program, designed in CATIA V5."
      />
      <ContentLock wide className="mt-12 grid gap-6 laptop:grid-cols-[1.4fr_1fr]">
        <ProductImage
          src="/images/cad-slider.jpg"
          alt="CATIA V5 slider and insert detail from a live mould program"
          width={1600}
          height={900}
        />
        <div className="grid gap-6">
          <ProductImage
            src="/images/mould-base.jpg"
            alt="Mould base with slider packs and weather-seal corner-mould mechanisms"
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
      </ContentLock>
    </ProductTile>
  );
}

export function ProductsPreviewTile() {
  return (
    <ProductTile tone="light">
      <TileHeader
        eyebrow="Products & applications"
        title="From our toolroom to the sealing line."
      />
      <ContentLock
        wide
        className="mt-12 grid gap-5 phone:grid-cols-2 laptop:grid-cols-4"
      >
        {products.slice(0, 4).map((p) => (
          <PhotoCard key={p.src} {...p} />
        ))}
      </ContentLock>
      <div className="mt-10 flex justify-center">
        <PillLink href="/products">See all products</PillLink>
      </div>
    </ProductTile>
  );
}

export function ToolBuildsPreviewTile() {
  return (
    <ProductTile tone="dark-3">
      <TileHeader
        eyebrow="Tool builds"
        title="Complete moulds and special-purpose machines."
        onDark
      />
      <ContentLock
        wide
        className="mt-12 grid gap-5 phone:grid-cols-2 laptop:grid-cols-3"
      >
        {toolBuilds.slice(0, 3).map((p) => (
          <PhotoCard key={p.src} {...p} />
        ))}
      </ContentLock>
    </ProductTile>
  );
}

export function QualityTile() {
  return (
    <ProductTile tone="parchment">
      <TileHeader eyebrow="Quality & process" title="Serving quality simply." />
      <ContentLock
        wide
        className="mt-12 grid gap-5 tablet:grid-cols-3"
      >
        {qualityCards.map((c) => (
          <UtilityCard key={c.title} title={c.title} body={c.body} />
        ))}
      </ContentLock>
      <ContentLock
        wide
        className="mt-5 grid gap-5 phone:grid-cols-2 laptop:grid-cols-4"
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
      <ContentLock className="mt-8">
        <p className="text-center typo-body-strong text-ink">{whyStay}</p>
        <div className="mt-6 flex justify-center">
          <PillLink href="/quality" variant="secondary">
            How we work
          </PillLink>
        </div>
      </ContentLock>
    </ProductTile>
  );
}

export function ContactCtaTile() {
  return (
    <ProductTile tone="black">
      <ContentLock className="flex flex-col items-center text-center">
        <p className="typo-eyebrow text-primary-on-dark">
          Let&apos;s build your next tool
        </p>
        <h2 className="typo-hero mt-5 max-w-[16ch]">
          Send us your part data.
        </h2>
        <p className="typo-lead mt-4 text-body-muted">
          Get a DFM-backed quotation.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <PillLink href="/contact" variant="store">
            Request a quotation
          </PillLink>
          <PillLink href={company.whatsappHref} variant="secondary" external>
            WhatsApp
          </PillLink>
        </div>
      </ContentLock>
    </ProductTile>
  );
}
