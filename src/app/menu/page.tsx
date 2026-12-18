import type { Metadata } from "next";
import { menu, menuNotes, tagLabels, type Tag } from "@/content/menu";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { DottedRow } from "@/components/ui/DottedRow";
import { MenuNav } from "@/components/site/MenuNav";

export const metadata: Metadata = {
  title: `Menu — ${site.name}`,
  description: "Coffee, breakfast served all day, and the pastry case. Prices in Egyptian pounds.",
};

const allTags = Object.keys(tagLabels) as Tag[];

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="The menu"
        title="Everything we make, written down"
        intro="Four short sections, one kitchen. If something has run out, it is because we made a small batch and you were not the only one who wanted it."
      />

      <MenuNav categories={menu.map((c) => ({ id: c.id, title: c.title }))} />

      <Container className="pb-8">
        <div className="divide-y divide-ink/15">
          {menu.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-32 py-12 sm:py-16">
              <div className="grid gap-8 lg:grid-cols-[0.42fr_1fr] lg:gap-16">
                <div>
                  <Reveal>
                    <h2 className="text-[clamp(1.9rem,3.4vw,2.8rem)]">{category.title}</h2>
                  </Reveal>
                  <Reveal delay={0.06}>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">{category.note}</p>
                  </Reveal>
                </div>

                <Reveal delay={0.08}>
                  <ul className="divide-y divide-ink/10">
                    {category.dishes.map((dish) => (
                      <DottedRow key={dish.name} dish={dish} currency={site.currency} />
                    ))}
                  </ul>
                </Reveal>
              </div>
            </section>
          ))}
        </div>

        <Reveal>
          <div className="mt-6 rounded-card border border-ink/15 bg-cream p-8 sm:p-10">
            <h2 className="text-2xl">Good to know</h2>
            <ul className="mt-5 space-y-2 text-sm text-ink-soft">
              {menuNotes.map((note) => (
                <li key={note} className="flex gap-3">
                  <span aria-hidden className="text-marigold">
                    ✺
                  </span>
                  {note}
                </li>
              ))}
            </ul>
            <dl className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/10 pt-5 text-xs text-ink/60">
              {allTags.map((tag) => (
                <div key={tag} className="flex items-center gap-2">
                  <dt className="rounded-full border border-ink/20 px-1.5 py-px font-bold uppercase tracking-wider">
                    {tag}
                  </dt>
                  <dd>{tagLabels[tag]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
