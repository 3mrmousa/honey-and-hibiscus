import Link from "next/link";
import { menu } from "@/content/menu";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DottedRow } from "@/components/ui/DottedRow";
import { Button } from "@/components/ui/Button";
import { Art } from "@/components/art/Art";

export function MenuPreview() {
  const coffee = menu.find((c) => c.id === "coffee");
  const breakfast = menu.find((c) => c.id === "breakfast");

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionLabel>From the menu</SectionLabel>
        </Reveal>

        <div className="mt-6 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal delay={0.05}>
              <h2 className="text-[clamp(2rem,4vw,3.2rem)]">Coffee until late, breakfast until close</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-sm text-sm font-semibold leading-relaxed text-ink-soft">
                A short menu, written the way we cook it. Everything is made to order, so a flat white takes the time a
                flat white takes.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8">
              <Button href="/menu" variant="outline">
                Read the full menu
              </Button>
            </Reveal>
            <Reveal delay={0.2}>
              <Art name="pancakes" className="mt-10 w-36 -rotate-3 sm:w-44" />
            </Reveal>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {[coffee, breakfast].map((category, i) =>
              category ? (
                <Reveal key={category.id} delay={i * 0.1}>
                  <div className="h-full rounded-[1.75rem] border-[3px] border-ink bg-cream p-5 shadow-[5px_5px_0_0_var(--color-ink)]">
                    <h3 className="font-display text-lg font-bold uppercase tracking-wide text-terracotta">{category.title}</h3>
                    <ul className="mt-2 divide-y divide-ink/15">
                      {category.dishes.slice(0, 3).map((dish) => (
                        <DottedRow key={dish.name} dish={dish} currency={site.currency} showTags={false} />
                      ))}
                    </ul>
                    <Link
                      href={`/menu#${category.id}`}
                      className="mt-3 inline-block font-display text-sm font-bold text-ink underline decoration-terracotta decoration-[3px] underline-offset-4"
                    >
                      All {category.title.toLowerCase()}
                    </Link>
                  </div>
                </Reveal>
              ) : null,
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
