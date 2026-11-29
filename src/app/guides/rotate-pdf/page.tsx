
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Rotate PDF Pages Online – Step-by-Step Guide | Nexaimer",
  description:
    "Learn how to rotate PDF pages by 90, 180 or 270 degrees. Follow this step-by-step guide to correct sideways and upside-down PDF pages.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/rotate-pdf",
  },
  openGraph: {
    title: "How to Rotate PDF Pages Online – Nexaimer",
    description:
      "Learn how to correct sideways and upside-down PDF pages with this practical PDF rotation guide.",
    url: "https://tools.nexaimer.com/guides/rotate-pdf",
    type: "article",
  },
};

const steps = [
  {
    title: "Open the Rotate PDF tool",
    description:
      "Visit the Nexaimer Rotate PDF tool using the button below. You can use it directly in your browser.",
  },
  {
    title: "Upload your PDF document",
    description:
      "Select the PDF file from your computer. Before uploading, make sure you have selected the correct document.",
  },
  {
    title: "Choose the rotation direction",
    description:
      "Select the required rotation angle. A 90-degree rotation turns the page sideways, 180 degrees turns it upside down, and 270 degrees rotates it in the opposite direction.",
  },
  {
    title: "Apply the rotation",
    description:
      "Use the available rotation controls to correct the page orientation. Follow the options displayed by the tool.",
  },
  {
    title: "Download and review the result",
    description:
      "Download the updated PDF and open it to check that the pages are displayed in the correct orientation.",
  },
];

