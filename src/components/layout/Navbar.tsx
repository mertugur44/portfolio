"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SITE_INFO, type NavItem } from "@/lib/data";

const MENU_LINKS: NavItem[] = [
  { label: "Deneyimler", href: "#deneyimler" },
  { label: "Projeler", href: "#projeler" },
  { label: "Sertifikalar", href: "#sertifikalar" },
  { label: "Yarışmalar", href: "#yarismalar" },
  { label: "İletişim", href: "#iletisim" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuRef.current &&
        event.target instanceof Node &&
        !menuRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="flex h-20 w-full items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Sol: Yüksek kontrastlı marka etiketi */}
        <Link
          href="#ust"
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-neutral-950/60 px-4 py-2 text-parchment shadow-lg backdrop-blur-md transition-colors hover:border-gold/50 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-apple"
          />
          <span className="font-serif text-base font-medium tracking-tight sm:text-lg">
            {SITE_INFO.brandName}
          </span>
        </Link>

        {/* Sağ: Tekil açılır menü butonu */}
        <div ref={menuRef} className="pointer-events-auto relative">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="navbar-dropdown-menu"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-neutral-950/60 px-4 py-2 text-sm font-medium tracking-wide text-parchment shadow-lg backdrop-blur-md transition-colors hover:border-gold/50 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="h-4 w-4"
              fill="none"
            >
              {isOpen ? (
                <path
                  d="M5 5l10 10M15 5 5 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
            <span>Menü</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
              fill="none"
            >
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {isOpen ? (
            <nav
              id="navbar-dropdown-menu"
              aria-label="Ana navigasyon"
              className="absolute right-0 mt-2.5 w-52 overflow-hidden rounded-2xl border border-white/15 bg-neutral-950/85 p-2 shadow-2xl backdrop-blur-xl"
            >
              <ul className="space-y-0.5">
                {MENU_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-parchment/90 transition-colors hover:bg-white/10 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  );
}
