import { promises } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Art, type ArtName } from "@/components/art/Art";

const icons: ArtName[] = ["cup", "croissant", "plant"];

export function Promises() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionLabel>What we are known for</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {promises.map((item, i) => (
            <Reveal key={item.number} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-[2rem] border-[3px] border-ink bg-cream p-7 shadow-[6px_6px_0_0_var(--color-ink)]">
                <div className="flex items-center justify-between">
                  <Art name={icons[i]} className="w-16" />
                  <span className="font-display text-4xl font-bold text-marigold">{item.number}</span>
                </div>
                <h2 className="mt-4 text-2xl">{item.title}</h2>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
