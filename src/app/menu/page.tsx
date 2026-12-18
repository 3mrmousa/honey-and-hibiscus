import type { Metadata } from "next";
import { menu, menuNotes, tagLabels, type Tag } from "@/content/menu";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { DottedRow } from "@/components/ui/DottedRow";
import { cn } from "@/lib/cn";
import { MenuNav } from "@/components/site/MenuNav";
import { Art, type ArtName } from "@/components/art/Art";

/** One drawing and one colour per menu section, matched by section id. */
const sectionArt: Record<string, { art: ArtName; bg: string }> = {
  coffee: { art: "cup", bg: "bg-sky" },
  "not-coffee": { art: "matcha", bg: "bg-pink" },
  breakfast: { art: "toast", bg: "bg-butter" },
  sweet: { art: "cake", bg: "bg-blush" },
};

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
          {menu.map((category, i) => (
            <section key={category.id} id={category.id} className="scroll-mt-32 py-12 sm:py-16">
              <div className="grid gap-8 lg:grid-cols-[0.42fr_1fr] lg:gap-16">
                <div>
                  <Reveal>
                    <h2 className="text-[clamp(1.9rem,3.4vw,2.8rem)]">{category.title}</h2>
                  </Reveal>
                  <Reveal delay={0.06}>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">{category.note}</p>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <div
                      className={cn(
                        "relative mt-7 hidden aspect-[5/4] w-full max-w-[15rem] place-items-center rounded-[1.75rem] border-[3px] border-ink shadow-[6px_6px_0_0_var(--color-ink)] lg:grid",
                        sectionArt[category.id]?.bg ?? "bg-butter"
                      )}
                    >
                      <Art name={sectionArt[category.id]?.art ?? "cup"} className="w-[62%]" />
                      <span className="absolute -left-2 -top-3 rounded-full border-[3px] border-ink bg-cream px-2.5 py-0.5 font-display text-xs font-bold">
                        0{i + 1}
                      </span>
                    </div>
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
          <div className="mt-6 flex flex-col gap-6 rounded-[2rem] border-[3px] border-ink bg-cream p-8 shadow-[6px_6px_0_0_var(--color-ink)] sm:flex-row sm:items-start sm:p-10">
            <Art name="croissant" className="w-20 shrink-0 -rotate-6" />
            <div>
            <h2 className="text-2xl">Good to know</h2>
            <ul className="mt-5 space-y-2 text-sm text-ink-soft">
              {menuNotes.map((note) => (
                <li key={note} className="flex gap-3 font-semibold">
                  <span aria-hidden className="text-terracotta">
                    ✺
                  </span>
                  {note}
                </li>
              ))}
            </ul>
            <dl className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t-2 border-dashed border-ink/25 pt-5 text-xs text-ink/70">
              {allTags.map((tag) => (
                <div key={tag} className="flex items-center gap-2">
                  <dt className="rounded-full border-2 border-ink bg-butter px-1.5 py-px font-bold uppercase tracking-wider">
                    {tag}
                  </dt>
                  <dd>{tagLabels[tag]}</dd>
                </div>
              ))}
            </dl>
            </div>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
