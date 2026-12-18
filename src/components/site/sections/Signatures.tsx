import { signatures, site } from "@/content/site";
import { money } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Photo, type PhotoName } from "@/components/art/Photos";

/** Which photograph stands for each signature. */
const signaturePhoto: Record<string, PhotoName> = {
  "Hibiscus cold brew": "icedCoffee",
  "Cardamom bun": "cardamomBun",
  "Honey cake": "honeyCake",
};

export function Signatures() {
  return (
    <section className="relative py-16 sm:py-24">
      <Photo
        name="bunCut"
        shape="none"
        sizes="18vw"
        className="pointer-events-none absolute right-4 top-2 hidden w-48 rotate-[7deg] lg:block"
      />
      <Container className="relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <SectionLabel>On the bar today</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display-tight mt-4 max-w-xl text-[clamp(2.1rem,4.4vw,3.4rem)] text-brown">
                Three things to order first
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-[0.95rem] leading-relaxed text-brown-soft">
              The pastry case changes with the season, the coffee does not. These three are on the menu all year.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {signatures.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08}>
              <article className="card flex h-full flex-col overflow-hidden">
                <div className="relative">
                  <Photo
                    name={signaturePhoto[item.name] ?? "icedCoffee"}
                    shape="round"
                    sizes="(max-width: 640px) 88vw, 30vw"
                    className="aspect-[5/4] w-full rounded-none"
                  />
                  <span className="absolute left-3 top-3 chip chip-quiet bg-shell/90">{item.badge}</span>
                  <span className="absolute right-3 top-3 chip">{money(item.price, site.currency)}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="display text-[1.35rem] leading-tight text-brown">{item.name}</h3>
                  <p className="mt-2 text-[0.92rem] leading-snug text-brown-soft">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
