import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "quiet";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display text-base font-semibold transition-transform duration-150 active:translate-x-[2px] active:translate-y-[2px]";

const variants: Record<Variant, string> = {
  solid:
    "border-[3px] border-ink bg-terracotta text-cream shadow-[4px_4px_0_0_var(--color-ink)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-ink)]",
  outline:
    "border-[3px] border-ink bg-cream text-ink shadow-[4px_4px_0_0_var(--color-ink)] hover:-translate-y-0.5 hover:bg-butter hover:shadow-[6px_6px_0_0_var(--color-ink)]",
  quiet: "px-0 py-0 text-ink underline decoration-terracotta decoration-[3px] underline-offset-4 hover:decoration-marigold",
};

/** A link that looks like a chunky cartoon button. */
export function Button({
  href,
  children,
  variant = "solid",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}
