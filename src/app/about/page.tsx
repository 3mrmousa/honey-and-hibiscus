import type { Metadata } from "next";
import { site, story, values } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Plate } from "@/components/art/Art";

export const metadata: Metadata = {
  title: `Our story — ${site.name}`,
  description: "How a folding table in a Zamalek courtyard turned into a garden café.",
};

const valuePlates = ["coffee", "pastry", "hibiscus"] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our story" title={story.title} intro={story.paragraphs[0]} />

      <section className="py-14 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <Reveal kind="mask">
              <div className="frame-ornate bg-cream p-4">
                <div className="border border-ink/20 px-4 py-5">
                  <Plate
                    name="fig"
                    bare
                    caption={false}
                    sizes="(max-width: 1024px) 80vw, 32vw"
                    imgClassName="mx-auto max-h-[26rem] w-auto object-contain"
                  />
                </div>
                <p className="mt-3 pb-1 text-center">
                  <span className="smallcaps text-ink/55">Pl. III</span>
                  <span className="mx-2 text-ink/30">·</span>
                  <span className="font-display text-[0.9rem] italic text-ink">Ficus carica</span>
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-center font-display text-[1rem] italic text-ink-soft">
                The fig was here before the café was.
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <SectionLabel>Ten years, one courtyard</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)]">
                We never meant to open a café. We meant to sell cake.
              </h2>
            </Reveal>
            {story.paragraphs.map((p, i) => (
              <Reveal key={p.slice(0, 18)} delay={0.1 + i * 0.06}>
                <p className={`mt-5 text-[1.02rem] leading-relaxed text-ink-soft ${i === 1 ? "dropcap" : ""}`}>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <p className="mt-8 font-display text-[1.1rem] italic text-brick">— Nour &amp; Salma, owners</p>
            </Reveal>

            <Reveal delay={0.24}>
              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ink/25 pt-7 sm:grid-cols-4">
                {story.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="prices font-display text-[1.7rem] leading-none text-brick">{stat.value}</dt>
                    <dd className="smallcaps mt-2 text-[0.55rem] text-ink/55">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      <Marquee
        items={["Baked at dawn", "Roasted in Maadi", "Honey from the Delta", "Mint from Fayoum"]}
        className="border-y border-ink/25"
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="text-center">
            <Reveal>
              <SectionLabel align="center">How we work</SectionLabel>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 0.08}
                className={i === 0 ? "md:pr-10" : i === 1 ? "md:border-x md:border-ink/20 md:px-10" : "md:pl-10"}
              >
                <div className="flex h-full flex-col">
                  <Plate
                    name={valuePlates[i]}
                    bare
                    caption={false}
                    sizes="20vw"
                    imgClassName="h-32 w-auto object-contain"
                    className="[&_.plate-mount]:hidden"
                  />
                  <h3 className="mt-4 font-display text-[1.3rem]">{v.title}</h3>
                  <p className="mt-2 text-[1rem] leading-relaxed text-ink-soft">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal kind="scale">
            <div className="plate-mount">
              <Plate
                name="dessertTable"
                bare
                caption
                sizes="(max-width: 1024px) 90vw, 44vw"
                imgClassName="w-full"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)]">Come and see the room</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-4 max-w-md font-display text-[1.02rem] italic leading-relaxed text-ink-soft">
                The courtyard is the reason people stay. Twenty-two seats inside, eighteen outside, a fig tree that
                decides the shade, and no music loud enough to end a conversation.
              </p>
            </Reveal>
            <Reveal delay={0.14} className="mt-8 flex flex-wrap gap-3">
              <Button href="/gallery">See the plates</Button>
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
