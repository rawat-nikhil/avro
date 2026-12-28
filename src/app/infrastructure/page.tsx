import type { Metadata } from "next";
import Image from "next/image";
import {
  infrastructureMachining,
  machining,
  moulding,
  plantUtilities,
} from "@/lib/content";
import { ProductImage } from "@/components/ui/ProductImage";
import { StatCard } from "@/components/ui/Card";
import {
  Chapter,
  ChapterHeader,
  ChapterInner,
} from "@/components/sections/Chapter";

export const metadata: Metadata = {
  title: "Infrastructure",
  description:
    "Tool room, mould trials and production moulding in the same building.",
};

export default function InfrastructurePage() {
  return (
    <>
      <Chapter tone="light">
        <ChapterInner wide>
          <ChapterHeader
            eyebrow="Infrastructure"
            title="One of the best tool rooms in Delhi-NCR."
            tagline="Our tool room floor: VMCs, die-sinking EDM, milling, surface grinding, tapping, laser marking and bench assembly, all under one roof."
          />
          <div className="mt-16 grid items-start gap-10 laptop:grid-cols-split-md">
            <ToolRoomImage />
            <SpecTable title="Machining & tooling" rows={machining} />
          </div>
          <p className="mt-8 rounded-lg bg-surface-tile-1 px-6 py-5 text-center typo-caption-strong text-on-dark">
            Fourth VMC being added · VMC tables 600 × 400 to 1000 × 600 mm
          </p>
        </ChapterInner>
      </Chapter>

      <Chapter tone="dark-2">
        <ChapterInner wide>
          <ChapterHeader
            eyebrow={infrastructureMachining.eyebrow}
            title={infrastructureMachining.title}
            onDark
          />
          <MachiningGallery />
        </ChapterInner>
      </Chapter>

      <Chapter tone="dark">
        <ChapterInner wide>
          <ChapterHeader
            eyebrow="Moulding shop & plant utilities"
            title="Trials and production on our own floor."
            tagline="Injection moulding on five machines from 80 to 260 T, so trials, corrections and production run back to back."
            onDark
          />
          <div className="mt-16 grid items-start gap-10 laptop:grid-cols-split-md">
            <MouldingImage />
            <SpecTable title="Moulding & trials" rows={moulding} dark />
          </div>
          <div className="mt-10 grid gap-4 phone:grid-cols-3">
            {plantUtilities.map((u) => (
              <StatCard key={u.value} value={u.value} label={u.label} onDark />
            ))}
          </div>
          <p className="mt-10 text-center typo-body-strong text-on-dark">
            Tool room, mould trials and production moulding sit in the same
            building, so a T0 trial never waits on an outside vendor.
          </p>
        </ChapterInner>
      </Chapter>
    </>
  );
}

function MachiningGallery() {
  return (
    <div className="mt-16 space-y-8">
      <ShopImage
        src="/images/vmc-studio.jpg"
        alt="Vertical machining centre in an enclosed production cell"
      />
      <div className="grid gap-8 laptop:grid-cols-split-md laptop:items-start">
        <p className="typo-body text-body-muted">{infrastructureMachining.body}</p>
        <div className="grid gap-6 phone:grid-cols-2">
          <ProductImage
            src="/images/coolant-cut.jpg"
            alt="Coolant and chips at a cutter during VMC machining"
            width={900}
            height={600}
          />
          <ProductImage
            src="/images/cavity-machining.jpg"
            alt="End mill machining a mould cavity"
            width={900}
            height={600}
          />
        </div>
      </div>
    </div>
  );
}

function ToolRoomImage() {
  return (
    <ShopImage
      src="/images/tool-room.jpg"
      alt="AVRO tool room with machining and assembly benches"
      priority
    />
  );
}

function MouldingImage() {
  return (
    <ShopImage
      src="/images/moulding-machine.jpg"
      alt="Injection moulding machine on the AVRO shop floor"
    />
  );
}

function ShopImage({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-lg">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1068px) 100vw, 60vw"
        className="object-cover"
        priority={priority}
      />
    </div>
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