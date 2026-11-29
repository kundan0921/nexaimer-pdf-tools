
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Delete Pages from a PDF Online – Free PDF Page Remover | Nexaimer",
  description:
    "Learn how to remove selected pages from a PDF online. Follow step-by-step instructions, review page selections, and download your updated PDF with Nexaimer.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/delete-pdf-pages",
  },
  openGraph: {
    title: "How to Delete Pages from a PDF Online",
    description:
      "Learn how to remove unwanted PDF pages using the Nexaimer PDF page removal tool.",
    url: "https://tools.nexaimer.com/guides/delete-pdf-pages",
    type: "article",
  },
};

const steps = [
  {
    title: "Open the Delete PDF Pages tool",
    description:
      "Visit the Nexaimer PDF page removal tool using the button below.",
  },
  {
    title: "Upload your PDF document",
    description:
      "Choose the PDF file from your computer or device. Wait for the document to load.",
  },
  {
    title: "Identify the pages to remove",
    description:
      "Review the document and select the unwanted pages. Check page numbers carefully before continuing.",
  },
  {
    title: "Review your selection",
    description:
      "Confirm that you selected the correct pages and that the pages you want to keep are not marked for deletion.",
  },
  {
    title: "Apply the changes",
    description:
      "Start the page removal process. The tool creates an updated PDF without the selected pages.",
  },
  {
    title: "Download and verify your PDF",
    description:
      "Download the updated document and open it to check the remaining pages and their sequence.",
  },
];

