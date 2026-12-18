import { cn } from "@/lib/cn";

/** A printed seal: a ring of small caps around two lines of type. */
export function Stamp({
  top,
  bottom,
  className,
}: {
  top: string;
  bottom: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid size-28 place-items-center rounded-full border border-brick/70 text-center text-brick",
        className,
      )}
      style={{ backgroundColor: "color-mix(in oklab, var(--color-cream) 88%, transparent)" }}
    >
      <div className="grid size-[5.6rem] place-items-center rounded-full border border-brick/40 px-2">
        <span className="smallcaps text-[0.55rem] leading-tight tracking-[0.18em] text-brick/80">{top}</span>
        <span className="font-display text-lg leading-none">{bottom}</span>
      </div>
    </div>
  );
}
