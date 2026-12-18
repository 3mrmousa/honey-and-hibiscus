import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BeanField, Dots } from "@/components/art/Photos";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <Dots className="absolute left-1/4 top-10 size-32 text-brown/20" />
      <BeanField className="inset-0" />
      <Container className="relative text-center">
        <p className="eyebrow text-rust">404</p>
        <h1 className="display-tight mx-auto mt-4 max-w-2xl text-[clamp(2.4rem,6vw,4.4rem)] text-brown">
          This table does not exist
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[1rem] leading-relaxed text-brown-soft">
          The page you were after has been cleared away. The menu, however, is still where you left it.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn">
            Back to the café
          </Link>
          <Link href="/menu" className="btn btn-outline">
            See the menu
          </Link>
        </div>
      </Container>
    </section>
  );
}
