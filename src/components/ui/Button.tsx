import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "quiet";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-cream hover:bg-moss",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream",
  quiet: "px-0 py-0 text-ink underline decoration-marigold decoration-2 underline-offset-4 hover:decoration-terracotta",
};

/** A link that looks like a button. Used for every call to action. */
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
