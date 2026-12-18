import { cn } from "@/lib/cn";

/** The small caps line that opens a section, with a short rule before it. */
export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-terracotta", className)}>
      <span aria-hidden className="h-px w-8 bg-terracotta/60" />
      {children}
    </p>
  );
}
