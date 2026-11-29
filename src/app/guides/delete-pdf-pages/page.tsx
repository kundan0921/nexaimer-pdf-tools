
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Delete Pages from a PDF Online | Nexaimer",
  description:
    "Learn how to remove unwanted pages or page ranges from a PDF online using Nexaimer's free Delete PDF Pages tool.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/delete-pdf-pages",
  },
  openGraph: {
    title: "How to Delete Pages from a PDF Online",
    description:
      "A simple guide to removing unwanted PDF pages with Nexaimer PDF Tools.",
    url: "https://tools.nexaimer.com/guides/delete-pdf-pages",
    type: "article",
  },
};

export default function DeletePdfPagesGuidePage() {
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
            How to Delete Pages from a PDF Online
          </h1>
          <p className="mt-5 text-lg leading-8 text-gray-600">
            Remove unwanted pages from your PDF document while keeping the
            pages you need. Follow this simple step-by-step guide.
          </p>
        </header>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Why remove pages from a PDF?
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            Sometimes a PDF contains blank pages, duplicate content, or
            information you do not want to include when sharing a document.
            Removing unnecessary pages can make your PDF shorter and easier
            to organize.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">
            How to delete PDF pages online
          </h2>

          <ol className="mt-5 space-y-5">
            {[
              [
                "Open the Delete PDF Pages tool",
                "Visit Nexaimer's PDF page removal tool.",
              ],
              [
                "Upload your PDF",
                "Select the document from which you want to remove pages.",
              ],
              [
                "Select unwanted pages",
                "Choose the individual pages or page ranges you want to delete.",
              ],
              [
                "Review your selection",
                "Check the selected pages carefully before applying the changes.",
              ],
              [
                "Download the updated PDF",
                "Apply the deletion and download the PDF containing your remaining pages.",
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
            href="/delete-pdf-pages"
            className="mt-8 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Delete PDF Pages Now →
          </Link>
        </section>

        <section className="mt-12 rounded-2xl bg-amber-50 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Important Tip
          </h2>
          <p className="mt-3 leading-7 text-gray-700">
            Review your selected pages before downloading the updated
            document. The tool prevents deleting every page, so your resulting
            PDF will retain at least one page.
          </p>
        </section>

        <section className="mt-12 rounded-2xl bg-gray-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900">
                1. Can I delete only selected pages?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. You can select the specific pages you want to remove
                without deleting the entire document.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                2. Can I remove multiple pages at once?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. You can select multiple unwanted pages or page ranges
                before applying the changes.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                3. Can I delete every page from a PDF?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                No. The tool prevents deleting all pages because a valid
                resulting PDF must retain at least one page.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                4. Will the remaining pages stay in the document?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. The updated PDF keeps the pages that you did not select
                for deletion.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore More PDF Tools
          </h2>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link
              href="/delete-pdf-pages"
              className="text-cyan-700 hover:underline"
            >
              Delete PDF Pages
            </Link>
            <Link href="/split-pdf" className="text-cyan-700 hover:underline">
              Split PDF
            </Link>
            <Link href="/merge-pdf" className="text-cyan-700 hover:underline">
              Merge PDF
            </Link>
            <Link href="/rotate-pdf" className="text-cyan-700 hover:underline">
              Rotate PDF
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
