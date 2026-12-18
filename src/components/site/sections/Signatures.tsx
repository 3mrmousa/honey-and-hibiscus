import { signatures, site } from "@/content/site";
import { money } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Plate, dishPlate } from "@/components/art/Art";

export function Signatures() {
  return (
    <section className="stripes border-y border-ink/25 py-20 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <SectionLabel>On the bar today</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 max-w-lg text-[clamp(1.9rem,3.8vw,2.9rem)]">Three things to order first</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs font-display text-[0.98rem] italic leading-relaxed text-ink-soft">
              The pastry case changes with the season, the coffee does not. These three are on the menu all year.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {signatures.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08}>
              <article className="card-paper flex h-full flex-col p-5">
                <div className="relative bg-cream">
                  <Plate
                    name={dishPlate[item.name] ?? "coffee"}
                    bare
                    caption={false}
                    sizes="(max-width: 640px) 80vw, 26vw"
                    imgClassName="mx-auto h-56 w-auto object-contain"
                  />
                  <span className="smallcaps absolute left-0 top-0 bg-cream/85 px-2 py-1 text-[0.55rem] text-brick">
                    {item.badge}
                  </span>
                </div>

                <div className="rule-hair mt-5 pt-4">
                  <div className="leader">
                    <h3 className="font-display text-[1.32rem] leading-tight">{item.name}</h3>
                    <span aria-hidden className="leader-fill" />
                    <span className="prices shrink-0 font-display text-[1.1rem]">
                      {money(item.price, site.currency)}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-[0.96rem] italic leading-snug text-ink-soft">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
