import {
  HomeChapterLinks,
  HomeContactCta,
  HomeEngagement,
  HomeHero,
  HomeShowcase,
  HomeStats,
} from "@/components/sections/HomeFilm";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeChapterLinks />
      <HomeShowcase />
      <HomeStats />
      <HomeEngagement />
      <HomeContactCta />
    </>
  );
}