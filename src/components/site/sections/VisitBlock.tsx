import { MapPin, Clock, Phone } from "lucide-react";
import { site, visit } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Art } from "@/components/art/Art";

export function VisitBlock() {
  return (
    <section className="pb-4">
      <Container>
        <div className="overflow-hidden rounded-[2.5rem] border-[3px] border-ink bg-cream shadow-[8px_8px_0_0_var(--color-ink)]">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <Reveal>
                <SectionLabel>Visit</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-5 text-[clamp(2rem,4vw,3.2rem)]">{visit.title}</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 max-w-md text-sm font-semibold leading-relaxed text-ink-soft">{visit.intro}</p>
              </Reveal>
              <Reveal delay={0.16} className="mt-8">
                <Button href={site.address.mapUrl}>Open in maps</Button>
              </Reveal>
              <Reveal delay={0.2}>
                <Art name="shop" className="mt-8 w-40 -rotate-2 sm:w-48" />
              </Reveal>
            </div>

            <div className="grid gap-4">
              <Reveal delay={0.1}>
                <div className="flex gap-4 rounded-2xl border-[3px] border-ink bg-paper p-5">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-terracotta" />
                  <div>
                    <p className="eyebrow text-ink/50">Address</p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="flex gap-4 rounded-2xl border-[3px] border-ink bg-paper p-5">
                  <Clock className="mt-0.5 size-5 shrink-0 text-terracotta" />
                  <div className="w-full">
                    <p className="eyebrow text-ink/50">Hours</p>
                    <ul className="mt-1 space-y-1 text-sm font-semibold text-ink">
                      {site.hours.map((h) => (
                        <li key={h.days} className="flex justify-between gap-4">
                          <span className="text-ink-soft">{h.days}</span>
                          <span className="tabular-nums">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="flex gap-4 rounded-2xl border-[3px] border-ink bg-paper p-5">
                  <Phone className="mt-0.5 size-5 shrink-0 text-terracotta" />
                  <div>
                    <p className="eyebrow text-ink/50">Call ahead</p>
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm font-semibold text-ink hover:text-terracotta">
                      {site.phone}
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
          <p className="border-t-[3px] border-ink bg-butter px-8 py-3 text-xs font-bold text-ink/80 sm:px-12">{visit.note}</p>
        </div>
      </Container>
    </section>
  );
}
