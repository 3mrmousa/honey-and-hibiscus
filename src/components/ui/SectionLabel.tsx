import { cn } from "@/lib/cn";

/** The small label that opens a section: a sticker with a dashed edge. */
export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "eyebrow inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-butter px-4 py-1.5 text-ink",
        className,
      )}
    >
      <span aria-hidden className="text-terracotta">
        ✺
      </span>
      {children}
    </p>
  );
}
