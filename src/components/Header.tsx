"use client";

import Link from "next/link";
import { useState } from "react";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/quote", label: "Instant Quote" },
  { href: "/guides/managed-it-pricing-australia", label: "Pricing Guide" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Sharp Horizons Technology home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-horizon-700 font-bold text-white">
            SH
          </span>
          <span className="hidden text-lg font-bold tracking-tight text-ink-950 sm:block">
            Sharp Horizons
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-600 transition hover:text-ink-950"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/pricing"
            className="rounded-lg bg-horizon-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-horizon-800"
          >
            See Pricing
          </Link>
        </nav>

        <button
          className="rounded-lg border border-ink-200 p-2 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink-100 bg-white px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/pricing"
              className="mt-2 rounded-lg bg-horizon-700 px-4 py-2 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              See Pricing
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
