import { cn } from "@/lib/cn";

/** The little round stamp that sits on top of photos. */
export function Stamp({
  top,
  year,
  bottom,
  className,
}: {
  top: string;
  year: string;
  bottom: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex size-28 flex-col items-center justify-center rounded-full border border-ink/20 bg-marigold text-ink shadow-[0_10px_30px_-12px_rgba(36,27,18,0.5)]",
        className,
      )}
    >
      <span className="text-[0.6rem] font-semibold uppercase tracking-[0.25em]">{top}</span>
      <span className="font-display text-2xl leading-none">{year}</span>
      <span className="text-[0.6rem] font-semibold uppercase tracking-[0.25em]">{bottom}</span>
    </div>
  );
}
