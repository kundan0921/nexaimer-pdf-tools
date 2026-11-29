
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Convert PDF to JPG Online – Complete Guide | Nexaimer",
  description:
    "Learn how to convert PDF pages into JPG images online. Preview converted pages, download individual images, or save all JPG files in a ZIP archive.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/pdf-to-jpg",
  },
  openGraph: {
    title: "How to Convert PDF to JPG Online",
    description:
      "A complete guide to converting PDF documents into JPG images using Nexaimer PDF Tools.",
    url: "https://tools.nexaimer.com/guides/pdf-to-jpg",
    type: "article",
  },
};

const steps = [
  {
    title: "Open the PDF to JPG tool",
    description:
      "Visit the Nexaimer PDF to JPG converter to start converting your document into images.",
  },
  {
    title: "Upload your PDF document",
    description:
      "Select a PDF file from your device. The current tool supports files up to 30 MB and 50 pages.",
  },
  {
    title: "Wait for conversion",
    description:
      "Allow the converter to process the PDF pages. Processing time depends on the file size, number of pages, and your device.",
  },
  {
    title: "Preview the converted images",
    description:
      "Review the JPG previews to check that the pages are readable and that the content appears correctly.",
  },
  {
    title: "Download individual JPG images",
    description:
      "Use the individual download option when you only need a particular page or a few selected images.",
  },
  {
    title: "Download all images together",
    description:
      "Use the ZIP download option to save all converted JPG images together in one archive.",
  },
];

