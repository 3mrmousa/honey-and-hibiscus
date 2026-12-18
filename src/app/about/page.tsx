import type { Metadata } from "next";
import Image from "next/image";
import { site, story, values } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";

export const metadata: Metadata = {
  title: `Our story — ${site.name}`,
  description: "How a folding table in a Zamalek courtyard turned into a garden café.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our story" title={story.title} intro={story.paragraphs[0]} />

      <Container className="pb-6">
        <Reveal kind="mask">
          <div className="relative aspect-16/9 overflow-hidden rounded-[2rem]">
            <Image
              src="/images/interior.jpg"
              alt="Plants in the window of the café"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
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
          </div>
          <div>
            {story.paragraphs.map((p, i) => (
              <Reveal key={p.slice(0, 18)} delay={0.05 + i * 0.06}>
                <p className="mb-5 text-base leading-relaxed text-ink-soft">{p}</p>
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
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-card border border-ink/10 bg-cream p-7">
                  <span className="font-display text-2xl text-marigold">✺</span>
                  <h3 className="mt-4 text-xl">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal kind="scale">
            <div className="relative aspect-square overflow-hidden rounded-[2rem]">
              <Image
                src="/images/pour.jpg"
                alt="Milk being poured into a cup of coffee"
                fill
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)]">Come and see the room</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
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
