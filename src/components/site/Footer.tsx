import Link from "next/link";
import { nav, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Art } from "@/components/art/Art";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t-[3px] border-ink bg-moss text-cream">
      <Container className="relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <Art name="sparkle" className="pointer-events-none absolute end-4 top-6 w-10" />
        <div>
          <div className="flex items-center gap-3">
            <Art name="cup" className="w-10" />
            <p className="font-display text-3xl font-bold leading-none">{site.name}</p>
          </div>
          <p className="mt-4 max-w-xs text-sm font-semibold leading-relaxed text-cream/85">{site.description}</p>
          <p className="mt-6 font-script text-3xl text-butter">see you in the courtyard</p>
        </div>

        <div>
          <p className="eyebrow text-butter">Visit</p>
          <address className="mt-4 space-y-1 text-sm font-semibold not-italic text-cream/85">
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="block hover:text-butter">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="block hover:text-butter">
              {site.email}
            </a>
          </address>
        </div>

        <div>
          <p className="eyebrow text-butter">Pages</p>
          <ul className="mt-4 space-y-2 text-sm font-semibold text-cream/85">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-butter">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-cream/85">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="hover:text-butter">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t-[3px] border-cream/25 py-6 text-xs font-semibold text-cream/70 sm:flex-row sm:items-center sm:justify-between">
        <p>{site.footerNote}</p>
        <p>
          Template by <span className="text-cream">Amr Mousa</span>
        </p>
      </Container>
    </footer>
  );
}
