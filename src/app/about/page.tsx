
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Zap,
  Heart,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Privacy First",
    description:
      "Your PDF files are processed directly in your browser. We aim to keep document handling simple and private.",
  },
  {
    icon: Zap,
    title: "Fast and Simple",
    description:
      "Use practical PDF tools with a clean interface and straightforward workflows.",
  },
  {
    icon: Heart,
    title: "Built for Everyone",
    description:
      "Our tools are designed for students, professionals, businesses, and everyday users.",
  },
];

const features = [
  "Merge multiple PDF documents",
  "Split PDF pages",
  "Compress PDF files",
  "Rotate PDF pages",
  "Convert PDF pages to JPG",
  "Convert JPG images to PDF",
  "Delete selected PDF pages",
  "Protect PDFs with a password",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-cyan-50 via-white to-blue-50">
        <div className="container-main py-20 text-center sm:py-28">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
            <FileText size={32} />
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
            About Nexaimer
          </p>

          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            Making PDF tasks
            <span className="gradient-text"> simple for everyone.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Nexaimer PDF Tools brings essential document utilities together
            in one easy-to-use platform. Work with your PDF files without
            complicated software or unnecessary steps.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="gradient-bg inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-200 transition hover:-translate-y-1"
            >
              Explore PDF Tools <ArrowRight size={18} />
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

      <section className="container-main py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-700">
              Who We Are
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Technology that makes everyday work easier.
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              Nexaimer is focused on creating useful digital products and
              technology solutions. We believe everyday tasks should be
              accessible, efficient, and easy to complete.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Nexaimer PDF Tools is one of our products, built to help people
              manage common PDF tasks through a simple web experience.
            </p>
          </div>

          <div className="rounded-3xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-blue-50 p-8 sm:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-cyan-700 shadow-sm">
              <FileText size={28} />
            </div>
            <h3 className="text-2xl font-bold">One platform. Essential tools.</h3>
            <p className="mt-3 leading-7 text-slate-600">
              From organizing documents to converting images and protecting
              files, access useful PDF features in one place.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white p-4">
                <p className="text-2xl font-extrabold text-cyan-700">8</p>
                <p className="mt-1 text-sm text-slate-500">PDF tools</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <p className="text-2xl font-extrabold text-cyan-700">Easy</p>
                <p className="mt-1 text-sm text-slate-500">Workflows</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-main">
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

          <div className="grid gap-6 md:grid-cols-3">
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
                  <h3 className="text-xl font-bold">{value.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-main py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-700">
              Our Tools
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              What you can do with Nexaimer
            </h2>
            <p className="mt-4 text-slate-600">
              Essential PDF utilities for your everyday document needs.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4"
              >
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-emerald-600"
                />
                <span className="font-medium text-slate-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-main pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-700 to-blue-700 px-7 py-14 text-center text-white sm:px-14">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Have a question or suggestion?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-cyan-50">
            We would love to hear your feedback and learn how we can improve
            Nexaimer PDF Tools.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-cyan-800 transition hover:-translate-y-1"
          >
            Get in Touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
