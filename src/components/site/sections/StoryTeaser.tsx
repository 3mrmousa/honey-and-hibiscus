import Image from "next/image";
import { story } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export function StoryTeaser() {
  return (
    <section className="bg-moss py-20 text-cream sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <Reveal kind="mask">
            <div className="relative aspect-4/5 overflow-hidden rounded-[2rem]">
              <Image
                src={story.image.src}
                alt={story.image.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal kind="scale" delay={0.15}>
            <div className="absolute -bottom-10 -right-4 w-36 overflow-hidden rounded-2xl border-4 border-moss sm:-right-8 sm:w-48">
              <div className="relative aspect-square">
                <Image src={story.imageSmall.src} alt={story.imageSmall.alt} fill sizes="200px" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionLabel className="text-marigold">Our story</SectionLabel>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.4rem)] text-cream">{story.title}</h2>
          </Reveal>
          {story.paragraphs.map((p, i) => (
            <Reveal key={p.slice(0, 20)} delay={0.1 + i * 0.06}>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream/75">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-cream/20 pt-8 sm:grid-cols-4">
              {story.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-3xl text-marigold">{stat.value}</dt>
                  <dd className="mt-1 text-[0.7rem] uppercase tracking-wider text-cream/60">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.26} className="mt-9">
            <Button href="/about" variant="outline" className="border-cream/30 text-cream hover:bg-cream hover:text-ink">
              Read the whole story
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
