import type { Metadata } from "next";
import { site, story, values } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Photo, Dots, type PhotoName } from "@/components/art/Photos";

export const metadata: Metadata = {
  title: `Our story — ${site.name}`,
  description: "How a folding table in a Zamalek courtyard turned into a garden café.",
};

const valuePhotos: PhotoName[] = ["beansDark", "milkPour", "baristaCup"];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our story" title={story.title} intro={story.paragraphs[0]} />

      <section className="py-10 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Reveal kind="scale">
              <Photo
                name="tableCup"
                shape="blob-a"
                sizes="(max-width: 1024px) 88vw, 36vw"
                className="aspect-[4/5] w-full"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[0.9rem] text-brown-soft">
                The courtyard table, an hour after opening. The fig was here before the café was.
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <SectionLabel>Ten years, one courtyard</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display-tight mt-4 text-[clamp(2rem,4.2vw,3.2rem)] text-brown">
                We never meant to open a café. We meant to sell cake.
              </h2>
            </Reveal>
            {story.paragraphs.map((p, i) => (
              <Reveal key={p.slice(0, 18)} delay={0.1 + i * 0.06}>
                <p className="mt-5 text-[1rem] leading-relaxed text-brown-soft">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <p className="mt-7 display text-[1.15rem] text-rust">Nour &amp; Salma, owners</p>
            </Reveal>

            <Reveal delay={0.24}>
              <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-brown/15 pt-7 sm:grid-cols-4">
                {story.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="prices display text-[1.9rem] leading-none text-rust">{stat.value}</dt>
                    <dd className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-brown-mute">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      <Marquee
        items={["Baked at dawn", "Roasted in Maadi", "Honey from the Delta", "Mint from Fayoum"]}
        className="my-6"
      />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="text-center">
            <Reveal>
              <SectionLabel align="center">How we work</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display-tight mx-auto mt-4 max-w-2xl text-[clamp(2rem,4.2vw,3.2rem)] text-brown">
                Small batches, short menu, no shortcuts
              </h2>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card h-full overflow-hidden">
                  <Photo
                    name={valuePhotos[i]}
                    shape="round"
                    sizes="(max-width: 768px) 88vw, 30vw"
                    className="aspect-[3/2] w-full rounded-none"
                  />
                  <div className="p-6">
                    <h3 className="display text-[1.3rem] text-brown">{v.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-brown-soft">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-brown text-shell">
            <Dots className="absolute -right-8 top-8 size-40 text-shell/10" />
            <div className="grid items-center gap-8 p-7 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div>
                <Reveal>
                  <h2 className="display-tight text-[clamp(2rem,4.2vw,3.2rem)]">Come and see the room</h2>
                </Reveal>
                <Reveal delay={0.08}>
                  <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-shell/75">
                    The courtyard is the reason people stay. Twenty-two seats inside, eighteen outside, a fig tree that
                    decides the shade, and no music loud enough to end a conversation.
                  </p>
                </Reveal>
                <Reveal delay={0.14} className="mt-8 flex flex-wrap gap-3">
                  <Button href="/gallery" className="bg-rust hover:bg-shell hover:text-brown">
                    See the gallery
                  </Button>
                  <Button href="/contact" className="border border-shell/40 bg-transparent text-shell hover:bg-shell hover:text-brown">
                    Plan a visit
                  </Button>
                </Reveal>
              </div>
              <Photo
                name="icedPair"
                shape="blob-b"
                sizes="(max-width: 1024px) 88vw, 36vw"
                className="aspect-[4/3] w-full"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
