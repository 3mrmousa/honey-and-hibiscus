import { story } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Curve } from "@/components/ui/Curve";
import { Photo, Dots } from "@/components/art/Photos";

export function StoryTeaser() {
  return (
    <section className="relative mt-10 bg-rust text-shell">
      <Curve className="absolute -top-[69px] left-0 text-rust sm:-top-[109px]" />
      <Dots className="absolute right-6 top-10 size-32 text-shell/15" />

      <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative">
          <Photo
            name="milkPour"
            shape="blob-b"
            sizes="(max-width: 1024px) 88vw, 40vw"
            className="aspect-[4/5] w-full"
          />
          <div className="absolute -bottom-5 -right-3 rotate-[6deg] rounded-2xl bg-shell px-4 py-3 text-brown shadow-[0_16px_30px_rgba(61,29,16,0.25)] sm:-right-6">
            <p className="eyebrow text-brown-mute">Since</p>
            <p className="display text-[1.4rem] leading-none">2016</p>
          </div>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-shell/80">
              <span aria-hidden className="size-2 rounded-full bg-shell" />
              Our story
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="display-tight mt-4 text-[clamp(2.1rem,4.6vw,3.6rem)] text-shell">{story.title}</h2>
          </Reveal>
          {story.paragraphs.map((p, i) => (
            <Reveal key={p.slice(0, 20)} delay={0.1 + i * 0.06}>
              <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-shell/85">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-shell/25 pt-7 sm:grid-cols-4">
              {story.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="prices display text-[1.9rem] leading-none text-shell">{stat.value}</dt>
                  <dd className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-shell/70">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.26} className="mt-9">
            <Button href="/about" className="bg-shell text-brown hover:bg-brown hover:text-shell">
              Read the whole story
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