const faqs = [
  {
    question: "Can I delete only selected pages from a PDF?",
    answer:
      "Yes. You can select specific pages that you want to remove while keeping the other pages in the document.",
  },
  {
    question: "Can I remove multiple pages at once?",
    answer:
      "Yes. You can select multiple unwanted pages before applying the changes. Review the selection carefully before downloading.",
  },
  {
    question: "Can I delete every page from a PDF?",
    answer:
      "No. The Nexaimer tool prevents deleting all pages because the resulting PDF must retain at least one page.",
  },
  {
    question: "Will the remaining pages stay in their original order?",
    answer:
      "The pages that are not selected for deletion remain in the updated document. Open the downloaded PDF to verify their sequence.",
  },
  {
    question: "Will deleting pages reduce the PDF file size?",
    answer:
      "It may reduce the file size because removed pages and their associated content are no longer included. The amount of reduction depends on the document.",
  },
  {
    question: "Can I restore a page after downloading the updated PDF?",
    answer:
      "The downloaded PDF does not automatically restore deleted pages. Keep a backup of your original PDF so you can start again if needed.",
  },
  {
    question: "Can I delete pages from a scanned PDF?",
    answer:
      "You can remove pages from a PDF containing scanned images, provided the document is supported by the tool and can be processed successfully.",
  },
  {
    question: "Is it safe to remove pages from confidential PDFs online?",
    answer:
      "Before uploading confidential files, review the service's privacy policy and understand how it handles documents. Avoid processing sensitive files on public or shared devices.",
  },
];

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
            Remove unwanted pages from a PDF while keeping the content you
            need. Learn how to select individual pages, review your changes,
            and download an updated document.
          </p>

          <div className="mt-7">
            <Link
              href="/delete-pdf-pages"
              className="inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
            >
              Delete PDF Pages →
            </Link>
          </div>
        </header>

        <nav
          aria-label="Table of contents"
          className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8"
        >
          <h2 className="text-xl font-bold text-gray-900">
            In This Guide
          </h2>

          <ol className="mt-4 list-inside list-decimal space-y-2 text-cyan-800">
            <li>
              <a href="#what-is-page-removal" className="hover:underline">
                What does deleting PDF pages mean?
              </a>
            </li>
            <li>
              <a href="#why-delete-pages" className="hover:underline">
                Why remove pages from a PDF?
              </a>
            </li>
            <li>
              <a href="#identify-pages" className="hover:underline">
                How to identify unwanted pages
              </a>
            </li>
            <li>
              <a href="#deletion-steps" className="hover:underline">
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
              <a href="#privacy" className="hover:underline">
                Privacy and file safety
              </a>
            </li>
            <li>
              <a href="#faqs" className="hover:underline">
                Frequently asked questions
              </a>
            </li>
          </ol>
        </nav>

        <section id="what-is-page-removal" className="mt-14 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            What Does Deleting Pages from a PDF Mean?
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Deleting PDF pages means removing selected pages from an existing
            PDF document while retaining the other pages. The resulting file
            contains the remaining content without the pages you chose to
            remove.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            For example, imagine a 20-page report that includes two blank
            pages and one duplicate page. You can remove those three pages
            without having to recreate the entire document.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Page removal is different from splitting a PDF. Deleting pages
            creates one updated document, whereas splitting divides a PDF
            into separate files or smaller documents.
          </p>
        </section>

        <section id="why-delete-pages" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Why Remove Pages from a PDF?
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            A PDF may contain pages that are no longer necessary. Removing
            them can help make the document more focused and easier to share.
          </p>

          <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-gray-600">
            <li>
              <strong className="text-gray-900">Remove blank pages:</strong>{" "}
              Delete empty pages created during scanning or document export.
            </li>
            <li>
              <strong className="text-gray-900">
                Remove duplicate content:
              </strong>{" "}
              Eliminate repeated pages from a combined document.
            </li>
            <li>
              <strong className="text-gray-900">
                Prepare applications:
              </strong>{" "}
              Keep only the requested pages when preparing a document for
              submission.
            </li>
            <li>
              <strong className="text-gray-900">
                Improve organization:
              </strong>{" "}
              Remove outdated or irrelevant sections from a working copy.
            </li>
            <li>
              <strong className="text-gray-900">
                Simplify sharing:
              </strong>{" "}
              Create a shorter document containing only the relevant
              information.
            </li>
          </ul>
        </section>

        <section id="identify-pages" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            How to Identify Unwanted PDF Pages
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Before deleting anything, review your PDF and note the page
            numbers you want to remove. This helps avoid accidentally
            removing important information.
          </p>

          <div className="mt-6 rounded-2xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900">
              Example: A 10-page PDF
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Suppose you want to remove pages 3, 5, and 8. The remaining
              document will contain the original pages 1, 2, 4, 6, 7, 9,
              and 10, in their original relative order.
            </p>

            <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-10">
              {Array.from({ length: 10 }, (_, index) => {
                const page = index + 1;
                const removed = [3, 5, 8].includes(page);

                return (
                  <div
                    key={page}
                    className={`flex aspect-[3/4] flex-col items-center justify-center rounded-lg border text-sm font-semibold ${
                      removed
                        ? "border-red-200 bg-red-50 text-red-700"
                        : "border-green-200 bg-green-50 text-green-700"
                    }`}
                  >
                    <span>{page}</span>
                    <span className="mt-1 text-[10px] font-medium">
                      {removed ? "Remove" : "Keep"}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium">
              <span className="flex items-center gap-2 text-green-700">
                <span className="h-3 w-3 rounded-sm bg-green-100 ring-1 ring-green-300" />
                Pages to keep
              </span>
              <span className="flex items-center gap-2 text-red-700">
                <span className="h-3 w-3 rounded-sm bg-red-100 ring-1 ring-red-300" />
                Pages to remove
              </span>
            </div>
          </div>

          <p className="mt-5 leading-8 text-gray-600">
            Remember that page numbers refer to the PDF's actual page order.
            A printed page number inside a document may be different from
            its position in the PDF.
          </p>
        </section>

        <section id="deletion-steps" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            How to Delete Pages from a PDF Online
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Follow these steps to remove unwanted pages using Nexaimer PDF
            Tools.
          </p>

          <ol className="mt-7 space-y-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-100 font-bold text-cyan-800">
                  {index + 1}
                </span>

                <div className="pt-1">
                  <h3 className="font-semibold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-7 text-gray-600">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <Link
            href="/delete-pdf-pages"
            className="mt-8 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Open Delete PDF Pages Tool →
          </Link>
        </section>

        <section className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Important: Keep a Copy of Your Original PDF
          </h2>

          <p className="mt-3 leading-7 text-gray-700">
            Review your selected pages before applying changes. The Nexaimer
            tool prevents deleting every page, so the resulting PDF retains
            at least one page. Keep your original file as a backup in case
            you need to restore removed content.
          </p>
        </section>

        <section id="examples" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Practical Examples of PDF Page Removal
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900">
                1. Cleaning up scanned documents
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Remove blank pages or accidental duplicate scans from a
                combined document before sharing it.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                2. Preparing job application documents
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Remove unrelated pages from a working copy of your
                certificates or supporting documents. Check the employer's
                instructions before submitting the final file.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                3. Updating reports and presentations
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Remove outdated pages from a copy of a report when preparing
                a shorter version for a particular audience.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                4. Organizing bills and records
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Remove duplicate or unnecessary pages from a combined
                collection of receipts and records.
              </p>
            </div>
          </div>
        </section>

        <section id="troubleshooting" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Common Problems and How to Fix Them
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900">
                The PDF is not uploading
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Check that the file is a valid PDF and that the upload
                completed. If necessary, try selecting the file again or
                using another browser.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                I selected the wrong page
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Review the selection before applying the deletion. If you
                already downloaded an incorrect result, start again with
                your original PDF.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                I cannot remove every page
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                This is intentional. The tool requires at least one page to
                remain in the resulting PDF.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                The downloaded PDF does not open
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Confirm that the download completed successfully. Try
                downloading again and opening the file in an updated PDF
                reader or browser.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                The PDF is still large after deleting pages
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Removing pages does not guarantee a major reduction in file
                size. If you need a smaller document, try the{" "}
                <Link
                  href="/compress-pdf"
                  className="font-semibold text-cyan-700 hover:underline"
                >
                  Compress PDF tool
                </Link>{" "}
                as a separate step.
              </p>
            </div>
          </div>
        </section>

        <section id="privacy" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Privacy and File Safety
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            PDF documents can contain personal details, financial
            information, identity records, and confidential business
            content. Before uploading a document to an online service,
            understand how that service handles files.
          </p>

          <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-gray-600">
            <li>
              Keep an original copy before removing pages.
            </li>
            <li>
              Avoid uploading confidential files on public or shared
              computers.
            </li>
            <li>
              Use a trusted network when working with sensitive documents.
            </li>
            <li>
              Review the service's privacy policy before uploading personal
              information.
            </li>
            <li>
              Check the final PDF to make sure the correct pages remain.
            </li>
          </ul>

          <p className="mt-4 leading-8 text-gray-600">
            You can read the{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-cyan-700 hover:underline"
            >
              Nexaimer Privacy Policy
            </Link>{" "}
            for information about the website's stated privacy practices.
          </p>
        </section>

        <section
          id="faqs"
          className="mt-14 scroll-mt-8 rounded-2xl bg-gray-50 p-6 sm:p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="mt-7 space-y-6">
            {faqs.map((faq, index) => (
              <div key={faq.question}>
                <h3 className="font-semibold text-gray-900">
                  {index + 1}. {faq.question}
                </h3>
                <p className="mt-2 leading-7 text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-cyan-100 bg-cyan-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Remove Unwanted Pages from Your PDF
          </h2>

          <p className="mt-3 leading-7 text-gray-700">
            Ready to clean up your document? Open the Nexaimer Delete PDF
            Pages tool, select the pages you no longer need, and download
            your updated PDF.
          </p>

          <Link
            href="/delete-pdf-pages"
            className="mt-6 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Start Removing PDF Pages →
          </Link>
        </section>

        <section className="mt-14 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore More PDF Tools and Guides
          </h2>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
            <Link
              href="/delete-pdf-pages"
              className="text-cyan-700 hover:underline"
            >
              Delete PDF Pages
            </Link>
            <Link
              href="/split-pdf"
              className="text-cyan-700 hover:underline"
            >
              Split PDF
            </Link>
            <Link
              href="/merge-pdf"
              className="text-cyan-700 hover:underline"
            >
              Merge PDF
            </Link>
            <Link
              href="/rotate-pdf"
              className="text-cyan-700 hover:underline"
            >
              Rotate PDF
            </Link>
            <Link
              href="/compress-pdf"
              className="text-cyan-700 hover:underline"
            >
              Compress PDF
            </Link>
            <Link
              href="/guides/jpg-to-pdf"
              className="text-cyan-700 hover:underline"
            >
              JPG to PDF Guide
            </Link>
            <Link
              href="/guides"
              className="text-cyan-700 hover:underline"
            >
              All PDF Guides
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
