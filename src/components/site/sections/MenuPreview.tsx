import Link from "next/link";
import { menu } from "@/content/menu";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DottedRow } from "@/components/ui/DottedRow";
import { Button } from "@/components/ui/Button";
import { Dots } from "@/components/art/Photos";

export function MenuPreview() {
  const coffee = menu.find((c) => c.id === "coffee");
  const breakfast = menu.find((c) => c.id === "breakfast");

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel>From the menu</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-tight mt-4 text-[clamp(2.1rem,4.4vw,3.4rem)] text-brown">
                Coffee until late, breakfast until close
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-sm text-[0.98rem] leading-relaxed text-brown-soft">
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
            <div className="card relative overflow-hidden">
              <Dots className="absolute -right-4 -top-4 size-24 text-brown/15" />
              <div className="grid gap-x-10 gap-y-8 p-6 sm:grid-cols-2 sm:p-9">
                {[coffee, breakfast].map((category) =>
                  category ? (
                    <div key={category.id}>
                      <h3 className="eyebrow border-b border-brown/15 pb-2 text-rust">{category.title}</h3>
                      <ul className="mt-1 divide-y divide-brown/10">
                        {category.dishes.slice(0, 4).map((dish) => (
                          <DottedRow key={dish.name} dish={dish} currency={site.currency} showTags={false} />
                        ))}
                      </ul>
                      <Link
                        href={`/menu#${category.id}`}
                        className="mt-3 inline-block text-[0.9rem] font-semibold text-rust underline decoration-rust/30 underline-offset-4 hover:decoration-rust"
                      >
                        All {category.title.toLowerCase()}
                      </Link>
                    </div>
                  ) : null,
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
