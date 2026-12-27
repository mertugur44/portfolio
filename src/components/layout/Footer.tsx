import Link from "next/link";
import { NAV_ITEMS, SITE_INFO } from "@/lib/data";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-parchment/10 bg-void py-10">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-serif text-base text-parchment">
            © {SITE_INFO.year} {SITE_INFO.copyrightHolder}
          </p>
          <p className="text-xs tracking-wide text-parchment-subtle">
            {SITE_INFO.footerNote}
          </p>
        </div>

        <nav aria-label="Alt bilgi bağlantıları">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-parchment-muted">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
