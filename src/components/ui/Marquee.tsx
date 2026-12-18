import { cn } from "@/lib/cn";
import { Bean } from "@/components/art/Photos";

/** A rust ribbon running across the page. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];

  return (
    <div className={cn("relative overflow-hidden bg-rust py-3.5 text-shell", className)}>
      <div className="marquee-track items-center gap-8">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8">
            <span className="display text-[1.05rem] whitespace-nowrap">{item}</span>
            <Bean className="w-3 shrink-0 text-shell/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
