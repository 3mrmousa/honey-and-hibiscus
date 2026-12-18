import { cn } from "@/lib/cn";

/** A ribbon of words that scrolls forever. Pure CSS so it never fights GSAP. */
export function Marquee({
  items,
  className,
  reverse = false,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
}) {
  const track = [...items, ...items];

  return (
    <div className={cn("overflow-hidden border-y-[3px] border-ink bg-marigold py-3", className)}>
      <div
        className="flex w-max animate-marquee gap-8 whitespace-nowrap will-change-transform"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8 font-display text-sm font-semibold uppercase tracking-[0.14em] text-ink">
            {item}
            <span aria-hidden className="text-cream">
              ★
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
