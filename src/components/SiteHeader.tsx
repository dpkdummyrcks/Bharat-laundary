"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, WashingMachine, X } from "lucide-react";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/price-list", label: "Price list" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <WashingMachine className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Bharat<span className="text-primary">Laundry</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Admin
          </Link>
          <a
            href="tel:+919990649990"
            className="flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            <Phone className="h-4 w-4 text-primary" /> +91 99906 49990
          </a>
          <a
            href="#book"
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Schedule pickup
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-muted-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+919990649990"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              <Phone className="h-4 w-4 text-primary" /> +91 99906 49990
            </a>
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full border border-primary/30 px-5 py-2.5 text-center text-sm font-semibold text-primary"
            >
              Admin login
            </Link>
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground"
            >
              Schedule pickup
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
