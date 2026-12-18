import Link from "next/link";
import { nav, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Bean } from "@/components/art/Photos";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-brown text-shell">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-baseline gap-1.5 leading-none">
            <span className="display-tight text-[1.8rem]">honey</span>
            <span className="display text-[1.8rem] text-clay">&amp;</span>
            <span className="display text-[1.8rem]">hibiscus</span>
          </div>
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-shell/70">{site.description}</p>
          <p className="mt-6 display text-[1.1rem] text-clay">See you in the courtyard.</p>
        </div>

        <div>
          <p className="eyebrow text-clay">Visit</p>
          <address className="mt-4 space-y-1.5 text-[0.95rem] not-italic text-shell/75">
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="block hover:text-shell">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="block hover:text-shell">
              {site.email}
            </a>
          </address>
        </div>

        <div>
          <p className="eyebrow text-clay">Pages</p>
          <ul className="mt-4 space-y-1.5 text-[0.95rem] text-shell/75">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-shell">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[0.95rem] text-shell/75">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="hover:text-shell">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-shell/20 py-6 text-[0.8rem] text-shell/50 sm:flex-row sm:items-center sm:justify-between">
        <p>{site.footerNote}</p>
        <p className="flex items-center gap-2">
          Template by <span className="text-shell/80">Amr Mousa</span>
          <Bean className="w-3 text-clay" />
        </p>
      </Container>
    </footer>
  );
}
