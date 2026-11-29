
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Protect a PDF with a Password Online | Nexaimer",
  description:
    "Learn how to add password protection to a PDF and configure printing, copying, and editing permissions using Nexaimer PDF Tools.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/protect-pdf",
  },
  openGraph: {
    title: "How to Protect a PDF with a Password Online",
    description:
      "A practical guide to password-protecting PDF documents with Nexaimer.",
    url: "https://tools.nexaimer.com/guides/protect-pdf",
    type: "article",
  },
};

export default function ProtectPdfGuidePage() {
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
            How to Protect a PDF with a Password
          </h1>
          <p className="mt-5 text-lg leading-8 text-gray-600">
            Learn how to add password protection to PDF documents and control
            common actions such as printing, copying, and editing.
          </p>
        </header>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Why password-protect a PDF?
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            PDF password protection can help restrict access to documents
            containing personal, business, or confidential information. You
            can also configure permissions to discourage actions such as
            printing, copying, or editing.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">
            How to protect a PDF online
          </h2>

          <ol className="mt-5 space-y-5">
            {[
              [
                "Open Protect PDF",
                "Visit the Nexaimer Protect PDF tool.",
              ],
              [
                "Upload your PDF",
                "Select the PDF document you want to protect.",
              ],
              [
                "Enter an opening password",
                "Choose a strong password and enter it in the password field.",
              ],
              [
                "Confirm your password",
                "Enter the same password again to confirm it.",
              ],
              [
                "Configure permissions",
                "Choose whether printing, copying, or editing should be restricted.",
              ],
              [
                "Protect and download",
                "Apply the protection and download your password-protected PDF.",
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
            href="/protect-pdf"
            className="mt-8 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Protect PDF Now →
          </Link>
        </section>

        <section className="mt-12 rounded-2xl bg-amber-50 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Important Security Note
          </h2>
          <p className="mt-3 leading-7 text-gray-700">
            Use a strong, unique password and keep it somewhere safe. If you
            lose the password, accessing the protected document may be
            difficult or impossible. PDF permission restrictions are enforced
            by PDF readers and may be bypassed by specialized software. They
            should not be treated as an absolute security barrier.
          </p>
        </section>

        <section className="mt-12 rounded-2xl bg-gray-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900">
                1. Can I add an opening password to a PDF?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. You can set an opening password so that readers need to
                enter it before opening the protected document.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                2. Can I restrict printing and copying?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Yes. The tool lets you configure common PDF permissions,
                including printing, copying, and editing restrictions.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                3. What happens if I forget my password?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                You may not be able to open the protected PDF. Keep a secure
                record of your password before protecting important documents.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                4. Do PDF permissions guarantee complete protection?
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                No. Permission restrictions depend on the PDF reader and can
                sometimes be bypassed by specialized software.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore More PDF Tools
          </h2>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/protect-pdf" className="text-cyan-700 hover:underline">
              Protect PDF
            </Link>
            <Link href="/merge-pdf" className="text-cyan-700 hover:underline">
              Merge PDF
            </Link>
            <Link href="/compress-pdf" className="text-cyan-700 hover:underline">
              Compress PDF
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
