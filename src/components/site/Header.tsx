"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/content/site";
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
      <div
        className={cn(
          "border-b transition-colors duration-300",
          scrolled ? "border-brown/10 bg-putty/95 backdrop-blur" : "border-transparent bg-putty",
        )}
      >
        <Container className="flex h-[4.75rem] items-center justify-between gap-4">
          <Link href="/" className="flex items-baseline gap-1.5 leading-none">
            <span className="display-tight text-[1.6rem] text-brown">honey</span>
            <span className="display text-[1.6rem] leading-none text-rust">&amp;</span>
            <span className="display text-[1.6rem] leading-none text-brown">hibiscus</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors",
                    active ? "bg-brown text-shell" : "text-brown-soft hover:bg-brown/8 hover:text-brown",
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
              className="inline-flex size-10 items-center justify-center rounded-full bg-brown text-shell md:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </Container>
      </div>

      <div
        className={cn(
          "overflow-hidden bg-shell transition-[max-height] duration-300 md:hidden",
          open ? "max-h-96" : "max-h-0",
        )}
      >
        <Container className="flex flex-col py-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-brown/10 py-3.5 text-[0.95rem] font-medium text-brown last:border-0"
            >
              {item.label}
            </Link>
          ))}
        </Container>
      </div>
    </header>
  );
}
