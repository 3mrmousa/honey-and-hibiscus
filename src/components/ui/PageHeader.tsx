import { Container } from "@/components/ui/Container";
import { BeanField, Dots } from "@/components/art/Photos";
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
    <header className={cn("relative overflow-hidden pb-12 pt-10 sm:pb-16 sm:pt-14", className)}>
      <Dots className="absolute -right-6 top-6 hidden size-28 text-brown/25 lg:block" />
      <BeanField className="inset-0 hidden lg:block" />
      <Container className="relative">
        <p className="eyebrow flex items-center gap-3 text-rust">
          <span aria-hidden className="size-2 rounded-full bg-rust" />
          {eyebrow}
        </p>
        <h1 className="display-tight mt-4 max-w-4xl text-[clamp(2.6rem,6.2vw,4.8rem)] text-brown">{title}</h1>
        {intro && <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-brown-soft">{intro}</p>}
        {children}
      </Container>
    </header>
  );
}
