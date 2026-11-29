
import Link from "next/link";

export const metadata = {
  title: "How to Merge PDF Files Online for Free | Nexaimer",
  description:
    "Learn how to combine multiple PDF files into one document for free using Nexaimer PDF Tools. Follow this simple step-by-step guide.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/merge-pdf",
  },
};

export default function MergePdfGuide() {
  return (
    <main className="container-main py-12">
      <article className="mx-auto max-w-3xl">
        <p className="mb-3 text-sm font-semibold text-cyan-600">
          NEXAIMER PDF GUIDES
        </p>

        <h1 className="mb-5 text-4xl font-bold">
          How to Merge PDF Files Online for Free
        </h1>

        <p className="mb-8 text-lg text-gray-600">
          Need to combine multiple PDF documents into one file?
          This guide explains how to merge your PDFs using Nexaimer
          PDF Tools in a few simple steps.
        </p>

        <div className="mb-10 rounded-2xl bg-cyan-50 p-6">
          <h2 className="mb-3 text-xl font-bold">
            Merge PDF files for free
          </h2>
          <p className="mb-5 text-gray-700">
            Use our free online PDF merger to combine documents.
          </p>
          <Link
            href="/merge-pdf"
            className="inline-block rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white hover:bg-cyan-700"
          >
            Open Merge PDF Tool →
          </Link>
        </div>

        <h2 className="mb-4 text-2xl font-bold">
          What does merging PDF files mean?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Merging PDF files means combining two or more PDF documents
          into a single PDF. It is useful when organizing invoices,
          study materials, business reports, applications and other
          documents.
        </p>

        <h2 className="mb-4 text-2xl font-bold">
          How to merge PDF files using Nexaimer
        </h2>

        <ol className="mb-10 list-decimal space-y-4 pl-6 leading-7 text-gray-700">
          <li>Open the Nexaimer Merge PDF tool.</li>
          <li>Select the PDF files you want to combine.</li>
          <li>Arrange the files in your preferred order.</li>
          <li>Click the Merge PDF button.</li>
          <li>Download your combined PDF document.</li>
        </ol>

        <h2 className="mb-4 text-2xl font-bold">
          Why merge PDF documents?
        </h2>
        <ul className="mb-10 list-disc space-y-3 pl-6 leading-7 text-gray-700">
          <li>Keep related documents together.</li>
          <li>Organize invoices and receipts.</li>
          <li>Combine study notes and assignments.</li>
          <li>Prepare business reports and applications.</li>
        </ul>

        <h2 className="mb-4 text-2xl font-bold">
          Frequently asked questions
        </h2>

        <div className="space-y-6">
          <section>
            <h3 className="mb-2 font-bold">
              Can I merge PDF files for free?
            </h3>
            <p className="leading-7 text-gray-700">
              Yes. Nexaimer offers a free PDF merging tool.
            </p>
          </section>

          <section>
            <h3 className="mb-2 font-bold">
              Can I change the order of PDF files?
            </h3>
            <p className="leading-7 text-gray-700">
              Yes. Arrange your selected files before merging.
            </p>
          </section>

          <section>
            <h3 className="mb-2 font-bold">
              Are my PDF files uploaded to a server?
            </h3>
            <p className="leading-7 text-gray-700">
              The current Nexaimer merge tool processes files in
              your browser. Your documents are not uploaded to
              our server by this tool.
            </p>
          </section>
        </div>

        <div className="mt-12 border-t pt-8">
          <h2 className="mb-3 text-2xl font-bold">
            Try more free PDF tools
          </h2>
          <Link
            href="/"
            className="font-semibold text-cyan-700 hover:underline"
          >
            Explore all Nexaimer PDF Tools →
          </Link>
        </div>
      </article>
    </main>
  );
}
