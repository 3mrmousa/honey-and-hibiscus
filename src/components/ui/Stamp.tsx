import { cn } from "@/lib/cn";

/** The round badge that sits on top of the illustration. */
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
        "flex size-28 flex-col items-center justify-center rounded-full border-[3px] border-ink bg-marigold text-center shadow-[4px_4px_0_0_var(--color-ink)]",
        className,
      )}
    >
      <span className="font-display text-[0.62rem] font-bold uppercase tracking-[0.18em]">{top}</span>
      <span className="font-display text-2xl font-bold leading-none">{year}</span>
      <span className="font-display text-[0.62rem] font-bold uppercase tracking-[0.18em]">{bottom}</span>
    </div>
  );
}
