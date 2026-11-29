
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Convert JPG to PDF Online – Free Image to PDF Tool | Nexaimer",
  description:
    "Learn how to convert JPG and JPEG images into a PDF online. Arrange images, choose page size and orientation, and download your PDF.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/jpg-to-pdf",
  },
  openGraph: {
    title: "How to Convert JPG to PDF Online",
    description:
      "A simple guide to converting JPG images into a PDF using Nexaimer PDF Tools.",
    url: "https://tools.nexaimer.com/guides/jpg-to-pdf",
    type: "article",
  },
};

export default function JpgToPdfGuidePage() {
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
            How to Convert JPG to PDF Online
          </h1>
          <p className="mt-5 text-lg leading-8 text-gray-600">
            Turn multiple JPG or JPEG images into one PDF document. Arrange
            your images and choose the page size and orientation before
            downloading.
          </p>
        </header>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Why convert JPG images to PDF?
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            Combining images into a PDF makes it easier to share, print, and
            organize scanned documents, photographs, receipts, and other
            image-based records in one file.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">
            How to convert JPG to PDF
          </h2>

          <ol className="mt-5 space-y-5">
            {[
              [
                "Open the JPG to PDF tool",
                "Visit Nexaimer's JPG to PDF converter.",
              ],
              [
                "Upload your images",
                "Select the JPG or JPEG images you want to combine.",
              ],
              [
                "Arrange the image order",
                "Preview your images and reorder or remove them as needed.",
              ],
              [
                "Choose PDF page settings",
                "Select A4, Letter, or Fit page size and choose portrait or landscape orientation.",
              ],
              [
                "Create and download your PDF",
                "Convert the selected images into one PDF document and download it.",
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
            href="/jpg-to-pdf"
            className="mt-8 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Convert JPG to PDF →
          </Link>
        </section>

        <section className="mt-12 rounded-2xl bg-gray-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900">
                1. Can I combine multiple JPG images into one PDF?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. You can select multiple JPG or JPEG images and combine
                them into a single PDF document.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                2. Can I change the order of images?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. You can reorder the images before creating your PDF.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                3. Which page sizes are available?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                You can choose A4, Letter, or Fit page size.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                4. Does the tool support PNG or WebP images?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                No. The current tool supports JPG and JPEG images only.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore More PDF Tools
          </h2>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/jpg-to-pdf" className="text-cyan-700 hover:underline">
              JPG to PDF
            </Link>
            <Link href="/pdf-to-jpg" className="text-cyan-700 hover:underline">
              PDF to JPG
            </Link>
            <Link href="/merge-pdf" className="text-cyan-700 hover:underline">
              Merge PDF
            </Link>
            <Link href="/split-pdf" className="text-cyan-700 hover:underline">
              Split PDF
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
