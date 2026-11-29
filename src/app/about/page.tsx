
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Zap,
  Heart,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Users,
  Wrench,
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Privacy Awareness",
    description:
      "We aim to make document handling straightforward and explain important considerations about file processing, security, and user responsibility.",
  },
  {
    icon: Zap,
    title: "Simple Workflows",
    description:
      "Our tools focus on common PDF tasks with clear interfaces and practical steps, helping users complete document operations without unnecessary complexity.",
  },
  {
    icon: Heart,
    title: "Accessible to Everyone",
    description:
      "We build practical utilities for students, professionals, businesses, and anyone who regularly works with digital documents.",
  },
];

const tools = [
  {
    title: "Merge PDF",
    description: "Combine multiple PDF documents into one file.",
    href: "/merge-pdf",
  },
  {
    title: "Split PDF",
    description: "Separate PDF pages into individual documents.",
    href: "/split-pdf",
  },
  {
    title: "Compress PDF",
    description: "Reduce PDF file size for easier storage and sharing.",
    href: "/compress-pdf",
  },
  {
    title: "Rotate PDF",
    description: "Correct the orientation of PDF pages.",
    href: "/rotate-pdf",
  },
  {
    title: "PDF to JPG",
    description: "Convert PDF pages into JPG images.",
    href: "/pdf-to-jpg",
  },
  {
    title: "JPG to PDF",
    description: "Turn JPG images into a PDF document.",
    href: "/jpg-to-pdf",
  },
  {
    title: "Delete PDF Pages",
    description: "Remove selected pages from a PDF document.",
    href: "/delete-pdf-pages",
  },
  {
    title: "Protect PDF",
    description: "Add password protection to supported PDF files.",
    href: "/protect-pdf",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="border-b border-slate-100 bg-gradient-to-br from-cyan-50 via-white to-blue-50">
        <div className="container-main py-20 text-center sm:py-28">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
            <FileText size={32} />
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
            About Nexaimer PDF Tools
          </p>

          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            Practical PDF tools,
            <span className="gradient-text">
              {" "}designed for everyday work.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Nexaimer PDF Tools is an online platform for common PDF
            operations. It brings document organization, conversion,
            compression, and protection utilities together in one place.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="gradient-bg inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-200 transition hover:-translate-y-1"
            >
              Explore PDF Tools
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-700"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* About the platform */}
      <section className="container-main py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-700">
              Who We Are
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Making document tasks easier to manage.
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Nexaimer focuses on creating useful digital products
              and technology solutions. Nexaimer PDF Tools is one of
              these products, built to help people complete common
              document operations through a web-based interface.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Instead of requiring users to learn complicated
              software for everyday PDF tasks, the platform brings
              frequently used utilities into a single destination.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              We aim to keep improving the experience through
              practical features, clear instructions, and useful
              information for visitors.
            </p>
          </div>

          <div className="rounded-3xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-blue-50 p-8 sm:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-cyan-700 shadow-sm">
              <Wrench size={28} />
            </div>

            <h3 className="text-2xl font-bold">
              Essential PDF utilities in one place.
            </h3>

            <p className="mt-3 leading-7 text-slate-600">
              Work with documents using dedicated tools for
              organization, conversion, compression, and protection.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white p-4">
                <p className="text-2xl font-extrabold text-cyan-700">
                  8
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Available PDF tools
                </p>
              </div>

              <div className="rounded-xl bg-white p-4">
                <p className="text-2xl font-extrabold text-cyan-700">
                  Free
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  To access the tools
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How the platform works */}
      <section className="bg-slate-50 py-20">
        <div className="container-main">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-700">
              How It Works
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              A straightforward document workflow
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Each tool is designed around a specific document task.
              The general workflow is simple:
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Choose a tool",
                description:
                  "Select the PDF operation you want to perform.",
              },
              {
                number: "02",
                title: "Upload your file",
                description:
                  "Select a supported document or image from your device.",
              },
              {
                number: "03",
                title: "Process and review",
                description:
                  "Run the operation, download the result, and check the output file.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-7"
              >
                <p className="text-sm font-extrabold tracking-widest text-cyan-700">
                  STEP {step.number}
                </p>

                <h3 className="mt-4 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy and responsibility */}
      <section className="container-main py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-100 bg-white p-7 sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Understanding file privacy and security
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                File handling and processing can depend on the
                specific tool and its implementation. Where a tool
                processes documents directly in your browser, the
                processing takes place on your device. Please review
                the instructions and Privacy Policy before using the
                website with sensitive documents.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Always keep a backup of important original documents
                and verify processed files before sharing or
                submitting them. Password protection should not be
                treated as a guarantee of absolute security.
              </p>

              <Link
                href="/privacy-policy"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-cyan-700 hover:underline"
              >
                Read our Privacy Policy
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="container-main py-10 pb-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-700">
              Explore Our Tools
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              What you can do with Nexaimer
            </h2>

            <p className="mt-4 text-slate-600">
              Choose a utility based on the document task you need to complete.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-bold text-slate-900">
                    {tool.title}
                  </h3>

                  <ArrowRight
                    size={18}
                    className="shrink-0 text-cyan-700 transition group-hover:translate-x-1"
                  />
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="bg-slate-50 py-16">
        <div className="container-main">
          <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
              <BookOpen size={28} />
            </div>

            <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
              Need help using a PDF tool?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
              Explore our PDF guides for step-by-step instructions,
              practical explanations, and tips for common document tasks.
            </p>

            <Link
              href="/guides"
              className="gradient-bg mt-7 inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white transition hover:-translate-y-1"
            >
              Explore PDF Guides
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="container-main py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-700">
            What We Believe
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Our guiding principles
          </h2>

          <p className="mt-4 text-slate-600">
            The principles behind the experience we want to build.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-bold">
                  {value.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact */}
      <section className="container-main pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-700 to-blue-700 px-7 py-14 text-center text-white sm:px-14">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Users size={28} />
          </div>

          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            Have a question or suggestion?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-cyan-50">
            Your feedback helps us understand what visitors need
            and where our tools can improve.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-cyan-800 transition hover:-translate-y-1"
          >
            Contact Nexaimer
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
