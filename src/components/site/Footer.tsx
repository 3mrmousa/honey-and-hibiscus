import Link from "next/link";
import { nav, site } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div aria-hidden className="gingham h-2 opacity-90" />

      <Container className="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-baseline gap-2 leading-none">
            <span className="script text-4xl text-paper">Honey</span>
            <span className="smallcaps pb-1 text-[0.62rem] text-blush">&amp; Hibiscus</span>
          </div>
          <p className="mt-5 max-w-xs font-display text-[0.98rem] italic leading-relaxed text-paper/70">
            {site.description}
          </p>
          <p className="mt-6 font-display text-[1.05rem] italic text-blush">See you in the courtyard.</p>
        </div>

        <div>
          <p className="smallcaps text-blush/80">Visit</p>
          <address className="mt-4 space-y-1.5 text-[0.98rem] not-italic text-paper/75">
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="block hover:text-paper">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="block hover:text-paper">
              {site.email}
            </a>
          </address>
        </div>

        <div>
          <p className="smallcaps text-blush/80">Pages</p>
          <ul className="mt-4 space-y-1.5 text-[0.98rem] text-paper/75">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[0.98rem] text-paper/75">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="hover:text-paper">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-paper/20 py-6 text-[0.8rem] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
        <p>{site.footerNote}</p>
        <p>
          Template by <span className="text-paper/80">Amr Mousa</span>
        </p>
      </Container>
    </footer>
  );
}
