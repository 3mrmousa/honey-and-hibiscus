import { promises } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const numerals = ["I", "II", "III"];

export function Promises() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionLabel align="center">What we are known for</SectionLabel>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
          {promises.map((item, i) => (
            <Reveal
              key={item.number}
              delay={i * 0.08}
              className={
                i === 0
                  ? "md:pr-10"
                  : i === 1
                    ? "md:border-x md:border-ink/20 md:px-10"
                    : "md:pl-10"
              }
            >
              <div className="flex h-full flex-col">
                <span className="script text-4xl text-brick">{numerals[i]}</span>
                <h2 className="mt-3 font-display text-[1.5rem] leading-snug">{item.title}</h2>
                <p className="mt-3 max-w-sm text-[1rem] leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
