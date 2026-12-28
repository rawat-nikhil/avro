import type { Metadata } from "next";
import { company, nav } from "./content";

type Path = "/" | "/injection-moulding" | (typeof nav)[number]["href"];

export const pages = {
  "/": {
    title: "Plastic Injection Moulding & Toolmaking near Manesar | AVRO",
    description: "AVRO Engineers & Technocrafts designs moulds, builds EPDM extrusion dies and produces plastic parts in Binola near Manesar, Gurugram, Delhi NCR.",
  },
  "/injection-moulding": {
    title: "Plastic Injection Moulding near Gurugram & Manesar",
    description: "Source automotive clips, covers and fasteners from AVRO in Binola, Haryana. Five 80–260 T presses run PA46, PA66 and POM with in-house tooling and trials.",
  },
  "/about": {
    title: "About AVRO Engineers & Technocrafts in Binola",
    description: "Meet the ISO 9001:2015 certified tool room and injection moulding team in the Gurugram–Manesar industrial belt, Haryana.",
  },
  "/capabilities": {
    title: "Mould Manufacturing, EPDM Extrusion Dies & Fixtures",
    description: "Explore AVRO’s mould design, machining, plastic injection moulding, rubber extrusion dies, special purpose machines and reverse engineering services.",
  },
  "/engineering": {
    title: "Injection Mould Design, DFM & Flow Simulation",
    description: "See how AVRO uses CATIA V5, mould-flow simulation and a 59-point design review to plan sliders, cooling and venting before machining.",
  },
  "/infrastructure": {
    title: "Tool Room & Injection Moulding Machines in Binola",
    description: "Explore AVRO’s VMC machining, die-sinking EDM, grinding, assembly and 80–260 T injection moulding equipment near Manesar, Haryana.",
  },
  "/programs": {
    title: "Automotive Weatherstrip & Sealing Programs",
    description: "Explore AVRO’s automotive sealing experience across vehicle programs and the tooling used to produce weatherstrip components.",
  },
  "/products": {
    title: "Injection Moulds, Plastic Clips & EPDM Seal Tooling",
    description: "Browse AVRO’s moulded clips, covers, corner joints, extrusion dies, injection moulds and special purpose machines for automotive seals.",
  },
  "/quality": {
    title: "ISO 9001:2015 Quality Control & Mould Trials",
    description: "Follow AVRO’s quality checks from design review and machining through first mould trials, corrections, approval and production.",
  },
  "/contact": {
    title: "Request a Mould or Injection Moulding Quote",
    description: "Contact AVRO Engineers & Technocrafts in Binola, Haryana, near Manesar. Send part drawings or sample details for a tooling or moulding quotation.",
  },
} satisfies Record<Path, { title: string; description: string }>;

export function pageMetadata(path: Path): Metadata {
  const { title, description } = pages[path];
  const url = new URL(path, company.web).href;
  const images = [path === "/injection-moulding" ? "/images/moulding-machine.jpg" : "/images/tool-room.jpg"];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, images,
      siteName: company.name,
      locale: "en_IN",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": company.web + "/#business",
  name: company.name,
  alternateName: company.shortName,
  url: company.web,
  logo: company.web + "/images/avro.png",
  image: company.web + "/images/tool-room.jpg",
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kila No. 20/1, Binola Industrial Area",
    addressLocality: "Binola",
    addressRegion: "Haryana",
    postalCode: "122413",
    addressCountry: "IN",
  },
};
