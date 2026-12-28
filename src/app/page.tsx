import {
  HomeChapterLinks,
  HomeContactCta,
  HomeEngagement,
  HomeHero,
  HomeShowcase,
  HomeStats,
} from "@/components/sections/HomeFilm";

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