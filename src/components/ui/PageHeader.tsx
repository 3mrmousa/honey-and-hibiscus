import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { Art } from "@/components/art/Art";

/** The opening block of every inner page. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-10 pt-10 sm:pb-14 sm:pt-16">
      <Art name="sparkle" className="pointer-events-none absolute end-10 top-10 w-10 rotate-12 sm:w-14" />
      <Art name="squiggle" className="pointer-events-none absolute end-6 top-32 hidden w-28 opacity-70 lg:block" />
      <Container className="relative">
        <Reveal>
          <SectionLabel>{eyebrow}</SectionLabel>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-6 max-w-3xl text-[clamp(2.4rem,5vw,4rem)]">{title}</h1>
        </Reveal>
        {intro ? (
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-base font-semibold leading-relaxed text-ink-soft">{intro}</p>
          </Reveal>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
