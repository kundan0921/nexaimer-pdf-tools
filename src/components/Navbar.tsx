
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FilePlus2,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "All Tools", href: "/#tools" },
  { label: "Guides", href: "/guides" },
  { label: "Features", href: "/#features" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function closeMenu() {
    setMobileOpen(false);
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="container-main flex h-[76px] items-center justify-between">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5"
        >
          <div className="gradient-bg flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md shadow-blue-200">
            <FilePlus2 size={23} />
          </div>

          <div>
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
              Nexaimer <span className="gradient-text">PDF</span>
            </span>
            <span className="block text-[10px] font-semibold tracking-[2px] text-slate-400">
              TOOLS
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition ${
                isActive(link.href)
                  ? "font-semibold text-blue-600"
                  : "font-medium text-slate-600 hover:text-blue-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#tools"
          className="gradient-bg hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:-translate-y-0.5 sm:flex"
        >
          Explore Tools <ArrowRight size={16} />
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:border-blue-300 hover:text-blue-600 md:hidden"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-lg md:hidden">
          <nav className="container-main flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`rounded-xl px-4 py-3 text-sm transition ${
                  isActive(link.href)
                    ? "bg-blue-50 font-semibold text-blue-700"
                    : "font-medium text-slate-700 hover:bg-slate-50"
                }`}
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
    </header>
  );
}
