import Link from "next/link";
import { NAV_ITEMS, SITE_INFO } from "@/lib/data";
import { Container } from "@/components/ui/Container";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-parchment/10 bg-void/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="#ust"
          className="group inline-flex items-center gap-2.5 text-parchment transition-colors hover:text-gold"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-apple"
          />
          <span className="font-serif text-lg font-medium tracking-tight">
            {SITE_INFO.brandName}
          </span>
        </Link>

        <nav aria-label="Ana navigasyon">
          <ul className="flex items-center gap-4 text-xs font-medium tracking-wide text-parchment-muted sm:gap-7 sm:text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-parchment focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
