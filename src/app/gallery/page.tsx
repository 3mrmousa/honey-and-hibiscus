import type { Metadata } from "next";
import { gallery } from "@/content/gallery";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Art } from "@/components/art/Art";

export const metadata: Metadata = {
  title: `Gallery — ${site.name}`,
  description: "The room, the courtyard, and a few things we made this week.",
};

const tiles = ["bg-sky", "bg-butter", "bg-pink", "bg-blush", "bg-marigold/60"];

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="The room, drawn from memory"
        intro="Every corner of the café, drawn by hand: the window bench at nine, the pastry case before it empties, and the courtyard once the shade arrives."
      />

      <Container className="pb-20">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {gallery.map((shot, i) => (
            <Reveal
              key={shot.caption}
              kind="scale"
              delay={(i % 4) * 0.05}
              className={cn(i % 5 === 0 && "sm:col-span-2 sm:row-span-2")}
            >
              <figure className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border-[3px] border-ink bg-cream shadow-[5px_5px_0_0_var(--color-ink)] transition-transform duration-200 hover:-translate-y-1">
                <div className={cn("flex flex-1 items-center justify-center p-6", tiles[i % 5])}>
                  <Art
                    name={shot.art}
                    className="w-2/3 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  />
                </div>
                <figcaption className="border-t-[3px] border-ink px-4 py-3 font-display text-sm font-semibold">
                  {shot.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
