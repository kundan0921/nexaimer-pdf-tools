
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Split PDF Files Online for Free | Nexaimer",
  description:
    "Learn how to extract selected pages from a PDF document using Nexaimer's free online Split PDF tool.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/split-pdf",
  },
};

export default function SplitPdfGuide() {
  return (
    <main className="container-main py-12">
      <article className="mx-auto max-w-3xl">
        <p className="mb-3 text-sm font-semibold text-cyan-600">
          NEXAIMER PDF GUIDES
        </p>

        <h1 className="mb-5 text-4xl font-bold">
          How to Split PDF Files Online for Free
        </h1>

        <p className="mb-8 text-lg leading-8 text-gray-600">
          Need only a few pages from a large PDF document?
          Learn how to extract the pages you need using
          Nexaimer's free Split PDF tool.
        </p>

        <div className="mb-10 rounded-2xl bg-cyan-50 p-6">
          <h2 className="mb-3 text-xl font-bold">
            Split your PDF online
          </h2>
          <p className="mb-5 text-gray-700">
            Select a page range and create a new PDF containing
            only the pages you need.
          </p>
          <Link
            href="/split-pdf"
            className="inline-block rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white hover:bg-cyan-700"
          >
            Open Split PDF Tool →
          </Link>
        </div>

        <h2 className="mb-4 text-2xl font-bold">
          What does splitting a PDF mean?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Splitting a PDF means extracting selected pages from
          an existing document and saving them as a separate PDF.
          It is useful when you need only specific sections of
          a report, book, invoice or application.
        </p>

        <h2 className="mb-4 text-2xl font-bold">
          How to split a PDF using Nexaimer
        </h2>

        <ol className="mb-10 list-decimal space-y-4 pl-6 leading-7 text-gray-700">
          <li>Open the Nexaimer Split PDF tool.</li>
          <li>Select the PDF document you want to split.</li>
          <li>Enter the page range you want to extract.</li>
          <li>Check that the selected page range is correct.</li>
          <li>Start the splitting process.</li>
          <li>Download your extracted PDF document.</li>
        </ol>

        <h2 className="mb-4 text-2xl font-bold">
          Example of a PDF page range
        </h2>
        <p className="mb-5 leading-8 text-gray-700">
          Suppose your PDF contains 20 pages, but you only
          need pages 5 through 10.
        </p>

        <div className="mb-10 rounded-xl border p-5">
          <p className="mb-2 font-semibold">Example input:</p>
          <code className="rounded bg-gray-100 px-3 py-2 text-cyan-800">
            5-10
          </code>
          <p className="mt-4 text-sm leading-7 text-gray-600">
            The resulting PDF will contain pages 5, 6, 7, 8, 9 and 10.
          </p>
        </div>

        <h2 className="mb-4 text-2xl font-bold">
          Why split PDF documents?
        </h2>

        <ul className="mb-10 list-disc space-y-3 pl-6 leading-7 text-gray-700">
          <li>Extract selected pages from lengthy reports.</li>
          <li>Share only the relevant pages of a document.</li>
          <li>Separate specific sections of study materials.</li>
          <li>Create smaller documents for easier organization.</li>
        </ul>

        <h2 className="mb-4 text-2xl font-bold">
          Frequently asked questions
        </h2>

        <div className="space-y-6">
          <section>
            <h3 className="mb-2 font-bold">
              Can I split PDF files for free?
            </h3>
            <p className="leading-7 text-gray-700">
              Yes. Nexaimer provides a free online PDF splitting tool.
            </p>
          </section>

          <section>
            <h3 className="mb-2 font-bold">
              Can I extract specific PDF pages?
            </h3>
            <p className="leading-7 text-gray-700">
              Yes. Enter the page range you want to extract
              using the supported range format.
            </p>
          </section>

          <section>
            <h3 className="mb-2 font-bold">
              Does splitting change my original PDF?
            </h3>
            <p className="leading-7 text-gray-700">
              The tool creates a separate extracted PDF.
              Keep your original file as a backup if needed.
            </p>
          </section>

          <section>
            <h3 className="mb-2 font-bold">
              Can I split a PDF into individual page files?
            </h3>
            <p className="leading-7 text-gray-700">
              This tool extracts a selected page range into
              one PDF document. It does not create a separate
              PDF file for every page.
            </p>
          </section>
        </div>

        <div className="mt-12 border-t pt-8">
          <h2 className="mb-3 text-2xl font-bold">
            Explore more PDF guides
          </h2>

          <Link
            href="/guides"
            className="font-semibold text-cyan-700 hover:underline"
          >
            Browse all PDF guides →
          </Link>
        </div>
      </article>
    </main>
  );
}
