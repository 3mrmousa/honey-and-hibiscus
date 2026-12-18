import type { Metadata } from "next";
import { gallery } from "@/content/gallery";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/art/Photos";

export const metadata: Metadata = {
  title: `Gallery — ${site.name}`,
  description: "The room, the bar, the courtyard, and the coffee that comes out of it.",
};

const shapes = ["round", "round", "blob-a", "round", "round", "blob-c"] as const;

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="In the room"
        title="A morning, from the bar to the courtyard"
        intro="The window bench at nine, the second batch on the bar, the pastry case before it empties, and the shade arriving over the courtyard."
      />

      <Container className="pb-24">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {gallery.map((shot, i) => (
            <Reveal key={shot.caption} kind="scale" delay={(i % 3) * 0.05}>
              <figure className="m-0">
                <Photo
                  name={shot.photo}
                  shape={shapes[i % shapes.length]}
                  sizes="(max-width: 640px) 45vw, 30vw"
                  className="aspect-[4/5] w-full"
                />
                <figcaption className="mt-2.5 text-[0.86rem] leading-snug text-brown-soft">{shot.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
