import Link from "next/link";
import { gallery } from "@/content/gallery";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Photo } from "@/components/art/Photos";

export function GalleryStrip() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Reveal>
              <SectionLabel>In the room</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display-tight mt-4 text-[clamp(2.1rem,4.4vw,3.4rem)] text-brown">A few mornings in here</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link href="/gallery" className="text-[0.92rem] font-semibold text-rust underline decoration-rust/30 underline-offset-4 hover:decoration-rust">
              See the whole gallery
            </Link>
          </Reveal>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {gallery.slice(0, 4).map((shot, i) => (
            <Reveal key={shot.caption} kind="scale" delay={i * 0.06}>
              <figure className="m-0">
                <Photo
                  name={shot.photo}
                  shape={i % 2 === 0 ? "round" : "blob-c"}
                  sizes="(max-width: 640px) 45vw, 22vw"
                  className="aspect-[4/5] w-full"
                />
                <figcaption className="mt-3 text-[0.85rem] leading-snug text-brown-soft">{shot.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
