
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Split PDF Files Online for Free: Complete Guide | Nexaimer",
  description:
    "Learn how to split PDF files and extract selected pages online for free. Follow practical examples, page range instructions, troubleshooting tips and FAQs.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/split-pdf",
  },
};

const faqs = [
  {
    question: "Can I split PDF files for free?",
    answer:
      "Yes. Nexaimer provides a free online PDF splitting tool for extracting selected pages from supported PDF documents.",
  },
  {
    question: "Can I extract specific PDF pages?",
    answer:
      "Yes. Enter the page range you want to extract using the format supported by the tool. Check the selected range before starting.",
  },
  {
    question: "Does splitting change my original PDF?",
    answer:
      "The tool creates a separate extracted PDF. Your original file remains on your device, but keeping a backup is always a good practice.",
  },
  {
    question: "Can I split a PDF into individual page files?",
    answer:
      "The current Nexaimer Split PDF tool extracts a selected page range into one PDF document. It does not create a separate PDF file for every page.",
  },
  {
    question: "How do I extract pages 5 to 10?",
    answer:
      "Enter 5-10 in the page-range field if that format is accepted by the tool. The resulting document should contain pages 5 through 10.",
  },
  {
    question: "Can I extract pages from a password-protected PDF?",
    answer:
      "Encrypted or restricted PDFs may not be supported. If processing fails, check whether the document requires a password or has extraction restrictions.",
  },
  {
    question: "What happens if I enter an invalid page range?",
    answer:
      "The tool may reject the input or show an error. Check that the starting page is valid, the ending page is not smaller than the starting page and both pages exist in the document.",
  },
  {
    question: "Will splitting reduce the quality of my PDF?",
    answer:
      "Splitting extracts pages into a new document rather than intentionally converting them into lower-quality images. Always inspect the extracted file before sharing it.",
  },
];

