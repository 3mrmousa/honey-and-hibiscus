import Link from "next/link";
import { gallery } from "@/content/gallery";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Plate } from "@/components/art/Art";

export function GalleryStrip() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Reveal>
              <SectionLabel>The plates</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(1.9rem,3.8vw,2.9rem)]">A few mornings in here</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link
              href="/gallery"
              className="font-display text-[0.98rem] italic text-brick underline decoration-brick/40 underline-offset-4 hover:decoration-brick"
            >
              See the whole gallery
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {gallery.slice(0, 4).map((shot, i) => (
            <Reveal key={shot.caption} kind="scale" delay={i * 0.06}>
              <Plate
                name={shot.plate}
                caption
                note={shot.caption}
                sizes="(max-width: 640px) 45vw, 22vw"
                imgClassName="mx-auto h-52 w-auto object-contain"
                className="[&_.plate-mount]:h-64 [&_.plate-mount]:grid [&_.plate-mount]:place-items-center"
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
