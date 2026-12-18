import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-ink/10 bg-cream">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl leading-none">{site.name}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">{site.description}</p>
          <p className="mt-6 font-script text-2xl text-terracotta">see you in the courtyard</p>
        </div>

        <div>
          <p className="eyebrow text-ink/50">Visit</p>
          <address className="mt-4 space-y-1 text-sm not-italic text-ink-soft">
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="block hover:text-ink">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="block hover:text-ink">
              {site.email}
            </a>
          </address>
        </div>

        <div>
          <p className="eyebrow text-ink/50">Pages</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-soft">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="inline-flex items-center gap-1 hover:text-ink">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-ink/10 py-6 text-xs text-ink/50 sm:flex-row sm:items-center sm:justify-between">
        <p>{site.footerNote}</p>
        <p>
          Template by <span className="text-ink">Amr Mousa</span>
        </p>
      </Container>
    </footer>
  );
}
