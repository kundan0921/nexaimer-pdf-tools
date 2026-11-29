
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Rotate PDF Pages Online – Free PDF Rotator | Nexaimer",
  description:
    "Learn how to rotate PDF pages online by 90, 180 or 270 degrees. Rotate selected pages with Nexaimer PDF Tools.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/rotate-pdf",
  },
  openGraph: {
    title: "How to Rotate PDF Pages Online",
    description:
      "A simple guide to rotating PDF pages online with Nexaimer PDF Tools.",
    url: "https://tools.nexaimer.com/guides/rotate-pdf",
    type: "article",
  },
};

export default function RotatePdfGuidePage() {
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
            How to Rotate PDF Pages Online
          </h1>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            Learn how to correct sideways or upside-down PDF pages by rotating
            them to the right orientation with Nexaimer PDF Tools.
          </p>
        </header>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Why rotate PDF pages?
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            Sometimes scanned documents, reports, and other PDF files contain
            pages in the wrong orientation. Rotating those pages makes the
            document easier to read, review, print, and share.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">
            How to rotate a PDF online
          </h2>

          <ol className="mt-5 space-y-5">
            {[
              [
                "Open the Rotate PDF tool",
                "Visit Nexaimer's Rotate PDF page to get started.",
              ],
              [
                "Upload your PDF",
                "Choose the PDF file containing pages you want to rotate.",
              ],
              [
                "Select the pages",
                "Choose the specific pages you want to change, if page selection is available.",
              ],
              [
                "Choose the rotation angle",
                "Select 90, 180, or 270 degrees depending on the required orientation.",
              ],
              [
                "Download your PDF",
                "Apply the rotation and download the updated PDF file.",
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
            href="/rotate-pdf"
            className="mt-8 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Rotate PDF Now →
          </Link>
        </section>

        <section className="mt-12 rounded-2xl bg-gray-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900">
                1. Can I rotate only selected PDF pages?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. You can select the pages that need rotation instead of
                changing the orientation of the entire document.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                2. Which rotation angles are available?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                You can rotate pages by 90, 180, or 270 degrees.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                3. Does rotating a PDF change its text?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Rotation changes the page orientation, not the intended text
                content.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                4. Can I rotate a PDF without installing software?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                You can use Nexaimer's online PDF rotation tool without
                installing a separate desktop PDF editor.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore More PDF Tools
          </h2>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/rotate-pdf" className="text-cyan-700 hover:underline">
              Rotate PDF
            </Link>
            <Link href="/merge-pdf" className="text-cyan-700 hover:underline">
              Merge PDF
            </Link>
            <Link href="/split-pdf" className="text-cyan-700 hover:underline">
              Split PDF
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
