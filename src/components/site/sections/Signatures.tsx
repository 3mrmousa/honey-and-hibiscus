import { signatures, site } from "@/content/site";
import { money } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Art, dishArt } from "@/components/art/Art";

const tiles = ["bg-sky", "bg-butter", "bg-pink"];

export function Signatures() {
  return (
    <section className="border-y-[3px] border-ink bg-blush/60 py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <SectionLabel>On the bar today</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-5 max-w-lg text-[clamp(2rem,4vw,3.2rem)]">Three things to order first</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm font-semibold leading-relaxed text-ink-soft">
              The pastry case changes with the season, the coffee does not. These three are on the menu all year.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {signatures.map((item, i) => (
            <Reveal key={item.name} kind="scale" delay={i * 0.08}>
              <article className="group h-full overflow-hidden rounded-[2rem] border-[3px] border-ink bg-cream shadow-[6px_6px_0_0_var(--color-ink)] transition-transform duration-200 hover:-translate-y-1">
                <div className={`relative flex aspect-4/3 items-center justify-center border-b-[3px] border-ink ${tiles[i % 3]}`}>
                  <Art
                    name={dishArt[item.name] ?? "cup"}
                    className="w-40 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  />
                  <span className="absolute left-4 top-4 rotate-[-4deg] rounded-full border-[3px] border-ink bg-cream px-3 py-1 font-display text-[0.65rem] font-bold uppercase tracking-wider">
                    {item.badge}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl">{item.name}</h3>
                    <span className="shrink-0 rounded-full border-[3px] border-ink bg-marigold px-2.5 py-0.5 font-display text-sm font-bold tabular-nums">
                      {money(item.price, site.currency)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
