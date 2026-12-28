import {
  HomeChapterLinks,
  HomeContactCta,
  HomeEngagement,
  HomeHero,
  HomeStats,
} from "@/components/sections/HomeFilm";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeChapterLinks />
      <HomeStats />
      <HomeEngagement />
      <HomeContactCta />
    </>
  );
}