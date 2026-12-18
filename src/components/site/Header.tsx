"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* the printed edge of the card */}
      <div aria-hidden className="gingham h-2" />

      <div
        className={cn(
          "border-b transition-colors duration-300",
          scrolled
            ? "border-ink/35 bg-paper/95 backdrop-blur-[2px]"
            : "border-ink/20 bg-paper",
        )}
      >
        <Container className="flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" className="group flex items-baseline gap-2 leading-none">
            <span className="script text-[1.9rem] leading-none text-ink">Honey</span>
            <span className="smallcaps pb-0.5 text-[0.6rem] text-brick">&amp; Hibiscus</span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "smallcaps border-b pb-1 transition-colors",
                    active
                      ? "border-brick text-ink"
                      : "border-transparent text-ink/60 hover:border-ink/30 hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn hidden sm:inline-flex">
              Book a table
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-10 items-center justify-center border border-ink md:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </Container>
      </div>

      <div
        className={cn(
          "overflow-hidden border-b border-ink/25 bg-cream transition-[max-height] duration-300 md:hidden",
          open ? "max-h-96" : "max-h-0",
        )}
      >
        <Container className="flex flex-col py-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="smallcaps border-b border-ink/15 py-3.5 last:border-0"
            >
              {item.label}
            </Link>
          ))}
        </Container>
      </div>
    </header>
  );
}
