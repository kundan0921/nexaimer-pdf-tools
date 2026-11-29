
import Link from "next/link";
import {
  FilePlus2,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-950 py-12 text-white">
      <div className="container-main">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="gradient-bg flex h-10 w-10 items-center justify-center rounded-xl">
                <FilePlus2 size={22} />
              </div>

              <span className="text-xl font-extrabold">
                Nexaimer <span className="text-blue-400">PDF</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Simple online PDF tools, developed as part of the Nexaimer
              technology platform.
            </p>

            <a
              href="https://www.nexaimer.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-400 hover:text-blue-300"
            >
              Visit Nexaimer <ArrowUpRight size={15} />
            </a>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <Link href="/#tools" className="hover:text-white">
                PDF Tools
              </Link>
              <Link href="/guides" className="hover:text-white">
                PDF Guides
              </Link>
              <Link href="/#features" className="hover:text-white">
                Features
              </Link>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Legal</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
              <Link href="/disclaimer" className="hover:text-white">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-slate-800 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Nexaimer PDF Tools. All rights
            reserved.
          </p>
          <p>Made with care by Nexaimer.</p>
        </div>
      </div>
    </footer>
  );
}
