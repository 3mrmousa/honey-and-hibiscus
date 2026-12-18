import type { Metadata } from "next";
import Image from "next/image";
import { gallery } from "@/content/gallery";
import { site } from "@/content/site";
import { PLATES } from "@/components/art/Art";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: `Gallery — ${site.name}`,
  description: "The plates on our walls: botanical and confectionery prints, collected and hung.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="The plates"
        title="The room, drawn from memory"
        intro="Every corner of the café, drawn by hand: the window bench at nine, the pastry case before it empties, and the courtyard once the shade arrives."
      />

      <Container className="pb-24">
        {/* Every print hangs in the same frame, so the wall reads as one set. */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {gallery.map((shot, i) => {
            const plate = PLATES[shot.plate];
            return (
              <Reveal key={shot.caption} kind="scale" delay={(i % 3) * 0.05}>
                <figure className="m-0">
                  <div className="flex aspect-[4/5] items-center justify-center border border-ink/15 bg-paper p-4 sm:p-6">
                    <Image
                      src={plate.src}
                      alt={plate.alt}
                      width={plate.width}
                      height={plate.height}
                      sizes="(max-width: 640px) 45vw, 28vw"
                      className="max-h-full w-auto object-contain mix-blend-multiply"
                    />
                  </div>
                  <figcaption className="mt-2.5 leading-snug text-ink-soft">
                    <span className="smallcaps text-[0.58rem] text-ink/55">{plate.number}</span>
                    <span className="mx-1.5 text-ink/30">·</span>
                    <span className="font-display text-[0.82rem] italic tracking-wide text-ink">{plate.label}</span>
                    <span className="mt-1 block text-[0.78rem] leading-snug text-ink/65">{shot.caption}</span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </>
  );
}
