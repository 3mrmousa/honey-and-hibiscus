import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow text-terracotta">404</p>
      <h1 className="mt-4 text-[clamp(2.4rem,6vw,4rem)]">This table is not set</h1>
      <p className="mt-4 max-w-sm text-sm text-ink-soft">
        The page you were looking for has moved, or never existed. The coffee is still where you left it.
      </p>
      <Link href="/" className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream hover:bg-moss">
        Back to the café
      </Link>
    </Container>
  );
}
