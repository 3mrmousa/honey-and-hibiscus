import { cn } from "@/lib/cn";

/** A soft curve that cuts one colour block into the next. */
export function Curve({
  className,
  flip = false,
  variant = "a",
}: {
  className?: string;
  flip?: boolean;
  variant?: "a" | "b";
}) {
  const d =
    variant === "a"
      ? "M0 120 C 220 10 470 10 720 55 C 980 102 1230 96 1440 20 L1440 120 Z"
      : "M0 120 C 260 96 420 4 720 30 C 1010 55 1180 110 1440 60 L1440 120 Z";
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden
      className={cn("block h-[70px] w-full sm:h-[110px]", flip && "rotate-180", className)}
    >
      <path d={d} fill="currentColor" />
    </svg>
  );
}
