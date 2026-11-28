
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileImage,
  FilePlus2,
  Files,
  FileText,
  Globe2,
  LockKeyhole,
  RotateCw,
  Scissors,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const tools = [
  {
    title: "Merge PDF",
    description: "Combine multiple PDF files into one document.",
    icon: Files,
    color: "bg-blue-50 text-blue-600",
    href: "/merge-pdf",
    label: "Popular",
    available: true,
  },
  {
    title: "Split PDF",
    description: "Extract selected pages from a PDF document.",
    icon: Scissors,
    color: "bg-purple-50 text-purple-600",
    href: "/split-pdf",
    available: true,
  },
  {
    title: "Compress PDF",
    description: "Reduce PDF file size for easier sharing.",
    icon: Zap,
    color: "bg-amber-50 text-amber-600",
    href: "/compress-pdf",
    available: true,
  },
  {
    title: "Rotate PDF",
    description: "Rotate PDF pages to the correct orientation.",
    icon: RotateCw,
    color: "bg-emerald-50 text-emerald-600",
    href: "/rotate-pdf",
    available: true,
  },
  {
    title: "PDF to JPG",
    description: "Convert PDF pages into JPG image files.",
    icon: FileImage,
    color: "bg-pink-50 text-pink-600",
    href: "/pdf-to-jpg",
    available: true,
  },
  {
    title: "JPG to PDF",
    description: "Convert multiple JPG images into a single PDF.",
    icon: FilePlus2,
    color: "bg-indigo-50 text-indigo-600",
    href: "/jpg-to-pdf",
    available: true,
  },
  {
    title: "Delete PDF Pages",
    description: "Remove unwanted pages from your PDF document.",
    icon: FileText,
    color: "bg-orange-50 text-orange-600",
    href: "/delete-pdf-pages",
    available: true,
  },
  {
    title: "Protect PDF",
    description: "Secure your PDF with a password and permissions.",
    icon: LockKeyhole,
    color: "bg-rose-50 text-rose-600",
    href: "/protect-pdf",
    available: true,
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Privacy focused",
    description:
      "Supported PDF operations are processed directly in your browser.",
  },
  {
    icon: Zap,
    title: "Simple and fast",
    description:
      "An easy-to-use experience without complicated steps.",
  },
  {
    icon: Globe2,
    title: "Works online",
    description:
      "Use your PDF tools from a modern desktop or mobile browser.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-purple-100/60 blur-3xl" />

        <div className="container-main relative grid items-center gap-12 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
              <Sparkles size={14} />
              SIMPLE PDF TOOLS BY NEXAIMER
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.13] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Your PDFs.
              <br />
              <span className="gradient-text">Made simple.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Everything you need to manage your PDF files in one place.
              Merge, split, rotate and organize documents with a simple
              online experience.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#tools"
                className="gradient-bg inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5"
              >
                Explore PDF Tools <ArrowRight size={17} />
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
              >
                Why Nexaimer?
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-500" />
                Easy to use
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-500" />
                No installation
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-500" />
                Online access
              </span>
            </div>
          </div>

          {/* PDF Workspace */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-br from-blue-100 to-purple-100 blur-xl" />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-100/70 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold text-slate-900">
                    PDF Workspace
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Choose a tool to get started
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <FileText size={25} />
                </div>
              </div>

              <div className="rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/60 px-5 py-9 text-center">
                <div className="gradient-bg mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg shadow-blue-200">
                  <FilePlus2 size={30} />
                </div>

                <h3 className="mt-5 text-base font-bold text-slate-900">
                  Your PDF journey starts here
                </h3>

                <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">
                  Select one of the tools below to work with your PDF files.
                </p>

                <a
                  href="#tools"
                  className="gradient-bg mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
                >
                  Choose a PDF Tool <ArrowRight size={16} />
                </a>
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
                <LockKeyhole size={14} />
                Privacy-conscious PDF experience
              </div>
            </div>

            <div className="absolute -right-5 -top-5 hidden items-center gap-2 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-lg sm:flex">
              <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                <ShieldCheck size={19} />
              </div>
              <span className="text-xs font-bold text-slate-700">
                Privacy focused
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Tools */}
      <section id="tools" className="bg-slate-50 py-20">
        <div className="container-main">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              Our PDF tools
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Everything you need,
              <br className="hidden sm:block" /> all in one place.
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Choose a tool and make managing your PDF documents easier.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => {
              const Icon = tool.icon;

              const cardContent = (
                <>
                  {tool.label && (
                    <span className="absolute right-5 top-5 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-blue-600">
                      {tool.label}
                    </span>
                  )}

                  {!tool.available && (
                    <span className="absolute right-5 top-5 rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                      Coming Soon
                    </span>
                  )}

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${tool.color}`}
                  >
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {tool.title}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                    {tool.description}
                  </p>

                  <div
                    className={`mt-5 flex items-center gap-2 text-sm font-bold ${
                      tool.available ? "text-blue-600" : "text-slate-400"
                    }`}
                  >
                    {tool.available ? "Open tool" : "Coming soon"}

                    {tool.available && (
                      <ArrowUpRight
                        size={17}
                        className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    )}
                  </div>
                </>
              );

              return tool.available ? (
                <Link
                  href={tool.href}
                  key={tool.title}
                  className="tool-card group relative rounded-2xl p-6"
                >
                  {cardContent}
                </Link>
              ) : (
                <div
                  key={tool.title}
                  className="tool-card relative cursor-not-allowed rounded-2xl p-6 opacity-75"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            More useful PDF tools are coming soon.
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="container-main">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-purple-600">
              Why Nexaimer PDF?
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              A simpler way to work with PDFs.
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Useful tools and a straightforward experience, designed around
              your everyday document tasks.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div key={benefit.title} className="text-center">
                  <div className="gradient-bg mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg shadow-blue-100">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {benefit.title}
                  </h3>

                  <p className="mx-auto mt-2 max-w-xs text-sm leading-7 text-slate-500">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container-main">
          <div className="gradient-bg relative overflow-hidden rounded-3xl px-7 py-12 text-center text-white sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />
            <div className="pointer-events-none absolute -bottom-32 -right-16 h-72 w-72 rounded-full border-[45px] border-white/10" />

            <div className="relative">
              <h2 className="text-3xl font-extrabold sm:text-4xl">
                Ready to simplify your PDFs?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                Explore our PDF tools and find a simpler way to manage your
                documents.
              </p>

              <a
                href="#tools"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
              >
                Explore All Tools <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
