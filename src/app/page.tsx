import { marquee } from "@/content/site";
import { Marquee } from "@/components/ui/Marquee";
import { Hero } from "@/components/site/sections/Hero";
import { Promises } from "@/components/site/sections/Promises";
import { Signatures } from "@/components/site/sections/Signatures";
import { MenuPreview } from "@/components/site/sections/MenuPreview";
import { StoryTeaser } from "@/components/site/sections/StoryTeaser";
import { GalleryStrip } from "@/components/site/sections/GalleryStrip";
import { VisitBlock } from "@/components/site/sections/VisitBlock";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <Promises />
      <Signatures />
      <MenuPreview />
      <StoryTeaser />
      <GalleryStrip />
      <VisitBlock />
    </>
  );
}
