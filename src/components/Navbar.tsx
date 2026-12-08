
import Link from "next/link";
import { FilePlus2, ArrowRight } from "lucide-react";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "All Tools", href: "/#tools" },
  { label: "Guides", href: "/guides" },
  { label: "Features", href: "/#features" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="container-main flex h-[76px] items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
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
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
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

        <MobileMenu />
      </div>
    </header>
  );
}
