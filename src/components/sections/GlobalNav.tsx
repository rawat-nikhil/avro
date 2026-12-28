"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/content";
import { cn } from "@/lib/cn";

export function GlobalNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/8 bg-canvas-parchment/80 backdrop-blur-nav backdrop-saturate-180">
      <nav
        className="mx-auto flex h-14 w-full max-w-360 items-center justify-between gap-4 px-5"
        aria-label="Global"
      >
        <Link
          href="/"
          className="flex min-h-11 shrink-0 items-center"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/avro-compact.svg"
            alt="AVRO home"
            width={408}
            height={192}
            className="h-11 w-auto"
            priority
          />
        </Link>

        <ul className="hidden items-center gap-6 laptop:flex laptop:gap-5">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "typo-nav whitespace-nowrap text-ink-muted-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus",
                  pathname === item.href && "text-ink",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <NavActions open={open} setOpen={setOpen} />
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-hairline bg-canvas-parchment laptop:hidden"
        >
          <ul className="flex flex-col px-5 py-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex min-h-11 items-center typo-body",
                    pathname === item.href ? "text-ink" : "text-ink-muted-80",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="mt-2 flex min-h-11 items-center typo-body-strong text-primary"
                onClick={() => setOpen(false)}
              >
                Get a quotation
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}

function NavActions({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean | ((prev: boolean) => boolean)) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Link
        href="/contact"
        className="hidden min-h-11 items-center rounded-pill bg-primary px-5 py-2 typo-caption-strong text-on-primary transition-transform duration-150 ease-out active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus tablet:inline-flex"
      >
        Get a quotation
      </Link>

      <button
        type="button"
        className="relative flex size-11 items-center justify-center laptop:hidden"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className={cn(
            "absolute block h-px w-4 bg-ink transition-transform",
            open ? "rotate-45" : "-translate-y-1",
          )}
        />
        <span
          className={cn(
            "absolute block h-px w-4 bg-ink transition-transform",
            open ? "-rotate-45" : "translate-y-1",
          )}
        />
      </button>
    </div>
  );
}