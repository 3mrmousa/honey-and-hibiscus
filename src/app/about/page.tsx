import type { Metadata } from "next";
import { site, story, values } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Art, type ArtName } from "@/components/art/Art";

export const metadata: Metadata = {
  title: `Our story — ${site.name}`,
  description: "How a folding table in a Zamalek courtyard turned into a garden café.",
};

const valueArt: ArtName[] = ["beans", "cup", "plant"];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our story" title={story.title} intro={story.paragraphs[0]} />

      <Container className="pb-6">
        <Reveal kind="mask">
          <div className="relative flex aspect-16/9 items-end justify-center overflow-hidden rounded-[2.5rem] border-4 border-ink bg-sky shadow-[10px_10px_0_0_var(--color-ink)]">
            <Art name="sun" className="absolute end-8 top-8 w-24" />
            <Art name="sparkle" className="absolute start-10 top-12 w-8" />
            <Art name="shop" className="w-[46%] translate-y-2" />
            <Art name="plant" className="absolute bottom-0 start-[12%] w-28 sm:w-36" />
            <Art name="cat" className="absolute bottom-0 end-[14%] w-20 sm:w-28" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-[8%] border-t-4 border-ink bg-moss" />
          </div>
        </Reveal>
      </Container>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionLabel>Ten years, one courtyard</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,2.9rem)]">
                We never meant to open a café. We meant to sell cake.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <Art name="cake" className="mt-8 w-32 -rotate-3 sm:w-40" />
            </Reveal>
          </div>
          <div>
            {story.paragraphs.map((p, i) => (
              <Reveal key={p.slice(0, 18)} delay={0.05 + i * 0.06}>
                <p className="mb-5 text-base font-semibold leading-relaxed text-ink-soft">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <p className="font-script text-3xl text-terracotta">— Nour &amp; Salma, owners</p>
            </Reveal>
          </div>
        </Container>
      </section>

      <Marquee items={["Baked at dawn", "Roasted in Maadi", "Honey from the Delta", "Mint from Fayoum"]} reverse />

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <SectionLabel>How we work</SectionLabel>
          </Reveal>
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-[2rem] border-[3px] border-ink bg-cream p-7 shadow-[6px_6px_0_0_var(--color-ink)]">
                  <Art name={valueArt[i]} className="w-16" />
                  <h3 className="mt-4 text-xl">{v.title}</h3>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal kind="scale">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2.5rem] border-4 border-ink bg-butter shadow-[10px_10px_0_0_var(--color-ink)]">
              <Art name="cup" className="w-1/2" />
              <Art name="sparkle" className="absolute end-8 top-8 w-9" />
              <Art name="squiggle" className="absolute bottom-8 start-8 w-24" />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)]">Come and see the room</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-4 max-w-md text-sm font-semibold leading-relaxed text-ink-soft">
                The courtyard is the reason people stay. Twenty-two seats inside, eighteen outside, a fig tree that
                decides the shade, and no music loud enough to end a conversation.
              </p>
            </Reveal>
            <Reveal delay={0.14} className="mt-8 flex flex-wrap gap-3">
              <Button href="/gallery">See the gallery</Button>
              <Button href="/contact" variant="outline">
                Plan a visit
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
