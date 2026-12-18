import type { Metadata } from "next";
import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { site, visit } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/site/ContactForm";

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
          <div className="space-y-8">
            <Reveal>
              <div className="rounded-[1.75rem] border-[3px] border-ink bg-cream p-7 shadow-[5px_5px_0_0_var(--color-ink)]">
                <div className="flex gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-terracotta" />
                  <div>
                    <p className="eyebrow text-ink/50">Address</p>
                    <p className="mt-1 text-base text-ink">
                      {site.address.line1}, {site.address.line2}
                    </p>
                    <a
                      href={site.address.mapUrl}
                      className="mt-2 inline-block text-sm font-semibold text-terracotta underline decoration-1 underline-offset-4"
                    >
                      Open in maps
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rounded-[1.75rem] border-[3px] border-ink bg-cream p-7 shadow-[5px_5px_0_0_var(--color-ink)]">
                <div className="flex gap-4">
                  <Clock className="mt-0.5 size-5 shrink-0 text-terracotta" />
                  <div className="w-full">
                    <p className="eyebrow text-ink/50">Hours</p>
                    <ul className="mt-2 space-y-2 text-sm">
                      {site.hours.map((h) => (
                        <li key={h.days} className="flex justify-between gap-6 border-b border-ink/10 pb-2">
                          <span className="text-ink-soft">{h.days}</span>
                          <span className="tabular-nums text-ink">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs text-ink/55">{visit.note}</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 rounded-2xl border-[3px] border-ink bg-cream px-5 py-4 font-display text-sm font-semibold transition-colors hover:bg-butter"
                >
                  <Phone className="size-4 text-terracotta" />
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 rounded-2xl border-[3px] border-ink bg-cream px-5 py-4 font-display text-sm font-semibold transition-colors hover:bg-butter"
                >
                  <Mail className="size-4 text-terracotta" />
                  {site.email}
                </a>
                <a
                  href={site.socials[0].href}
                  className="flex items-center gap-3 rounded-2xl border-[3px] border-ink bg-cream px-5 py-4 font-display text-sm font-semibold transition-colors hover:bg-butter"
                >
                  <Instagram className="size-4 text-terracotta" />
                  {site.socials[0].label}
                </a>
                <a
                  href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`}
                  className="flex items-center gap-3 rounded-2xl border-[3px] border-ink bg-cream px-5 py-4 font-display text-sm font-semibold transition-colors hover:bg-butter"
                >
                  <Phone className="size-4 text-terracotta" />
                  WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              {/* A drawn map card instead of an embedded map: no API key, no
                  third-party frame, and it always loads. */}
              <a
                href={site.address.mapUrl}
                className="group relative block overflow-hidden rounded-[1.75rem] border-[3px] border-ink bg-blush/70 p-7 shadow-[5px_5px_0_0_var(--color-ink)] transition-transform hover:-translate-y-0.5"
              >
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(36,27,18,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(36,27,18,0.12) 1px, transparent 1px)",
                    backgroundSize: "38px 38px",
                  }}
                />
                <div className="relative flex items-start justify-between gap-6">
                  <div>
                    <p className="eyebrow text-ink/50">Find the green door</p>
                    <p className="mt-2 font-display text-2xl leading-tight">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-terracotta">
                      Open in maps
                      <span aria-hidden className="transition-transform group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </p>
                  </div>
                  <span aria-hidden className="mt-1 flex size-11 shrink-0 items-center justify-center rounded-full bg-terracotta text-cream">
                    <MapPin className="size-5" />
                  </span>
                </div>
              </a>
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
