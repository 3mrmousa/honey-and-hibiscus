"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

/** Printed tabs that jump between menu sections and follow the scroll. */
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
    <div className="sticky top-[4.6rem] z-40 border-y border-ink/30 bg-paper/95 backdrop-blur-[2px]">
      <Container className="flex gap-6 overflow-x-auto py-3">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={cn(
              "smallcaps whitespace-nowrap border-b pb-1 transition-colors",
              active === c.id
                ? "border-brick text-ink"
                : "border-transparent text-ink/55 hover:border-ink/30 hover:text-ink",
            )}
          >
            {c.title}
          </a>
        ))}
      </Container>
    </div>
  );
}
