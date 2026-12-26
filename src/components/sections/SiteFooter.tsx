import Link from "next/link";
import { company, nav } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-canvas-parchment px-6 py-16 text-ink-muted-80 laptop:px-20">
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 tablet:grid-cols-4">
        <div>
          <p className="typo-caption-strong text-ink">{company.name}</p>
          <p className="typo-fine mt-3 max-w-xs">{company.tagline}</p>
          <p className="typo-fine mt-2">{company.iso}</p>
        </div>
        <div>
          <p className="typo-caption-strong text-ink">Explore</p>
          <ul className="typo-dense mt-3">
            <li>
              <Link href="/" className="text-primary">
                Home
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="typo-caption-strong text-ink">Contact</p>
          <ul className="typo-dense mt-3">
            <li>
              <a href={company.phoneHref} className="text-primary">
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="text-primary">
                {company.email}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.emailAlt}`} className="text-primary">
                {company.emailAlt}
              </a>
            </li>
            <li>
              <a
                href={company.web}
                className="text-primary"
                rel="noopener noreferrer"
              >
                {company.webLabel}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="typo-caption-strong text-ink">Works</p>
          <p className="typo-caption mt-3 max-w-xs leading-[1.5]">
            {company.address}
          </p>
        </div>
      </div>
      <div className="mx-auto mt-12 flex w-full max-w-[1440px] flex-col gap-2 border-t border-hairline pt-6 typo-fine text-ink-muted-48 tablet:flex-row tablet:justify-between">
        <p>
          Copyright © 2026 {company.name}. All rights reserved.
        </p>
        <p>GSTIN {company.gstin}</p>
      </div>
    </footer>
  );
}
