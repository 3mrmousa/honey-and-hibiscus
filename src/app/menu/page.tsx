import type { Metadata } from "next";
import { menu, menuNotes, tagLabels, type Tag } from "@/content/menu";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { DottedRow } from "@/components/ui/DottedRow";
import { MenuNav } from "@/components/site/MenuNav";
import { Photo, Dots, type PhotoName } from "@/components/art/Photos";

export const metadata: Metadata = {
  title: `Menu — ${site.name}`,
  description: "Coffee, breakfast served all day, and the pastry case. Prices in Egyptian pounds.",
};

const allTags = Object.keys(tagLabels) as Tag[];

/** Which photograph stands beside each menu section. */
const sectionPhoto: Record<string, PhotoName> = {
  coffee: "icedCoffee",
  "not-coffee": "icedLatte",
  breakfast: "milkPour",
  sweet: "croissant",
};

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
        <div className="divide-y divide-brown/15">
          {menu.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-40 py-10 sm:py-14">
              <div className="grid gap-8 lg:grid-cols-[0.42fr_1fr] lg:gap-16">
                <div>
                  <Reveal>
                    <h2 className="display-tight text-[clamp(1.9rem,3.4vw,2.7rem)] text-brown">{category.title}</h2>
                  </Reveal>
                  <Reveal delay={0.06}>
                    <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-brown-soft">{category.note}</p>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <Photo
                      name={sectionPhoto[category.id] ?? "icedCoffee"}
                      shape="blob-c"
                      sizes="(max-width: 1024px) 70vw, 26vw"
                      className="mt-6 hidden aspect-[4/5] w-full max-w-[17rem] lg:block"
                    />
                  </Reveal>
                </div>

                <Reveal delay={0.08}>
                  <ul className="divide-y divide-brown/10">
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
          <div className="card relative mt-6 overflow-hidden">
            <Dots className="absolute -right-4 -top-6 size-28 text-brown/12" />
            <div className="grid gap-8 p-7 sm:grid-cols-[1fr_0.9fr] sm:p-10">
              <div>
                <h2 className="display text-[1.7rem] text-brown">Good to know</h2>
                <ul className="mt-4 space-y-2.5">
                  {menuNotes.map((note) => (
                    <li key={note} className="flex gap-3 text-[0.95rem] leading-relaxed text-brown-soft">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-rust" />
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 self-start border-t border-brown/15 pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                {allTags.map((tag) => (
                  <div key={tag} className="flex items-baseline gap-2">
                    <dt className="rounded-full bg-brown/10 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-brown-soft">
                      {tag}
                    </dt>
                    <dd className="text-[0.88rem] text-brown-soft">{tagLabels[tag]}</dd>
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