const faqs = [
  {
    question: "1. Does every PDF page become a separate JPG?",
    answer:
      "Yes. The converter creates a separate JPG image for each page of the uploaded PDF document.",
  },
  {
    question: "2. Can I download only one converted page?",
    answer:
      "Yes. You can download an individual JPG image when you only need a specific page instead of the complete document.",
  },
  {
    question: "3. Can I download all converted images at once?",
    answer:
      "Yes. The ZIP download option allows you to save all converted JPG images together in one compressed archive.",
  },
  {
    question: "4. What are the current file limits?",
    answer:
      "The current Nexaimer PDF to JPG tool supports PDF files up to 30 MB and 50 pages. Check the tool interface for the latest limits.",
  },
  {
    question: "5. Does converting PDF to JPG change the original PDF?",
    answer:
      "The conversion creates image files from the PDF pages. Keep your original PDF if you need to preserve the original document format.",
  },
  {
    question: "6. Can I convert a scanned PDF into JPG images?",
    answer:
      "Yes. Scanned PDF pages can be converted into JPG images. The output reflects the visual content and quality of the original scanned pages.",
  },
  {
    question: "7. Is JPG suitable for sharing documents?",
    answer:
      "JPG is widely supported by browsers, phones, image viewers, and many online platforms. It is useful when you need to share individual document pages as images.",
  },
  {
    question: "8. Can I convert JPG images back into a PDF?",
    answer:
      "Yes. You can use the Nexaimer JPG to PDF tool to combine JPG images into a PDF document.",
  },
];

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
            Need to turn PDF pages into image files? This guide explains how
            to convert PDF documents into JPG images, preview the results,
            download individual pages, and save all converted images together
            in a ZIP archive.
          </p>

          <div className="mt-6 rounded-xl border border-cyan-100 bg-cyan-50 p-5">
            <p className="font-semibold text-gray-900">
              Quick solution
            </p>
            <p className="mt-2 leading-7 text-gray-700">
              Upload your PDF, wait for the pages to convert, preview the
              JPG images, and download the individual files or the complete
              ZIP archive.
            </p>

            <Link
              href="/pdf-to-jpg"
              className="mt-4 inline-flex rounded-xl bg-cyan-700 px-5 py-3 font-semibold text-white transition hover:bg-cyan-800"
            >
              Open PDF to JPG Tool →
            </Link>

            <p className="mt-3 text-sm text-gray-600">
              Current limits: 30 MB maximum file size and 50 pages.
            </p>
          </div>
        </header>

        <nav
          aria-label="Table of contents"
          className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6"
        >
          <h2 className="text-lg font-bold text-gray-900">
            In this guide
          </h2>

          <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            {[
              ["#what-is-pdf-to-jpg", "What is PDF to JPG conversion?"],
              ["#why-convert", "Why convert PDF to JPG?"],
              ["#how-it-works", "How does conversion work?"],
              ["#how-to-convert", "Step-by-step instructions"],
              ["#download-options", "Individual and ZIP downloads"],
              ["#examples", "Practical examples"],
              ["#troubleshooting", "Common problems and solutions"],
              ["#privacy", "File privacy and safety"],
              ["#faqs", "Frequently asked questions"],
            ].map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="font-medium text-cyan-700 hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="what-is-pdf-to-jpg" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            What is PDF to JPG conversion?
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            PDF to JPG conversion is the process of turning each page of a
            PDF document into a separate JPG image. Instead of sharing an
            entire PDF file, you can use the resulting images wherever an
            image format is more convenient.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            For example, a five-page PDF can produce five separate JPG
            images. Each image represents the visual appearance of one
            page in the original document.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            This process is useful for scanned documents, certificates,
            reports, presentations, and other documents that need to be
            displayed or shared as images.
          </p>
        </section>

        <section id="why-convert" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            Why convert PDF to JPG?
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            PDF files are excellent for preserving document layouts, but
            some websites and applications work better with image files.
            Converting PDF pages into JPG images can help in several
            situations.
          </p>

          <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-gray-600">
            <li>
              <strong className="text-gray-900">
                Sharing individual pages:
              </strong>{" "}
              Send a particular document page without sharing the complete
              PDF.
            </li>
            <li>
              <strong className="text-gray-900">
                Online uploads:
              </strong>{" "}
              Upload document pages to platforms that accept image files
              instead of PDFs.
            </li>
            <li>
              <strong className="text-gray-900">
                Presentations:
              </strong>{" "}
              Insert document pages into slides as images.
            </li>
            <li>
              <strong className="text-gray-900">
                Visual content:
              </strong>{" "}
              Use page images in reports, reference material, and other
              visual documents.
            </li>
            <li>
              <strong className="text-gray-900">
                Easy previews:
              </strong>{" "}
              View individual document pages in common image viewers.
            </li>
          </ul>
        </section>

        <section id="how-it-works" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            How does PDF to JPG conversion work?
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            A PDF document stores pages in a format designed to preserve
            their layout and content. During conversion, each page is
            rendered into an image and saved in JPG format.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                number: "01",
                title: "PDF document",
                description:
                  "Start with a PDF containing text, images, graphics, or scanned pages.",
              },
              {
                number: "02",
                title: "Page rendering",
                description:
                  "Each page is rendered as a visual image during conversion.",
              },
              {
                number: "03",
                title: "JPG images",
                description:
                  "The converted pages are available as separate JPG files.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-gray-200 p-5"
              >
                <p className="text-2xl font-bold text-cyan-700">
                  {item.number}
                </p>
                <h3 className="mt-3 font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 leading-8 text-gray-600">
            Because JPG is a raster image format, the output represents
            the visual appearance of the page rather than preserving the
            original PDF's searchable text and document structure.
          </p>
        </section>

        <section id="how-to-convert" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            How to convert PDF to JPG online
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Follow these steps to convert your document using Nexaimer
            PDF Tools.
          </p>

          <ol className="mt-7 space-y-7">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-100 font-bold text-cyan-800">
                  {index + 1}
                </span>

                <div>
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

          <div className="mt-8">
            <Link
              href="/pdf-to-jpg"
              className="inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
            >
              Convert PDF to JPG Now →
            </Link>
          </div>
        </section>

        <section id="download-options" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            Individual JPG downloads vs ZIP download
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            After conversion, you can choose how to save the generated
            images based on your needs.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 p-5">
              <h3 className="text-lg font-semibold text-gray-900">
                Download individual images
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Choose this option when you only need one page or a few
                pages from a larger document.
              </p>

              <p className="mt-3 text-sm font-medium text-cyan-700">
                Best for: Selected pages and smaller downloads
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-5">
              <h3 className="text-lg font-semibold text-gray-900">
                Download all images as ZIP
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Choose this option when you want all converted JPG files
                together in one archive.
              </p>

              <p className="mt-3 text-sm font-medium text-cyan-700">
                Best for: Complete documents and multiple pages
              </p>
            </div>
          </div>

          <p className="mt-5 leading-7 text-gray-600">
            A ZIP archive groups the images into one downloadable file.
            You may need to extract the archive before opening the JPG
            images individually.
          </p>
        </section>

        <section id="examples" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            Practical examples of PDF to JPG conversion
          </h2>

          <div className="mt-6 space-y-5">
            <div className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900">
                Example 1: Converting a certificate
              </h3>

              <p className="mt-2 leading-7 text-gray-600">
                Suppose you have an educational certificate saved as a
                PDF but need to upload it to a platform that accepts
                JPG images. Convert the PDF page into an image and
                review the output before submitting it.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900">
                Example 2: Sharing a report page
              </h3>

              <p className="mt-2 leading-7 text-gray-600">
                If you need to share only one chart or report page,
                convert the PDF and download the corresponding JPG
                instead of sending the entire document.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900">
                Example 3: Converting scanned notes
              </h3>

              <p className="mt-2 leading-7 text-gray-600">
                Scanned study notes stored in PDF format can be converted
                into separate images for easier viewing and sharing.
                The output quality depends on the original scan and
                conversion settings.
              </p>
            </div>
          </div>
        </section>

        <section id="troubleshooting" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            Common PDF to JPG problems and solutions
          </h2>

          <div className="mt-6 overflow-hidden rounded-xl border border-gray-200">
            {[
              {
                problem: "The PDF file is too large.",
                solution:
                  "The current tool supports files up to 30 MB. Try using the Compress PDF tool first, then upload the smaller PDF.",
              },
              {
                problem: "The PDF contains more pages than supported.",
                solution:
                  "The current converter supports up to 50 pages. You can split a larger document into smaller PDF files and convert them separately.",
              },
              {
                problem: "The conversion is taking a long time.",
                solution:
                  "Large documents and image-heavy pages can require more processing time. Wait for the conversion to finish and avoid refreshing the page while it is processing.",
              },
              {
                problem: "The JPG image looks blurry.",
                solution:
                  "The result depends on the quality and resolution of the original PDF and the conversion settings. Check the original document and preview the converted image at a suitable zoom level.",
              },
              {
                problem: "The ZIP file is not opening.",
                solution:
                  "Try downloading the archive again and extracting it with a compatible ZIP utility on your device.",
              },
              {
                problem: "The PDF cannot be converted.",
                solution:
                  "Check that the file is a valid PDF and can be opened in a PDF reader. Password-protected, corrupted, or unsupported documents may need additional preparation.",
              },
            ].map((item, index) => (
              <div
                key={item.problem}
                className={`p-5 ${
                  index !== 0 ? "border-t border-gray-200" : ""
                }`}
              >
                <h3 className="font-semibold text-gray-900">
                  {item.problem}
                </h3>
                <p className="mt-2 leading-7 text-gray-600">
                  {item.solution}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/compress-pdf"
              className="font-semibold text-cyan-700 hover:underline"
            >
              Compress PDF →
            </Link>
            <Link
              href="/split-pdf"
              className="font-semibold text-cyan-700 hover:underline"
            >
              Split PDF →
            </Link>
          </div>
        </section>

        <section id="privacy" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            PDF file privacy and safety
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Before uploading a document to any online conversion service,
            consider whether it contains personal, financial, business,
            or other confidential information.
          </p>

          <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-gray-600">
            <li>
              Keep a backup of important original PDF documents.
            </li>
            <li>
              Review the converted images before sharing them.
            </li>
            <li>
              Avoid uploading sensitive documents to services you do not
              trust.
            </li>
            <li>
              Check the website's privacy policy to understand how uploaded
              files are handled.
            </li>
            <li>
              Share converted images only with the intended recipients.
            </li>
          </ul>

          <Link
            href="/privacy-policy"
            className="mt-3 inline-flex font-semibold text-cyan-700 hover:underline"
          >
            Read our Privacy Policy →
          </Link>
        </section>

        <section
          id="faqs"
          className="mt-12 scroll-mt-24 rounded-2xl bg-gray-50 p-6 sm:p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-semibold text-gray-900">
                  {faq.question}
                </h3>
                <p className="mt-2 leading-7 text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-cyan-100 bg-cyan-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Convert your PDF pages into JPG images
          </h2>

          <p className="mt-3 leading-7 text-gray-700">
            Turn PDF pages into individual JPG images, preview the
            results, and download the files you need. Use the ZIP
            option when you want all converted pages together.
          </p>

          <Link
            href="/pdf-to-jpg"
            className="mt-5 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Try PDF to JPG →
          </Link>
        </section>

        <section className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore More PDF Tools
          </h2>

          <p className="mt-3 leading-7 text-gray-600">
            Explore other Nexaimer tools to convert and manage your
            documents.
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link
              href="/pdf-to-jpg"
              className="text-cyan-700 hover:underline"
            >
              PDF to JPG
            </Link>
            <Link
              href="/jpg-to-pdf"
              className="text-cyan-700 hover:underline"
            >
              JPG to PDF
            </Link>
            <Link
              href="/merge-pdf"
              className="text-cyan-700 hover:underline"
            >
              Merge PDF
            </Link>
            <Link
              href="/compress-pdf"
              className="text-cyan-700 hover:underline"
            >
              Compress PDF
            </Link>
            <Link
              href="/split-pdf"
              className="text-cyan-700 hover:underline"
            >
              Split PDF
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
