"use client";

import { useState } from "react";
import { PROFILE, SOCIALS } from "@/lib/content";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#languages", label: "Languages" },
  { href: "#social", label: "Social" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-serif text-lg tracking-tight text-ink">
          {PROFILE.name}
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink/70 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </a>
          ))}
          {SOCIALS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-3 py-1.5 text-ink hover:border-teal hover:text-teal"
            >
              {link.name}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1.5 text-sm font-medium md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav className="space-y-3 border-t border-line px-5 py-4 md:hidden">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="block text-sm font-medium" onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          {SOCIALS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm font-medium text-teal"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
