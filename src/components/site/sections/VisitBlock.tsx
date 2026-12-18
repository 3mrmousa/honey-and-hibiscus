import { site, visit } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Dots } from "@/components/art/Photos";

export function VisitBlock() {
  return (
    <section className="pb-4">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-brown text-shell">
          <Dots className="absolute -right-6 top-6 size-40 text-shell/10" />
          <div className="grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <Reveal>
                <p className="eyebrow flex items-center gap-3 text-clay">
                  <span aria-hidden className="size-2 rounded-full bg-clay" />
                  Visit
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="display-tight mt-4 text-[clamp(2.1rem,4.4vw,3.4rem)]">{visit.title}</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-shell/75">{visit.intro}</p>
              </Reveal>
              <Reveal delay={0.16} className="mt-8">
                <Button href={site.address.mapUrl} className="bg-rust hover:bg-shell hover:text-brown">
                  Open in maps
                </Button>
              </Reveal>
            </div>

            <div className="divide-y divide-shell/20">
              <Reveal delay={0.1}>
                <div className="pb-5">
                  <p className="eyebrow text-clay">Address</p>
                  <p className="mt-2 text-[1.05rem] leading-snug">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="py-5">
                  <p className="eyebrow text-clay">Hours</p>
                  <ul className="mt-2 space-y-1">
                    {site.hours.map((h) => (
                      <li key={h.days} className="flex items-baseline justify-between gap-4">
                        <span className="text-[0.95rem] text-shell/75">{h.days}</span>
                        <span className="prices text-[1rem] font-semibold">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="pt-5">
                  <p className="eyebrow text-clay">Call ahead</p>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-2 block text-[1.05rem] hover:text-clay">
                    {site.phone}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
          <p className="border-t border-shell/15 px-7 py-3 text-[0.85rem] text-shell/60 sm:px-12">{visit.note}</p>
        </div>
      </Container>
    </section>
  );
}
