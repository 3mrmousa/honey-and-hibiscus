import { cn } from "@/lib/cn";

/** A small-caps label with a rule running out to each side, like a printed heading. */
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
    <p
      className={cn(
        "flex items-center gap-3 text-brick",
        align === "center" && "justify-center",
        className,
      )}
    >
      <span aria-hidden className="h-px w-8 bg-brick/45" />
      <span className="smallcaps">{children}</span>
      {align === "center" && <span aria-hidden className="h-px w-8 bg-brick/45" />}
    </p>
  );
}
