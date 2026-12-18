import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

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
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 size-[30rem] rounded-full bg-marigold/15 blur-[110px]"
      />
      <Container className="relative">
        <Reveal>
          <SectionLabel>{eyebrow}</SectionLabel>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-6 max-w-3xl text-[clamp(2.6rem,6vw,4.6rem)]">{title}</h1>
        </Reveal>
        {intro ? (
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">{intro}</p>
          </Reveal>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
