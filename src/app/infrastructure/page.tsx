import type { Metadata } from "next";
import {
  machining,
  moulding,
  plantUtilities,
} from "@/lib/content";
import { StatCard } from "@/components/ui/Card";
import { ProductImage } from "@/components/ui/ProductImage";
import {
  ContentLock,
  ProductTile,
  TileHeader,
} from "@/components/sections/ProductTile";

export const metadata: Metadata = {
  title: "Infrastructure",
  description:
    "Tool room, mould trials and production moulding in the same building.",
};

export default function InfrastructurePage() {
  return (
    <>
      <ProductTile tone="light">
        <TileHeader
          eyebrow="Infrastructure"
          title="One of the best tool rooms in Delhi-NCR."
          tagline="Our tool room floor: VMCs, die-sinking EDM, milling, surface grinding, tapping, laser marking and bench assembly, all under one roof."
        />
        <ContentLock wide className="mt-12 grid items-start gap-10 laptop:grid-cols-[1.3fr_1fr]">
          <ProductImage
            src="/images/tool-room.jpg"
            alt="AVRO tool room with machining and assembly benches"
            width={1672}
            height={941}
            priority
          />
          <SpecTable title="Machining & tooling" rows={machining} />
        </ContentLock>
        <ContentLock className="mt-8">
          <p className="rounded-lg bg-surface-tile-1 px-6 py-5 text-center typo-caption-strong text-on-dark">
            Fourth VMC being added · VMC tables 600 × 400 to 1000 × 600 mm
          </p>
        </ContentLock>
      </ProductTile>

      <ProductTile tone="dark">
        <TileHeader
          eyebrow="Moulding shop & plant utilities"
          title="Trials and production on our own floor."
          tagline="Injection moulding on five machines from 80 to 260 T, so trials, corrections and production run back to back."
          onDark
        />
        <ContentLock wide className="mt-12 grid items-start gap-10 laptop:grid-cols-[1.3fr_1fr]">
          <ProductImage
            src="/images/moulding-machine.jpg"
            alt="Injection moulding machine on the AVRO shop floor"
            width={1856}
            height={696}
          />
          <SpecTable title="Moulding & trials" rows={moulding} dark />
        </ContentLock>
        <ContentLock
          wide
          className="mt-10 grid gap-4 phone:grid-cols-3"
        >
          {plantUtilities.map((u) => (
            <StatCard key={u.value} value={u.value} label={u.label} onDark />
          ))}
        </ContentLock>
        <ContentLock className="mt-8">
          <p className="text-center typo-body-strong text-on-dark">
            Tool room, mould trials and production moulding sit in the same
            building, so a T0 trial never waits on an outside vendor.
          </p>
        </ContentLock>
      </ProductTile>
    </>
  );
}

function SpecTable({
  title,
  rows,
  dark,
}: {
  title: string;
  rows: readonly { item: string; value: string }[];
  dark?: boolean;
}) {
  return (
    <div
      className={
        dark
          ? "overflow-hidden rounded-lg border border-white/10"
          : "overflow-hidden rounded-lg border border-hairline bg-canvas"
      }
    >
      <div
        className={
          dark
            ? "bg-surface-black px-6 py-4 typo-body-strong text-on-dark"
            : "bg-surface-tile-1 px-6 py-4 typo-body-strong text-on-dark"
        }
      >
        {title}
      </div>
      <ul>
        {rows.map((row) => (
          <li
            key={row.item}
            className={
              dark
                ? "flex items-baseline justify-between gap-4 border-t border-white/10 px-6 py-3.5"
                : "flex items-baseline justify-between gap-4 border-t border-hairline px-6 py-3.5"
            }
          >
            <span className={dark ? "typo-caption text-body-muted" : "typo-caption text-ink"}>
              {row.item}
            </span>
            {row.value ? (
              <span className="typo-caption-strong text-primary whitespace-nowrap">
                {row.value}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
