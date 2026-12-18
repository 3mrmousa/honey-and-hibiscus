import Image from "next/image";
import { signatures, site } from "@/content/site";
import { money } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Signatures() {
  return (
    <section className="bg-cream py-20 sm:py-28">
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
            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
              The pastry case changes with the season, the coffee does not. These three are on the menu all year.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {signatures.map((item, i) => (
            <Reveal key={item.name} kind="scale" delay={i * 0.08}>
              <article className="group h-full overflow-hidden rounded-card border border-ink/10 bg-paper">
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-terracotta">
                    {item.badge}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl">{item.name}</h3>
                    <span className="font-display text-lg tabular-nums">{money(item.price, site.currency)}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