export default function SplitPdfGuide() {
  return (
    <main className="container-main py-12">
      <article className="mx-auto max-w-3xl">
        <p className="mb-3 text-sm font-semibold tracking-wide text-cyan-600">
          NEXAIMER PDF GUIDES
        </p>

        <h1 className="mb-5 text-4xl font-bold leading-tight">
          How to Split PDF Files Online for Free
        </h1>

        <p className="mb-6 text-lg leading-8 text-gray-600">
          Large PDF documents often contain more information than
          you need. If you only want a few pages from a report,
          assignment or application, splitting a PDF can help you
          create a smaller document with the relevant pages.
          This guide explains how page extraction works and how
          to use Nexaimer's free Split PDF tool.
        </p>

        <div className="mb-10 rounded-2xl border border-cyan-100 bg-cyan-50 p-6">
          <h2 className="mb-3 text-xl font-bold text-gray-900">
            Extract the PDF pages you need
          </h2>
          <p className="mb-5 leading-7 text-gray-700">
            Select a page range and create a separate PDF
            containing only the pages you want.
          </p>
          <Link
            href="/split-pdf"
            className="inline-block rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-700"
          >
            Open Split PDF Tool →
          </Link>
        </div>

        <div className="mb-10 rounded-xl border p-5">
          <h2 className="mb-3 text-xl font-bold">In this guide</h2>
          <ul className="list-disc space-y-2 pl-6 leading-7 text-cyan-700">
            <li>
              <a href="#what-is-splitting" className="hover:underline">
                What splitting a PDF means
              </a>
            </li>
            <li>
              <a href="#why-split" className="hover:underline">
                Why split PDF documents
              </a>
            </li>
            <li>
              <a href="#page-ranges" className="hover:underline">
                Understanding PDF page ranges
              </a>
            </li>
            <li>
              <a href="#prepare" className="hover:underline">
                Preparing your PDF
              </a>
            </li>
            <li>
              <a href="#steps" className="hover:underline">
                Step-by-step instructions
              </a>
            </li>
            <li>
              <a href="#examples" className="hover:underline">
                Practical examples
              </a>
            </li>
            <li>
              <a href="#troubleshooting" className="hover:underline">
                Common problems and solutions
              </a>
            </li>
            <li>
              <a href="#faqs" className="hover:underline">
                Frequently asked questions
              </a>
            </li>
          </ul>
        </div>

        <section id="what-is-splitting" className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">
            What does splitting a PDF mean?
          </h2>
          <p className="mb-4 leading-8 text-gray-700">
            Splitting a PDF means extracting selected pages from
            an existing PDF and saving them as a separate document.
            It allows you to work with only the information you
            need instead of sharing or managing an entire file.
          </p>
          <p className="leading-8 text-gray-700">
            For example, imagine a 100-page report containing
            different chapters. If you need only pages 20 to 30,
            you can extract those pages and create a smaller
            PDF containing the selected section.
          </p>
        </section>

        <section id="why-split" className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">
            Why should you split PDF documents?
          </h2>

          <div className="space-y-4">
            <div className="rounded-xl border p-5">
              <h3 className="mb-2 font-bold">
                Extract important information
              </h3>
              <p className="leading-7 text-gray-700">
                Keep only the pages that contain the information
                relevant to your task or research.
              </p>
            </div>

            <div className="rounded-xl border p-5">
              <h3 className="mb-2 font-bold">
                Share smaller documents
              </h3>
              <p className="leading-7 text-gray-700">
                Send only the required pages instead of sharing
                a lengthy document with unnecessary sections.
              </p>
            </div>

            <div className="rounded-xl border p-5">
              <h3 className="mb-2 font-bold">
                Organize study material
              </h3>
              <p className="leading-7 text-gray-700">
                Extract selected chapters, question papers or
                reference pages from larger educational PDFs.
              </p>
            </div>

            <div className="rounded-xl border p-5">
              <h3 className="mb-2 font-bold">
                Prepare business documents
              </h3>
              <p className="leading-7 text-gray-700">
                Separate relevant sections of reports, statements
                and other business documents for review.
              </p>
            </div>
          </div>
        </section>

        <section id="page-ranges" className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">
            Understanding PDF page ranges
          </h2>
          <p className="mb-5 leading-8 text-gray-700">
            A page range tells the splitting tool which pages
            you want to extract. For example, if a PDF has
            20 pages and you need pages 5 through 10, you
            would enter the supported range for those pages.
          </p>

          <div className="overflow-hidden rounded-xl border">
            <div className="border-b bg-gray-50 p-4 font-semibold">
              Example page range
            </div>
            <div className="space-y-4 p-5">
              <div>
                <p className="mb-2 text-sm font-semibold text-gray-500">
                  ORIGINAL DOCUMENT
                </p>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: 12 }, (_, index) => (
                    <span
                      key={index}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-semibold ${
                        index >= 4 && index <= 9
                          ? "border-cyan-500 bg-cyan-100 text-cyan-900"
                          : "bg-gray-50 text-gray-500"
                      }`}
                    >
                      {index + 1}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-gray-500">
                  EXAMPLE INPUT
                </p>
                <code className="rounded bg-gray-100 px-3 py-2 text-cyan-800">
                  5-10
                </code>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-gray-500">
                  EXTRACTED DOCUMENT
                </p>
                <div className="flex flex-wrap gap-2">
                  {[5, 6, 7, 8, 9, 10].map((page) => (
                    <span
                      key={page}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500 bg-cyan-100 text-sm font-semibold text-cyan-900"
                    >
                      {page}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 leading-8 text-gray-700">
            In this example, pages 5, 6, 7, 8, 9 and 10 are
            selected. The resulting document contains six pages.
            This example describes the page-range format used
            by the Nexaimer tool.
          </p>
        </section>

        <section id="prepare" className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">
            How to prepare your PDF before splitting
          </h2>

          <ol className="list-decimal space-y-4 pl-6 leading-8 text-gray-700">
            <li>
              <strong>Check the total page count:</strong>{" "}
              Open the document and identify how many pages it
              contains.
            </li>
            <li>
              <strong>Identify the required section:</strong>{" "}
              Find the starting and ending page numbers you
              want to extract.
            </li>
            <li>
              <strong>Check the page numbering:</strong>{" "}
              PDF page positions may differ from printed page
              numbers shown inside a document.
            </li>
            <li>
              <strong>Keep the original document:</strong>{" "}
              Save a backup before processing important files.
            </li>
            <li>
              <strong>Review sensitive information:</strong>{" "}
              Make sure the extracted pages do not accidentally
              include private information you do not intend to share.
            </li>
          </ol>
        </section>

        <section id="steps" className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">
            How to split a PDF using Nexaimer
          </h2>

          <p className="mb-5 leading-8 text-gray-700">
            Follow these steps to extract the pages you need
            from a PDF document.
          </p>

          <ol className="list-decimal space-y-5 pl-6 leading-8 text-gray-700">
            <li>
              <strong>Open the Split PDF tool.</strong>
              <p>
                Visit the{" "}
                <Link
                  href="/split-pdf"
                  className="font-semibold text-cyan-700 hover:underline"
                >
                  Nexaimer Split PDF page
                </Link>
                .
              </p>
            </li>
            <li>
              <strong>Select your PDF document.</strong>
              <p>
                Choose the document from your computer or device.
              </p>
            </li>
            <li>
              <strong>Enter the page range.</strong>
              <p>
                Specify the starting and ending pages using
                the format supported by the tool.
              </p>
            </li>
            <li>
              <strong>Check your selection.</strong>
              <p>
                Confirm that the selected pages exist and
                match the section you want to extract.
              </p>
            </li>
            <li>
              <strong>Start the splitting process.</strong>
              <p>
                Use the split button and allow the browser
                to process the document.
              </p>
            </li>
            <li>
              <strong>Download the extracted PDF.</strong>
              <p>
                Save the new document to your device.
              </p>
            </li>
            <li>
              <strong>Review the resulting file.</strong>
              <p>
                Open the extracted PDF and check its page count,
                order and content before sharing it.
              </p>
            </li>
          </ol>
        </section>

        <section id="examples" className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">
            Practical examples of splitting PDF files
          </h2>

          <div className="space-y-5">
            <div className="rounded-xl border p-5">
              <h3 className="mb-2 font-bold">
                Example 1: Extract a chapter from a textbook
              </h3>
              <p className="leading-7 text-gray-700">
                Suppose your textbook PDF contains 250 pages,
                but you need only a chapter covering pages
                45 to 62. Extracting that range creates a
                smaller document for focused study.
              </p>
            </div>

            <div className="rounded-xl border p-5">
              <h3 className="mb-2 font-bold">
                Example 2: Prepare a job application
              </h3>
              <p className="leading-7 text-gray-700">
                You have a large PDF containing several
                certificates and supporting documents. Extract
                the pages requested by an employer and review
                the final file before submission.
              </p>
            </div>

            <div className="rounded-xl border p-5">
              <h3 className="mb-2 font-bold">
                Example 3: Share selected report pages
              </h3>
              <p className="leading-7 text-gray-700">
                A business report contains many sections, but
                a colleague needs only the pages containing
                a particular analysis. Extracting the relevant
                range makes sharing more convenient.
              </p>
            </div>
          </div>
        </section>

        <section id="troubleshooting" className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">
            Common PDF splitting problems and solutions
          </h2>

          <div className="space-y-5">
            <div>
              <h3 className="mb-2 font-bold">
                1. The page range is invalid
              </h3>
              <p className="leading-7 text-gray-700">
                Check that the starting page is at least 1,
                the ending page is not smaller than the starting
                page and both pages are within the document's
                total page count.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-bold">
                2. The extracted document is missing pages
              </h3>
              <p className="leading-7 text-gray-700">
                Verify the selected range and remember that
                printed page numbers may not match the actual
                PDF page positions.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-bold">
                3. The splitting process fails
              </h3>
              <p className="leading-7 text-gray-700">
                Check whether the PDF is damaged, encrypted
                or unusually large. Try opening the original
                file in a PDF reader before retrying.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-bold">
                4. The resulting PDF does not open
              </h3>
              <p className="leading-7 text-gray-700">
                Download the file again and try opening it
                with an updated PDF reader. If the issue
                continues, repeat the extraction using the
                original PDF.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-bold">
                5. You need separate files for every page
              </h3>
              <p className="leading-7 text-gray-700">
                The current Nexaimer Split PDF tool creates
                one extracted document from a selected page
                range. It does not automatically produce
                individual files for every page.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">
            Privacy and file safety
          </h2>
          <p className="mb-4 leading-8 text-gray-700">
            PDF documents may contain personal details,
            educational records, financial information and
            business data. Review the pages you intend to
            extract before sharing the resulting document.
          </p>
          <p className="leading-8 text-gray-700">
            The Nexaimer Split PDF tool processes files in
            your browser rather than uploading them to our
            server. Use a trusted device and retain original
            copies of important documents.
          </p>
          <p className="mt-4 leading-8 text-gray-700">
            Read our{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-cyan-700 hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            for more information about website privacy.
          </p>
        </section>

        <section id="faqs" className="mb-10">
          <h2 className="mb-5 text-2xl font-bold">
            Frequently asked questions about splitting PDFs
          </h2>

          <div className="space-y-6">
            {faqs.map((faq) => (
              <section key={faq.question}>
                <h3 className="mb-2 font-bold">
                  {faq.question}
                </h3>
                <p className="leading-7 text-gray-700">
                  {faq.answer}
                </p>
              </section>
            ))}
          </div>
        </section>

        <section className="mb-10 rounded-2xl bg-cyan-50 p-6">
          <h2 className="mb-3 text-xl font-bold text-gray-900">
            Extract the pages you need
          </h2>
          <p className="mb-5 leading-7 text-gray-700">
            Create a separate PDF with the selected pages
            using Nexaimer's free Split PDF tool.
          </p>
          <Link
            href="/split-pdf"
            className="inline-block rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-700"
          >
            Split PDF Now →
          </Link>
        </section>

        <div className="border-t pt-8">
          <h2 className="mb-4 text-2xl font-bold">
            Explore more PDF tools and guides
          </h2>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/merge-pdf"
              className="font-semibold text-cyan-700 hover:underline"
            >
              Merge PDF →
            </Link>
            <Link
              href="/compress-pdf"
              className="font-semibold text-cyan-700 hover:underline"
            >
              Compress PDF →
            </Link>
            <Link
              href="/guides"
              className="font-semibold text-cyan-700 hover:underline"
            >
              All PDF Guides →
            </Link>
            <Link
              href="/"
              className="font-semibold text-cyan-700 hover:underline"
            >
              All PDF Tools →
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
