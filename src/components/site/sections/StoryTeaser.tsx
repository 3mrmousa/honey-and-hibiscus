import { story } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Plate } from "@/components/art/Art";

export function StoryTeaser() {
  return (
    <section className="border-y border-ink/25 bg-moss py-20 text-cream sm:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <Reveal kind="mask">
            <div className="border border-cream/40 bg-paper p-4 sm:p-5">
              <div className="border border-ink/20 bg-cream px-4 py-6">
                <Plate
                  name="fig"
                  bare
                  caption={false}
                  sizes="(max-width: 1024px) 80vw, 32vw"
                  imgClassName="mx-auto max-h-[24rem] w-auto object-contain"
                />
              </div>
              <p className="mt-4 text-center">
                <span className="smallcaps text-ink/55">Pl. III</span>
                <span className="mx-2 text-ink/30">·</span>
                <span className="font-display text-[0.9rem] italic text-ink">Ficus carica</span>
              </p>
            </div>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="smallcaps flex items-center gap-3 text-blush">
              <span aria-hidden className="h-px w-8 bg-blush/50" />
              Our story
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-[clamp(1.9rem,3.8vw,3rem)] text-cream">{story.title}</h2>
          </Reveal>
          {story.paragraphs.map((p, i) => (
            <Reveal key={p.slice(0, 20)} delay={0.1 + i * 0.06}>
              <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-cream/80">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-cream/25 pt-7 sm:grid-cols-4">
              {story.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="prices font-display text-[1.7rem] leading-none text-blush">{stat.value}</dt>
                  <dd className="smallcaps mt-2 text-[0.58rem] text-cream/60">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.26} className="mt-9">
            <Button href="/about" variant="outline" className="border-cream/60 text-cream hover:bg-cream hover:text-ink">
              Read the whole story
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
