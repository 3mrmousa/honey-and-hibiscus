import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="script text-4xl text-brick">404</p>
      <h1 className="mt-4 text-[clamp(2rem,5vw,3.2rem)]">This table is not set</h1>
      <p className="mt-4 max-w-sm font-display text-[1rem] italic text-ink-soft">
        The page you were looking for has moved, or never existed. The coffee is still where you left it.
      </p>
      <Link href="/" className="btn mt-8">
        Back to the café
      </Link>
    </Container>
  );
}
