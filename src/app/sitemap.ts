import type { MetadataRoute } from "next";
import { company } from "@/lib/content";
import { pages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map((path) => ({ url: new URL(path, company.web).href }));
}
