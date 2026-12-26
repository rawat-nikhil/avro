import { PillLink } from "@/components/ui/Button";

export function FloatingBar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 hidden justify-center tablet:flex">
      <div className="pointer-events-auto flex h-16 w-[min(720px,calc(100%-48px))] items-center justify-between rounded-pill border border-black/8 bg-canvas-parchment/80 px-8 backdrop-blur-[20px] backdrop-saturate-[180%]">
        <p className="typo-body text-ink">Get a DFM-backed quotation.</p>
        <PillLink href="/contact">Send part data</PillLink>
      </div>
    </div>
  );
}
