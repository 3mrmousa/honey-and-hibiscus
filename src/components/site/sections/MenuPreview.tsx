import Link from "next/link";
import { menu } from "@/content/menu";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DottedRow } from "@/components/ui/DottedRow";
import { Button } from "@/components/ui/Button";

export function MenuPreview() {
  const coffee = menu.find((c) => c.id === "coffee");
  const breakfast = menu.find((c) => c.id === "breakfast");

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel>From the menu</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 text-[clamp(1.9rem,3.8vw,2.9rem)]">Coffee until late, breakfast until close</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-sm font-display text-[1.02rem] italic leading-relaxed text-ink-soft">
                A short menu, written the way we cook it. Everything is made to order, so a flat white takes the time a
                flat white takes.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8">
              <Button href="/menu" variant="outline">
                Read the full menu
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="card-paper">
              <div aria-hidden className="gingham-soft h-2.5" />
              <div className="grid gap-x-10 gap-y-8 p-7 sm:grid-cols-2 sm:p-9">
                {[coffee, breakfast].map((category) =>
                  category ? (
                    <div key={category.id}>
                      <h3 className="smallcaps border-b border-ink/30 pb-2 text-brick">{category.title}</h3>
                      <ul className="mt-1 divide-y divide-ink/10">
                        {category.dishes.slice(0, 4).map((dish) => (
                          <DottedRow key={dish.name} dish={dish} currency={site.currency} showTags={false} />
                        ))}
                      </ul>
                      <Link
                        href={`/menu#${category.id}`}
                        className="mt-3 inline-block font-display text-[0.92rem] italic text-brick underline decoration-brick/40 underline-offset-4 hover:decoration-brick"
                      >
                        All {category.title.toLowerCase()}
                      </Link>
                    </div>
                  ) : null,
                )}
              </div>
              <div aria-hidden className="gingham-soft h-2.5" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
