
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "All Tools", href: "/#tools" },
  { label: "Guides", href: "/guides" },
  { label: "Features", href: "/#features" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function MobileMenu() {
  const [mobileOpen, setMobileOpen] = useState(false);

  function closeMenu() {
    setMobileOpen(false);
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation"
        className="rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
      >
        {mobileOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-0 right-0 border-t border-slate-100 bg-white px-5 py-5 shadow-lg"
        >
          <nav className="container-main flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-blue-600"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/#tools"
              onClick={closeMenu}
              className="gradient-bg mt-3 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
            >
              Explore Tools <ArrowRight size={16} />
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
