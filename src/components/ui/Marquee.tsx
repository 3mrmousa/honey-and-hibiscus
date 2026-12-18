import { cn } from "@/lib/cn";

/**
 * A ribbon of words that scrolls forever. Pure CSS so it never fights GSAP.
 * Pass `reverse` to run it the other way.
 */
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
    <div className={cn("overflow-hidden border-y border-ink/15 bg-blush/40 py-3", className)}>
      <div
        className="flex w-max animate-marquee gap-8 whitespace-nowrap will-change-transform"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8 text-sm font-semibold uppercase tracking-[0.2em] text-ink/70">
            {item}
            <span aria-hidden className="text-marigold">
              ✺
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
