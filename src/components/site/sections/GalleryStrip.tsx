import Link from "next/link";
import { gallery } from "@/content/gallery";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Art } from "@/components/art/Art";

const tiles = ["bg-sky", "bg-butter", "bg-pink", "bg-blush"];

export function GalleryStrip() {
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
              className="font-display text-sm font-bold text-terracotta underline decoration-[3px] underline-offset-4 hover:text-ink"
            >
              See the whole gallery
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {gallery.slice(0, 4).map((shot, i) => (
            <Reveal key={shot.caption} kind="scale" delay={i * 0.06}>
              <figure className="group relative overflow-hidden rounded-[1.75rem] border-[3px] border-ink shadow-[5px_5px_0_0_var(--color-ink)]">
                <div className={`flex aspect-3/4 items-center justify-center ${tiles[i % 4]}`}>
                  <Art
                    name={shot.art}
                    className="w-3/4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  />
                </div>
                <figcaption className="border-t-[3px] border-ink bg-cream px-3 py-2 text-center font-display text-xs font-semibold">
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
