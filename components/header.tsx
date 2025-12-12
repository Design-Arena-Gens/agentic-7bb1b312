"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { href: "#academics", label: "Academics" },
  { href: "#campus-life", label: "Campus Life" },
  { href: "#admissions", label: "Admissions" },
  { href: "#stories", label: "Stories" },
  { href: "#contact", label: "Contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("scroll", close);
    return () => window.removeEventListener("scroll", close);
  }, []);

  return (
    <header className="fixed inset-x-0 top-6 z-50 mx-auto w-[92%] max-w-6xl rounded-full border border-white/10 bg-slate-950/70 px-6 py-3 backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 font-display text-lg font-semibold text-white shadow-glow">
            NA
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Northbridge Academy
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-white/80 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#visit"
            className="rounded-full bg-white px-5 py-2 text-slate-950 transition hover:-translate-y-0.5 hover:shadow-glow"
          >
            Book a Visit
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="mt-4 space-y-2 rounded-3xl border border-white/10 bg-slate-900/70 p-4 text-sm text-white/80 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-2xl px-4 py-2 transition hover:bg-white/10 hover:text-white"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#visit"
            className="mt-3 block rounded-2xl bg-white px-4 py-2 text-center text-slate-950 font-semibold"
            onClick={() => setOpen(false)}
          >
            Book a Visit
          </Link>
        </nav>
      )}
    </header>
  );
}
