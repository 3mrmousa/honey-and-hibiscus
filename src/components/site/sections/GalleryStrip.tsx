import Image from "next/image";
import Link from "next/link";
import { gallery } from "@/content/gallery";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function GalleryStrip() {
  const shots = gallery.slice(0, 4);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Reveal>
              <SectionLabel>The room</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3.2rem)]">A few mornings in here</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link
              href="/gallery"
              className="text-sm font-semibold text-terracotta underline decoration-1 underline-offset-4 hover:text-ink"
            >
              See the whole gallery
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {shots.map((shot, i) => (
            <Reveal key={shot.src} kind="scale" delay={i * 0.06}>
              <figure className="group relative aspect-3/4 overflow-hidden rounded-2xl bg-blush">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 46vw, 24vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-linear-to-t from-ink/80 to-transparent p-4 text-xs text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {shot.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
