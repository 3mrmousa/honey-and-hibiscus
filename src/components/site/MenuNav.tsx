"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

/** Sticky category chips on the menu page. */
export function MenuNav({ categories }: { categories: { id: string; title: string }[] }) {
  const [active, setActive] = useState(categories[0]?.id ?? "");

  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const onScroll = () => {
      const y = window.scrollY + 180;
      let current = categories[0]?.id ?? "";
      for (const el of sections) {
        if (el.offsetTop <= y) current = el.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [categories]);

  return (
    <div className="sticky top-[4.75rem] z-40 border-y border-brown/10 bg-putty/95 backdrop-blur">
      <Container className="flex gap-2 overflow-x-auto py-3">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={cn(
              "shrink-0 rounded-full px-4 py-1.5 text-[0.85rem] font-semibold transition-colors",
              active === c.id ? "bg-rust text-shell" : "bg-brown/8 text-brown-soft hover:bg-brown/15",
            )}
          >
            {c.title}
          </a>
        ))}
      </Container>
    </div>
  );
}
