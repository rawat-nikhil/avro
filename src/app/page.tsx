import { FloatingBar } from "@/components/sections/FloatingBar";
import {
  AboutTile,
  CadTile,
  CapabilitiesTile,
  ContactCtaTile,
  EngineeringTile,
  HeroTile,
  MouldingTile,
  ProductsPreviewTile,
  QualityTile,
  ToolBuildsPreviewTile,
  ToolRoomTile,
} from "@/components/sections/HomeTiles";

export default function Home() {
  return (
    <>
      <HeroTile />
      <ToolRoomTile />
      <AboutTile />
      <MouldingTile />
      <CapabilitiesTile />
      <EngineeringTile />
      <CadTile />
      <ProductsPreviewTile />
      <ToolBuildsPreviewTile />
      <QualityTile />
      <ContactCtaTile />
      <div className="hidden h-24 bg-surface-black tablet:block" aria-hidden />
      <FloatingBar />
    </>
  );
}
