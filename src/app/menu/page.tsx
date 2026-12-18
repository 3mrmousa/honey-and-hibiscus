import type { Metadata } from "next";
import { menu, menuNotes, tagLabels, type Tag } from "@/content/menu";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { DottedRow } from "@/components/ui/DottedRow";
import { MenuNav } from "@/components/site/MenuNav";
import { Plate, sectionPlate } from "@/components/art/Art";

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

      <Container className="pb-10">
        <div className="divide-y divide-ink/25">
          {menu.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-36 py-12 sm:py-16">
              <div className="grid gap-8 lg:grid-cols-[0.4fr_1fr] lg:gap-16">
                <div>
                  <Reveal>
                    <h2 className="text-[clamp(1.8rem,3.2vw,2.5rem)]">{category.title}</h2>
                  </Reveal>
                  <Reveal delay={0.06}>
                    <p className="mt-3 max-w-xs font-display text-[0.98rem] italic leading-relaxed text-ink-soft">
                      {category.note}
                    </p>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <Plate
                      name={sectionPlate[category.id] ?? "coffee"}
                      caption
                      sizes="(max-width: 1024px) 70vw, 24vw"
                      className="mt-7 hidden max-w-[15rem] lg:block"
                      imgClassName="mx-auto max-h-64 w-auto object-contain"
                    />
                  </Reveal>
                </div>

                <Reveal delay={0.08}>
                  <ul className="divide-y divide-ink/15">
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
          <div className="card-paper mt-6">
            <div aria-hidden className="gingham-soft h-2.5" />
            <div className="grid gap-8 p-8 sm:grid-cols-[1fr_0.9fr] sm:p-10">
              <div>
                <h2 className="text-[1.6rem]">Good to know</h2>
                <ul className="mt-4 space-y-2.5">
                  {menuNotes.map((note) => (
                    <li key={note} className="flex gap-3 text-[1rem] leading-relaxed text-ink-soft">
                      <span aria-hidden className="mt-1 text-brick">
                        ✦
                      </span>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 self-start border-t border-ink/20 pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                {allTags.map((tag) => (
                  <div key={tag} className="flex items-baseline gap-2">
                    <dt className="smallcaps border border-ink/30 px-1.5 py-0.5 text-[0.52rem] text-ink/70">{tag}</dt>
                    <dd className="font-display text-[0.9rem] italic text-ink-soft">{tagLabels[tag]}</dd>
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