const faqs = [
  {
    question: "1. Can I rotate a PDF by 90 degrees?",
    answer:
      "Yes. A 90-degree rotation turns a page clockwise or counterclockwise, depending on the rotation control you use.",
  },
  {
    question: "2. What does a 180-degree rotation do?",
    answer:
      "A 180-degree rotation turns the page upside down. It is useful when a scanned page has been captured in the opposite orientation.",
  },
  {
    question: "3. What is a 270-degree rotation?",
    answer:
      "A 270-degree clockwise rotation produces the same final orientation as a 90-degree counterclockwise rotation.",
  },
  {
    question: "4. Can I rotate only selected PDF pages?",
    answer:
      "This depends on the page-selection controls available in the Rotate PDF tool. Check the tool interface before processing your document.",
  },
  {
    question: "5. Does rotating a PDF change its text?",
    answer:
      "Rotation changes the page orientation. It is not intended to rewrite the document's text or meaning.",
  },
  {
    question: "6. Will rotating a PDF reduce its quality?",
    answer:
      "Changing page orientation does not normally require reducing image resolution. However, always review the downloaded document to confirm that its contents look correct.",
  },
  {
    question: "7. Can I rotate a PDF on my phone?",
    answer:
      "You can open the online tool in a supported mobile browser. The experience may vary depending on your device, browser, and file size.",
  },
  {
    question: "8. Do I need to install a PDF editor?",
    answer:
      "No separate desktop PDF editor is required to use an online PDF rotation tool. You need a compatible browser and an internet connection to open the website.",
  },
];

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
            Do you have a PDF with sideways, tilted-looking, or upside-down
            pages? This guide explains how PDF rotation works, when to use
            different rotation angles, and how to correct page orientation
            using Nexaimer PDF Tools.
          </p>

          <div className="mt-6 rounded-xl border border-cyan-100 bg-cyan-50 p-5">
            <p className="font-semibold text-gray-900">
              Quick solution
            </p>
            <p className="mt-2 leading-7 text-gray-700">
              Open the Rotate PDF tool, upload your document, choose the
              required rotation direction, apply the change, and download
              the updated file.
            </p>
            <Link
              href="/rotate-pdf"
              className="mt-4 inline-flex rounded-xl bg-cyan-700 px-5 py-3 font-semibold text-white transition hover:bg-cyan-800"
            >
              Open Rotate PDF Tool →
            </Link>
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
              ["#what-is-pdf-rotation", "What is PDF rotation?"],
              ["#rotation-angles", "Understanding rotation angles"],
              ["#why-rotate", "Why rotate PDF pages?"],
              ["#how-to-rotate", "Step-by-step instructions"],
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

        <section id="what-is-pdf-rotation" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            What is PDF rotation?
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            PDF rotation is the process of changing the viewing orientation
            of one or more pages in a PDF document. It is useful when a page
            appears sideways or upside down after scanning, photographing,
            exporting, or combining documents.
          </p>
          <p className="mt-4 leading-8 text-gray-600">
            For example, a scanned certificate might appear in landscape
            orientation even though the original document is portrait.
            Rotating the page can make it easier to read, print, and share.
          </p>
        </section>

        <section id="rotation-angles" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            Understanding PDF rotation angles
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            PDF rotation is commonly measured in degrees. Choosing the
            correct angle helps you avoid rotating a page multiple times.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                angle: "90°",
                title: "Quarter turn",
                description:
                  "Turns the page sideways in one direction.",
              },
              {
                angle: "180°",
                title: "Half turn",
                description:
                  "Turns the page completely upside down.",
              },
              {
                angle: "270°",
                title: "Three-quarter turn",
                description:
                  "Turns the page sideways in the opposite direction to 90° clockwise.",
              },
            ].map((item) => (
              <div
                key={item.angle}
                className="rounded-xl border border-gray-200 p-5"
              >
                <p className="text-3xl font-bold text-cyan-700">
                  {item.angle}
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

          <div className="mt-6 rounded-xl bg-gray-50 p-5">
            <h3 className="font-semibold text-gray-900">
              Quick tip
            </h3>
            <p className="mt-2 leading-7 text-gray-600">
              If a page is upside down, a 180-degree rotation is generally
              the appropriate correction. If it is sideways, try 90 or
              270 degrees depending on the direction needed.
            </p>
          </div>
        </section>

        <section id="why-rotate" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            Why do you need to rotate PDF pages?
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            Incorrect page orientation can make an otherwise useful
            document difficult to read. Common situations include:
          </p>

          <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-gray-600">
            <li>
              <strong className="text-gray-900">
                Scanned documents:
              </strong>{" "}
              A scanner may capture a page in the wrong orientation.
            </li>
            <li>
              <strong className="text-gray-900">
                Job applications:
              </strong>{" "}
              Certificates, resumes, and supporting documents may contain
              sideways pages.
            </li>
            <li>
              <strong className="text-gray-900">
                Business reports:
              </strong>{" "}
              Landscape charts or tables may need orientation correction.
            </li>
            <li>
              <strong className="text-gray-900">
                Academic notes:
              </strong>{" "}
              Scanned textbook pages and handwritten notes may be upside down.
            </li>
            <li>
              <strong className="text-gray-900">
                Combined PDFs:
              </strong>{" "}
              Documents from different sources may have inconsistent page
              orientations.
            </li>
          </ul>
        </section>

        <section id="how-to-rotate" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            How to rotate a PDF online
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            Follow these steps to correct the orientation of your PDF
            document.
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
              href="/rotate-pdf"
              className="inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
            >
              Rotate Your PDF Now →
            </Link>
          </div>
        </section>

        <section id="examples" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            Practical examples of PDF rotation
          </h2>

          <div className="mt-6 space-y-5">
            <div className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900">
                Example 1: Correcting a scanned certificate
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Imagine that your educational certificate was scanned
                sideways. Upload the PDF and choose the rotation direction
                that makes the certificate readable. Download and review
                the corrected document before submitting it.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900">
                Example 2: Fixing an upside-down report page
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                A report may contain one page that was scanned upside down.
                A 180-degree rotation can correct its orientation without
                requiring you to recreate the entire report.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900">
                Example 3: Correcting a presentation document
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                If a PDF contains charts or presentation pages in the wrong
                orientation, rotation can make them easier to view and print.
              </p>
            </div>
          </div>
        </section>

        <section id="troubleshooting" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            Common PDF rotation problems and solutions
          </h2>

          <div className="mt-6 overflow-hidden rounded-xl border border-gray-200">
            {[
              {
                problem: "The page is still sideways after rotation.",
                solution:
                  "Try the opposite rotation direction. A 90-degree clockwise turn and a 270-degree clockwise turn produce opposite orientations.",
              },
              {
                problem: "The page becomes upside down.",
                solution:
                  "Check the original orientation and choose the appropriate rotation angle. A 180-degree turn reverses the page orientation.",
              },
              {
                problem: "The PDF is not uploading.",
                solution:
                  "Check that the file is a valid PDF, try opening it in a PDF reader, and make sure it is not damaged or password-protected in a way that prevents processing.",
              },
              {
                problem: "The downloaded file does not open.",
                solution:
                  "Download the file again and open it in another PDF reader. If the issue continues, try processing the original file again.",
              },
              {
                problem: "The PDF contains too many pages.",
                solution:
                  "If processing is slow, consider splitting the document into smaller files and rotating them separately.",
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
        </section>

        <section id="privacy" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900">
            PDF file privacy and safety
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            Before using any online PDF service, consider the sensitivity
            of the documents you are processing. Avoid uploading confidential
            financial records, identity documents, or other sensitive files
            unless you understand how the service handles uploaded data.
          </p>
          <p className="mt-4 leading-8 text-gray-600">
            Check the website's privacy policy for details about file
            processing and data handling. Keep a backup of important original
            documents before making changes.
          </p>
          <Link
            href="/privacy-policy"
            className="mt-3 inline-flex font-semibold text-cyan-700 hover:underline"
          >
            Read our Privacy Policy →
          </Link>
        </section>

        <section
          id="faqs"
          className="mt-12 rounded-2xl bg-gray-50 p-6 sm:p-8 scroll-mt-24"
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
            Correct your PDF page orientation
          </h2>
          <p className="mt-3 leading-7 text-gray-700">
            A sideways or upside-down page does not need to remain that way.
            Use the Rotate PDF tool to correct the orientation and make your
            document easier to read, print, and share.
          </p>
          <Link
            href="/rotate-pdf"
            className="mt-5 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Try Rotate PDF for Free →
          </Link>
        </section>

        <section className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore More PDF Tools
          </h2>
          <p className="mt-3 leading-7 text-gray-600">
            Explore other free PDF tools to manage your documents.
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link
              href="/rotate-pdf"
              className="text-cyan-700 hover:underline"
            >
              Rotate PDF
            </Link>
            <Link
              href="/merge-pdf"
              className="text-cyan-700 hover:underline"
            >
              Merge PDF
            </Link>
            <Link
              href="/split-pdf"
              className="text-cyan-700 hover:underline"
            >
              Split PDF
            </Link>
            <Link
              href="/compress-pdf"
              className="text-cyan-700 hover:underline"
            >
              Compress PDF
            </Link>
            <Link
              href="/delete-pdf-pages"
              className="text-cyan-700 hover:underline"
            >
              Delete PDF Pages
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
