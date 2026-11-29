
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "PDF Guides and Tutorials | Nexaimer",
  description:
    "Learn how to merge, split, compress, rotate, protect and convert PDF files with practical Nexaimer PDF tutorials.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides",
  },
};

const guides = [
  {
    title: "How to Merge PDF Files Online",
    description:
      "Learn how to combine multiple PDF documents into one file.",
    href: "/guides/merge-pdf",
    category: "PDF ORGANIZATION",
  },
  {
    title: "How to Compress PDF Files",
    description:
      "Understand PDF optimization and how to reduce document size.",
    href: "/guides/compress-pdf",
    category: "PDF OPTIMIZATION",
  },
  {
    title: "How to Split PDF Files",
    description:
      "Extract selected pages from a PDF document.",
    href: "/guides/split-pdf",
    category: "PDF ORGANIZATION",
  },
  {
    title: "How to Rotate PDF Pages",
    description:
      "Correct sideways or incorrectly oriented PDF pages.",
    href: "/guides/rotate-pdf",
    category: "PDF EDITING",
  },
  {
    title: "How to Protect PDF Files With a Password",
    description:
      "Learn about PDF password protection and permissions.",
    href: "/guides/protect-pdf",
    category: "PDF SECURITY",
  },
  {
    title: "How to Convert PDF to JPG",
    description:
      "Convert PDF pages into JPG images.",
    href: "/guides/pdf-to-jpg",
    category: "PDF CONVERSION",
  },
  {
    title: "How to Convert JPG to PDF",
    description:
      "Combine JPG images into a PDF document.",
    href: "/guides/jpg-to-pdf",
    category: "PDF CONVERSION",
  },
  {
    title: "How to Delete Pages From a PDF",
    description:
      "Remove unwanted pages from a PDF document.",
    href: "/guides/delete-pdf-pages",
    category: "PDF EDITING",
  },
];

export default function GuidesPage() {
  return (
    <main className="container-main py-14">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold tracking-widest text-cyan-600">
            NEXAIMER LEARNING CENTER
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-5xl">
            PDF Guides & Tutorials
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-8 text-gray-600">
            Explore practical tutorials to help you manage,
            edit, organize and convert PDF documents.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <article
              key={guide.href}
              className="tool-card rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="mb-3 text-xs font-bold tracking-wider text-cyan-600">
                {guide.category}
              </p>

              <h2 className="mb-3 text-xl font-bold">
                {guide.title}
              </h2>

              <p className="mb-6 leading-7 text-gray-600">
                {guide.description}
              </p>

              <Link
                href={guide.href}
                className="font-semibold text-cyan-700 hover:underline"
              >
                Read guide →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-cyan-50 p-8 text-center">
          <h2 className="mb-3 text-2xl font-bold">
            Need a PDF tool?
          </h2>

          <p className="mb-5 text-gray-700">
            Try our collection of free online PDF tools.
          </p>

          <Link
            href="/"
            className="inline-block rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white hover:bg-cyan-700"
          >
            Explore PDF Tools →
          </Link>
        </div>
      </div>
    </main>
  );
}
