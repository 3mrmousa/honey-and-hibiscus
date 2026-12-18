import { promises } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Promises() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionLabel align="center">What we are known for</SectionLabel>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {promises.map((item, i) => (
            <Reveal key={item.number} delay={i * 0.08}>
              <div className="card flex h-full flex-col p-7 sm:p-8">
                <span className="grid size-11 place-items-center rounded-full bg-rust text-shell">
                  <span className="display text-[1.05rem] leading-none">{i + 1}</span>
                </span>
                <h2 className="display mt-5 text-[1.55rem] leading-tight text-brown">{item.title}</h2>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-brown-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
