import { cn } from "@/lib/cn";

/** A small label with a dot, used above section headings. */
export function SectionLabel({
  children,
  className,
  align = "start",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "start" | "center";
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-rust", align === "center" && "justify-center", className)}>
      <span aria-hidden className="size-2 rounded-full bg-rust" />
      {children}
    </p>
  );
}
