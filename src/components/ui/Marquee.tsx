import { cn } from "@/lib/cn";

/** A printed ribbon: small caps running between two rules, with a fleuron between each item. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];

  return (
    <div className={cn("rule-double overflow-hidden py-3", className)}>
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8">
            <span className="smallcaps text-ink/75">{item}</span>
            <span aria-hidden className="text-brick">
              ❧
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
