"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Art } from "@/components/art/Art";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled ? "border-b-[3px] border-ink bg-paper" : "border-b-[3px] border-transparent",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <Art name="cup" className="w-9 shrink-0" />
          <span className="font-display text-xl font-bold leading-none tracking-tight">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full border-[3px] border-transparent px-4 py-2 font-display text-sm font-semibold transition-colors",
                  active ? "border-ink bg-butter" : "text-ink/70 hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-full border-[3px] border-ink bg-terracotta px-5 py-2.5 font-display text-sm font-semibold text-cream shadow-[3px_3px_0_0_var(--color-ink)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Book a table
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full border-[3px] border-ink bg-cream md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <div
        className={cn(
          "overflow-hidden bg-paper transition-[max-height] duration-300 md:hidden",
          open ? "max-h-96 border-b-[3px] border-ink" : "max-h-0",
        )}
      >
        <Container className="flex flex-col gap-2 py-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl border-[3px] border-ink bg-cream px-4 py-3 font-display text-xl font-semibold"
            >
              {item.label}
            </Link>
          ))}
        </Container>
      </div>
    </header>
  );
}
