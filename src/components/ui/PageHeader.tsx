import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

export function PageHeader({
  eyebrow,
  title,
  intro,
  className,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Container as="header" className={cn("pb-10 pt-12 sm:pb-12 sm:pt-16", className)}>
      <div className="mx-auto max-w-3xl text-center">
        <p className="script text-3xl text-brick">{eyebrow}</p>
        <h1 className="mt-3 text-[clamp(2.2rem,4.6vw,3.6rem)]">{title}</h1>
        <div aria-hidden className="mx-auto mt-6 flex w-40 items-center gap-2">
          <span className="h-px flex-1 bg-ink/35" />
          <span className="text-brick">✦</span>
          <span className="h-px flex-1 bg-ink/35" />
        </div>
        {intro && <p className="lede mx-auto mt-6 max-w-xl">{intro}</p>}
        {children}
      </div>
    </Container>
  );
}
