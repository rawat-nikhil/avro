import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GlobalNav } from "@/components/sections/GlobalNav";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { company } from "@/lib/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} — ${company.tagline}`,
    template: `%s — ${company.shortName}`,
  },
  description: company.lead,
  icons: { icon: "/images/logo.jpg" },
  openGraph: {
    title: company.name,
    description: company.headline,
    url: company.web,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas font-sans text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <GlobalNav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
