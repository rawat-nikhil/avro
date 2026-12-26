"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { company, nav } from "@/lib/content";
import { cn } from "@/lib/cn";

export function GlobalNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <nav
        className="flex h-11 items-center bg-surface-black text-on-dark"
        aria-label="Global"
      >
        <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-5">
          <Link
            href="/"
            className="typo-nav tracking-wide text-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus"
            onClick={() => setOpen(false)}
          >
            {company.shortName}
          </Link>

          <ul className="hidden items-center gap-5 tablet:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "typo-nav text-on-dark/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus",
                    pathname === item.href && "text-on-dark",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="relative flex size-11 items-center justify-center tablet:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={cn(
                "absolute block h-px w-4 bg-on-dark transition-transform",
                open ? "rotate-45" : "-translate-y-1",
              )}
            />
            <span
              className={cn(
                "absolute block h-px w-4 bg-on-dark transition-transform",
                open ? "-rotate-45" : "translate-y-1",
              )}
            />
          </button>
        </div>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="border-b border-white/10 bg-surface-black tablet:hidden"
        >
          <ul className="flex flex-col px-5 py-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center typo-body text-on-dark"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="sticky top-11 z-40 flex h-[52px] items-center border-b border-black/8 bg-canvas-parchment/80 backdrop-blur-[20px] backdrop-saturate-180">
        <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-4 px-5">
          <Link
            href="/"
            className="flex min-h-11 items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/logo.jpg"
              alt=""
              width={120}
              height={59}
              className="h-7 w-auto"
              priority
            />
            <span className="typo-tagline hidden text-ink hand:inline">
              {company.shortName}
            </span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-pill bg-primary px-[22px] py-2 typo-body text-on-primary transition-transform duration-150 ease-out active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus"
            onClick={() => setOpen(false)}
          >
            Get a quotation
          </Link>
        </div>
      </div>
    </header>
  );
}
