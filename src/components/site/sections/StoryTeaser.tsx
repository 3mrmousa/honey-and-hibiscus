import { story } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Art } from "@/components/art/Art";

export function StoryTeaser() {
  return (
    <section className="border-y-[3px] border-ink bg-moss py-20 text-cream sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <Reveal kind="mask">
            <div className="relative aspect-4/5 overflow-hidden rounded-[2.5rem] border-4 border-ink bg-sky shadow-[10px_10px_0_0_var(--color-ink)]">
              <Art name="sun" className="absolute end-5 top-5 w-20 animate-wobble" />
              <Art name="sparkle" className="absolute start-6 top-10 w-8" />
              <Art name="shop" className="absolute left-1/2 top-[15%] w-[62%] -translate-x-1/2" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-[16%] border-t-4 border-ink bg-marigold" />
              <Art name="plant" className="absolute bottom-[15%] start-2 w-24 sm:w-28" />
              <Art name="cat" className="absolute bottom-[14%] end-3 w-20 sm:w-24" />
              <Art name="cup" className="absolute bottom-[22%] left-[42%] w-20 rotate-6 sm:w-24" />
            </div>
          </Reveal>
          <Reveal kind="scale" delay={0.15}>
            <div className="absolute -bottom-8 -right-3 w-28 rotate-6 rounded-[1.5rem] border-4 border-ink bg-cream p-2 shadow-[6px_6px_0_0_var(--color-ink)] sm:-right-6 sm:w-36">
              <Art name="cup" className="w-full" />
            </div>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionLabel className="border-cream bg-butter">Our story</SectionLabel>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.4rem)] text-cream">{story.title}</h2>
          </Reveal>
          {story.paragraphs.map((p, i) => (
            <Reveal key={p.slice(0, 20)} delay={0.1 + i * 0.06}>
              <p className="mt-5 max-w-lg text-sm font-semibold leading-relaxed text-cream/85">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-4 border-t-[3px] border-cream/25 pt-8 sm:grid-cols-4">
              {story.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border-[3px] border-cream/30 bg-cream/10 px-3 py-3">
                  <dt className="font-display text-2xl font-bold text-butter">{stat.value}</dt>
                  <dd className="mt-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-cream/70">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.26} className="mt-9">
            <Button href="/about" variant="outline">
              Read the whole story
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
