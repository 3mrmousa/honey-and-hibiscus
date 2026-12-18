import { site, visit } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export function VisitBlock() {
  return (
    <section className="pb-4">
      <Container>
        <div className="card-paper">
          <div aria-hidden className="gingham h-2.5" />
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <Reveal>
                <SectionLabel>Visit</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-4 text-[clamp(1.9rem,3.8vw,2.9rem)]">{visit.title}</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 max-w-md font-display text-[1.02rem] italic leading-relaxed text-ink-soft">
                  {visit.intro}
                </p>
              </Reveal>
              <Reveal delay={0.16} className="mt-8">
                <Button href={site.address.mapUrl}>Open in maps</Button>
              </Reveal>
            </div>

            <div className="divide-y divide-ink/20">
              <Reveal delay={0.1}>
                <div className="pb-5">
                  <p className="smallcaps text-ink/45">Address</p>
                  <p className="mt-2 font-display text-[1.05rem] leading-snug">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="py-5">
                  <p className="smallcaps text-ink/45">Hours</p>
                  <ul className="mt-2 space-y-1">
                    {site.hours.map((h) => (
                      <li key={h.days} className="leader">
                        <span className="font-display text-[1.02rem] italic text-ink-soft">{h.days}</span>
                        <span aria-hidden className="leader-fill" />
                        <span className="prices font-display text-[1.05rem]">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="pt-5">
                  <p className="smallcaps text-ink/45">Call ahead</p>
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    className="mt-2 block font-display text-[1.05rem] hover:text-brick"
                  >
                    {site.phone}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
          <p className="border-t border-ink/25 bg-cream px-8 py-3 font-display text-[0.9rem] italic text-ink/70 sm:px-12">
            {visit.note}
          </p>
        </div>
      </Container>
    </section>
  );
}
