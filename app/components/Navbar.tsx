"use client";

import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--app-border)] bg-transparent backdrop-blur-md pt-2">
      <nav className="relative flex items-stretch justify-between gap-4 border-t border-[color:var(--app-border)] bg-transparent px-1 md:px-6">
        <div className="flex items-center gap-3 ">
          <img
            src="https://ik.imagekit.io/adochaure/1.png"
            alt="PIX"
            className="h-12 w-12 object-contain border border-[color:var(--app-border)]"
          />
          <h4 className="text-2xl font-bold text-black md:text-3xl">PIX.</h4>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-black/70 transition-colors hover:text-black"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex h-12 items-center justify-center border-l border-r border-[color:var(--app-border)] bg-[#333333] px-4 text-md font-bold text-white transition-colors hover:bg-black hover:text-white md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          Menu
        </button>

        <a
          href="/contact"
          className="hidden h-12 items-center justify-center border-l border-r border-[color:var(--app-border)] bg-[#333333] px-4 text-md font-bold text-white transition-colors hover:bg-black hover:text-white md:inline-flex"
        >
          Menu
        </a>

        <div
          id="mobile-menu"
          className={`absolute left-2 right-2 top-full z-50 mt-2 origin-top border border-[color:var(--app-border)] bg-[#fafaf0] shadow-sm transition-all duration-300 ease-out md:hidden ${
            isOpen
              ? "pointer-events-auto translate-y-0 scale-y-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-y-95 opacity-0"
          }`}
        >
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-[color:var(--app-border)] px-4 py-3 text-sm font-medium text-black/80 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
