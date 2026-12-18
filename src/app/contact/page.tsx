import type { Metadata } from "next";
import { site, visit } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "@/components/site/ContactForm";
import { Photo } from "@/components/art/Photos";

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
                <p className="display mt-3 text-[1.4rem] leading-snug text-brown">
                  {site.address.line1}, {site.address.line2}
                </p>
                <a
                  href={site.address.mapUrl}
                  className="mt-2 inline-block text-[0.92rem] font-semibold text-rust underline decoration-rust/30 underline-offset-4 hover:decoration-rust"
                >
                  Open in maps
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="border-t border-brown/15 pt-6">
                <SectionLabel>Hours</SectionLabel>
                <ul className="mt-3 space-y-1.5">
                  {site.hours.map((h) => (
                    <li key={h.days} className="flex items-baseline justify-between gap-4">
                      <span className="text-[0.95rem] text-brown-soft">{h.days}</span>
                      <span className="prices text-[1rem] font-semibold text-brown">{h.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.88rem] text-brown-mute">{visit.note}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-4 border-t border-brown/15 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brown-mute">Call ahead</p>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-1.5 block text-[1rem] font-semibold text-brown hover:text-rust">
                    {site.phone}
                  </a>
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brown-mute">Write</p>
                  <a href={`mailto:${site.email}`} className="mt-1.5 block text-[1rem] font-semibold text-brown hover:text-rust">
                    {site.email}
                  </a>
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brown-mute">Instagram</p>
                  <a href={site.socials[0].href} className="mt-1.5 block text-[1rem] font-semibold text-brown hover:text-rust">
                    @honeyandhibiscus
                  </a>
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brown-mute">WhatsApp</p>
                  <a href={`tel:${site.whatsapp.replace(/\s/g, "")}`} className="mt-1.5 block text-[1rem] font-semibold text-brown hover:text-rust">
                    {site.whatsapp}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <Photo
                name="overheadWood"
                shape="blob-c"
                sizes="(max-width: 1024px) 88vw, 40vw"
                className="aspect-[16/10] w-full"
              />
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
