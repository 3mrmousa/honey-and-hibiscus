import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline";

export function Button({
  href,
  children,
  variant = "solid",
  className,
  type,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
}) {
  const classes = cn("btn", variant === "outline" && "btn-outline", className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} className={classes}>
      {children}
    </button>
  );
}
