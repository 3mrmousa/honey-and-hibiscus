"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

/** Sticky chips that jump between menu sections and follow the scroll. */
export function MenuNav({ categories }: { categories: { id: string; title: string }[] }) {
  const [active, setActive] = useState(categories[0]?.id);

  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [categories]);

  return (
    <div className="sticky top-20 z-40 border-y border-ink/10 bg-paper/90 backdrop-blur-md">
      <Container className="flex gap-2 overflow-x-auto py-3">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={cn(
              "whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors",
              active === c.id
                ? "border-ink bg-ink text-cream"
                : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink",
            )}
          >
            {c.title}
          </a>
        ))}
      </Container>
    </div>
  );
}
