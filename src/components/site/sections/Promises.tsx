import { promises } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Promises() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionLabel>What we are known for</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-10 border-t border-ink/15 pt-10 md:grid-cols-3 md:gap-8">
          {promises.map((item, i) => (
            <Reveal key={item.number} delay={i * 0.08}>
              <div className="flex h-full flex-col">
                <span className="font-display text-5xl text-marigold">{item.number}</span>
                <h2 className="mt-4 text-2xl">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
