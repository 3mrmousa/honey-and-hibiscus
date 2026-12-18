import type { Metadata } from "next";
import { site, visit } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "@/components/site/ContactForm";
import { Plate } from "@/components/art/Art";

export const metadata: Metadata = {
  title: `Visit — ${site.name}`,
  description: "Address, opening hours, phone number and a table request form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Visit" title={visit.title} intro={visit.intro} />

      <Container className="pb-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="space-y-9">
            <Reveal>
              <div>
                <SectionLabel>Address</SectionLabel>
                <p className="mt-3 font-display text-[1.25rem] leading-snug">
                  {site.address.line1}, {site.address.line2}
                </p>
                <a
                  href={site.address.mapUrl}
                  className="mt-2 inline-block font-display text-[0.98rem] italic text-brick underline decoration-brick/40 underline-offset-4 hover:decoration-brick"
                >
                  Open in maps
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rule pt-6">
                <SectionLabel>Hours</SectionLabel>
                <ul className="mt-3 space-y-1.5">
                  {site.hours.map((h) => (
                    <li key={h.days} className="leader">
                      <span className="font-display text-[1.05rem] italic text-ink-soft">{h.days}</span>
                      <span aria-hidden className="leader-fill" />
                      <span className="prices font-display text-[1.08rem]">{h.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-display text-[0.92rem] italic text-ink/60">{visit.note}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rule grid gap-4 pt-6 sm:grid-cols-2">
                <div>
                  <p className="smallcaps text-ink/45">Call ahead</p>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-1.5 block font-display text-[1.05rem] hover:text-brick">
                    {site.phone}
                  </a>
                </div>
                <div>
                  <p className="smallcaps text-ink/45">Write</p>
                  <a href={`mailto:${site.email}`} className="mt-1.5 block font-display text-[1.05rem] hover:text-brick">
                    {site.email}
                  </a>
                </div>
                <div>
                  <p className="smallcaps text-ink/45">Instagram</p>
                  <a href={site.socials[0].href} className="mt-1.5 block font-display text-[1.05rem] hover:text-brick">
                    {site.socials[0].label}
                  </a>
                </div>
                <div>
                  <p className="smallcaps text-ink/45">WhatsApp</p>
                  <a
                    href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`}
                    className="mt-1.5 block font-display text-[1.05rem] hover:text-brick"
                  >
                    {site.phone}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="frame-ornate bg-cream p-4">
                <div className="border border-ink/20 px-4 py-5">
                  <Plate
                    name="orange"
                    bare
                    caption={false}
                    sizes="(max-width: 1024px) 80vw, 36vw"
                    imgClassName="mx-auto max-h-64 w-auto object-contain"
                  />
                </div>
                <p className="mt-3 pb-1 text-center">
                  <span className="smallcaps text-ink/55">Pl. VI</span>
                  <span className="mx-2 text-ink/30">·</span>
                  <span className="font-display text-[0.9rem] italic text-ink">Citrus aurantium</span>
                </p>
              </div>
              <p className="mt-4 text-center font-display text-[0.95rem] italic text-ink/60">
                Two minutes from the Zamalek metro, behind the old cinema.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </>
  );
}
