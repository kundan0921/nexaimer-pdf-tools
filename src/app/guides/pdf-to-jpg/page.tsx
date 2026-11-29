
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Convert PDF to JPG Online – Free PDF Converter | Nexaimer",
  description:
    "Learn how to convert PDF pages into JPG images online, preview pages, download individual images, or download them together as a ZIP file.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/pdf-to-jpg",
  },
  openGraph: {
    title: "How to Convert PDF to JPG Online",
    description:
      "A simple guide to converting PDF pages into JPG images using Nexaimer PDF Tools.",
    url: "https://tools.nexaimer.com/guides/pdf-to-jpg",
    type: "article",
  },
};

export default function PdfToJpgGuidePage() {
  return (
    <main className="min-h-screen bg-white px-5 py-16 text-gray-800">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/guides"
          className="text-sm font-semibold text-cyan-700 hover:text-cyan-900"
        >
          ← Back to PDF Guides
        </Link>

        <header className="mt-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-700">
            PDF Tutorial
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            How to Convert PDF to JPG Online
          </h1>
          <p className="mt-5 text-lg leading-8 text-gray-600">
            Convert PDF pages into JPG images, preview the results, and
            download individual images or all converted pages together.
          </p>
        </header>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Why convert PDF to JPG?
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            Converting a PDF into JPG images can make individual pages easier
            to share, upload to image-based platforms, include in presentations,
            or use in other documents. Each PDF page becomes a separate image.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">
            How to convert PDF to JPG
          </h2>

          <ol className="mt-5 space-y-5">
            {[
              [
                "Open the PDF to JPG tool",
                "Visit Nexaimer's PDF to JPG converter.",
              ],
              [
                "Upload your PDF",
                "Select the PDF file you want to convert. The tool supports files up to 30 MB and 50 pages.",
              ],
              [
                "Preview converted pages",
                "Wait for conversion and review the JPG image previews.",
              ],
              [
                "Download individual images",
                "Download any converted page separately if you only need specific images.",
              ],
              [
                "Download all images",
                "Use the ZIP download option to get all converted JPG images together.",
              ],
            ].map(([title, description], index) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-100 font-bold text-cyan-800">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900">{title}</h3>
                  <p className="mt-1 leading-7 text-gray-600">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <Link
            href="/pdf-to-jpg"
            className="mt-8 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Convert PDF to JPG →
          </Link>
        </section>

        <section className="mt-12 rounded-2xl bg-gray-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900">
                1. Does every PDF page become a separate JPG?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. The converter creates a separate JPG image for each page
                of the uploaded PDF.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                2. Can I download only one converted page?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. You can download individual JPG images instead of
                downloading every page together.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                3. Can I download all converted images at once?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. You can download all converted JPG images together in a
                ZIP archive.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                4. What are the file limits?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                The current tool supports PDF files up to 30 MB and 50 pages.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore More PDF Tools
          </h2>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/pdf-to-jpg" className="text-cyan-700 hover:underline">
              PDF to JPG
            </Link>
            <Link href="/jpg-to-pdf" className="text-cyan-700 hover:underline">
              JPG to PDF
            </Link>
            <Link href="/merge-pdf" className="text-cyan-700 hover:underline">
              Merge PDF
            </Link>
            <Link href="/compress-pdf" className="text-cyan-700 hover:underline">
              Compress PDF
            </Link>
            <Link href="/guides" className="text-cyan-700 hover:underline">
              All PDF Guides
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
