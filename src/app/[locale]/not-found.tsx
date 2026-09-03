import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-28 sm:py-40">
      <Container>
        <p className="label">404</p>
        <h1 className="display mt-6 max-w-[16ch] text-[40px] leading-[1.0] sm:text-[64px]">
          This page does not exist
        </h1>
        <p className="mt-6 max-w-[48ch] text-[16px] leading-[1.7] text-muted">
          The link is broken or the page has moved. The work is all still here.
        </p>
        <Link
          href="/en/work"
          className="ulink mt-8 inline-block text-[15px] text-ink"
        >
          Go to the work →
        </Link>
      </Container>
    </section>
  );
}
