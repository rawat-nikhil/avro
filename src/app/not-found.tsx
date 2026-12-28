import { PillLink } from "@/components/ui/Button";
import { Chapter, ChapterInner } from "@/components/sections/Chapter";

export default function NotFound() {
  return (
    <Chapter tone="light">
      <ChapterInner className="flex min-h-empty flex-col items-center justify-center text-center">
        <p className="typo-eyebrow text-primary">404</p>
        <h1 className="typo-hero mt-4">This page does not exist.</h1>
        <p className="typo-lead mt-4 text-ink-muted-80">
          Check the address, or go back to the company profile.
        </p>
        <div className="mt-8">
          <PillLink href="/">Back to AVRO</PillLink>
        </div>
      </ChapterInner>
    </Chapter>
  );
}