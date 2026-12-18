import type { Metadata } from "next";
import Image from "next/image";
import { gallery } from "@/content/gallery";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: `Gallery — ${site.name}`,
  description: "The room, the courtyard, and a few things we made this week.",
};

const ratios = {
  portrait: "aspect-3/4",
  square: "aspect-square",
  landscape: "aspect-4/3",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="The room, in the morning"
        intro="Photographs from the café: the window bench at nine, the pastry case before it empties, and the courtyard once the shade arrives."
      />

      <Container className="pb-20">
        {/* CSS columns give a true masonry: no holes, whatever the photo heights. */}
        <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {gallery.map((shot, i) => (
            <Reveal
              key={shot.src}
              kind="scale"
              delay={(i % 3) * 0.05}
              className="mb-3 break-inside-avoid sm:mb-4"
            >
              <figure
                className={cn(
                  "group relative overflow-hidden rounded-2xl bg-blush",
                  ratios[shot.ratio ?? "portrait"],
                )}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 23vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-linear-to-t from-ink/85 via-ink/25 to-transparent p-4 text-xs font-medium text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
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
