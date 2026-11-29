
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Convert JPG to PDF Online – Free Image to PDF Tool | Nexaimer",
  description:
    "Learn how to convert multiple JPG and JPEG images into one PDF online. Arrange images, select page size and orientation, and download your document.",
  alternates: {
    canonical: "https://tools.nexaimer.com/guides/jpg-to-pdf",
  },
  openGraph: {
    title: "How to Convert JPG to PDF Online",
    description:
      "Follow this practical guide to combine JPG and JPEG images into a PDF using Nexaimer PDF Tools.",
    url: "https://tools.nexaimer.com/guides/jpg-to-pdf",
    type: "article",
  },
};

const steps = [
  {
    title: "Open the JPG to PDF tool",
    description:
      "Visit the Nexaimer JPG to PDF converter using the button below.",
  },
  {
    title: "Upload your JPG or JPEG images",
    description:
      "Select the images you want to include. Check that each image is clear and readable before continuing.",
  },
  {
    title: "Arrange the image order",
    description:
      "Review the uploaded images and arrange them in the order you want them to appear in your PDF. Remove any unwanted images.",
  },
  {
    title: "Choose PDF page settings",
    description:
      "Select A4, Letter, or Fit page size. Choose portrait or landscape orientation according to your image layout.",
  },
  {
    title: "Create your PDF",
    description:
      "Start the conversion and allow the tool to process your selected images.",
  },
  {
    title: "Download and check the PDF",
    description:
      "Download the generated PDF and open it to verify that all pages, images, and their order are correct.",
  },
];

const faqs = [
  {
    question: "Can I combine multiple JPG images into one PDF?",
    answer:
      "Yes. You can select multiple JPG or JPEG images and combine them into a single PDF document. Each selected image is placed into the resulting document.",
  },
  {
    question: "Can I change the order of images?",
    answer:
      "Yes. Arrange the uploaded images before conversion so that the PDF pages follow your preferred sequence.",
  },
  {
    question: "Which PDF page sizes are available?",
    answer:
      "The tool provides A4, Letter, and Fit page size options. Choose the option that best suits your printing or sharing requirements.",
  },
  {
    question: "Can I choose portrait or landscape orientation?",
    answer:
      "Yes. You can select portrait or landscape orientation before creating the PDF. Landscape is often useful for wide photographs or screenshots.",
  },
  {
    question: "Does the tool support PNG or WebP images?",
    answer:
      "The current JPG to PDF tool supports JPG and JPEG images only. PNG and WebP files are not supported by this tool.",
  },
  {
    question: "Will each image become a separate PDF page?",
    answer:
      "The converter places the selected images into the PDF document as pages. Review the generated PDF to confirm the layout and page order.",
  },
  {
    question: "Why does my PDF look different from the original images?",
    answer:
      "Page size, orientation, image dimensions, and available space can affect how an image fits on a PDF page. Try a different page setting and check the output again.",
  },
  {
    question: "Is it safe to convert personal images online?",
    answer:
      "Only upload files when you are comfortable using the service. For sensitive documents, review the website's privacy policy and avoid using shared or public computers. Do not assume that every online tool handles files in the same way.",
  },
];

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
            Learn how to turn multiple JPG or JPEG images into one PDF
            document. Arrange your images, select the page size and
            orientation, and download a document that is easier to share,
            print, and organize.
          </p>

          <div className="mt-7">
            <Link
              href="/jpg-to-pdf"
              className="inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
            >
              Convert JPG to PDF →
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
              <a href="#what-is-jpg-to-pdf" className="hover:underline">
                What is JPG to PDF conversion?
              </a>
            </li>
            <li>
              <a href="#why-convert" className="hover:underline">
                Why convert JPG images to PDF?
              </a>
            </li>
            <li>
              <a href="#prepare-images" className="hover:underline">
                Prepare your images
              </a>
            </li>
            <li>
              <a href="#conversion-steps" className="hover:underline">
                Step-by-step conversion
              </a>
            </li>
            <li>
              <a href="#page-settings" className="hover:underline">
                Choosing the right page settings
              </a>
            </li>
            <li>
              <a href="#practical-examples" className="hover:underline">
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

        <section id="what-is-jpg-to-pdf" className="mt-14 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            What Is JPG to PDF Conversion?
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            JPG to PDF conversion is the process of placing one or more
            JPEG images into a PDF document. Instead of sharing several
            separate image files, you can organize them into a single
            document with a consistent page sequence.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            For example, photographs of several pages of a handwritten
            assignment can be combined into one PDF. The resulting document
            is easier to upload to many application portals, email, and
            document-sharing services.
          </p>
        </section>

        <section id="why-convert" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Why Convert JPG Images to PDF?
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Converting images into a PDF can make everyday document
            management simpler. Common reasons include:
          </p>

          <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-gray-600">
            <li>
              <strong className="text-gray-900">
                Document submission:
              </strong>{" "}
              Combine scanned certificates, forms, and supporting images
              into one file.
            </li>
            <li>
              <strong className="text-gray-900">
                Easier sharing:
              </strong>{" "}
              Send one organized document instead of attaching many separate
              image files.
            </li>
            <li>
              <strong className="text-gray-900">
                Printing:
              </strong>{" "}
              Prepare images in a consistent page format for printing.
            </li>
            <li>
              <strong className="text-gray-900">
                Record keeping:
              </strong>{" "}
              Store receipts, bills, and other image-based records together.
            </li>
            <li>
              <strong className="text-gray-900">
                Organization:
              </strong>{" "}
              Keep related photographs or screenshots in a defined sequence.
            </li>
          </ul>
        </section>

        <section id="prepare-images" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            How to Prepare Your Images Before Conversion
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            A little preparation can help you create a more readable PDF.
            Before uploading your images, consider these tips:
          </p>

          <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-gray-600">
            <li>
              Use clear, properly focused images, especially when they
              contain text.
            </li>
            <li>
              Crop unnecessary backgrounds or empty areas when appropriate.
            </li>
            <li>
              Check that every image is saved in JPG or JPEG format.
            </li>
            <li>
              Rename or arrange files in a logical sequence if you are
              selecting several images.
            </li>
            <li>
              Remove duplicate or unnecessary images before conversion.
            </li>
            <li>
              Keep a backup of your original images.
            </li>
          </ul>

          <div className="mt-6 rounded-xl border border-cyan-100 bg-cyan-50 p-5">
            <p className="font-semibold text-gray-900">
              Helpful tip
            </p>
            <p className="mt-2 leading-7 text-gray-700">
              For documents containing text, use well-lit photographs with
              straight page alignment. Blurry or heavily compressed images
              may remain difficult to read after conversion.
            </p>
          </div>
        </section>

        <section id="conversion-steps" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            How to Convert JPG to PDF Online
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Follow these steps to combine your images using the Nexaimer
            JPG to PDF converter.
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
            href="/jpg-to-pdf"
            className="mt-8 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Open JPG to PDF Tool →
          </Link>
        </section>

        <section id="page-settings" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Choosing the Right PDF Page Settings
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Page size and orientation influence how your images appear in
            the resulting PDF. Select settings based on how you plan to use
            the document.
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border border-gray-200">
            <div className="grid grid-cols-1 divide-y divide-gray-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-5">
                <h3 className="font-semibold text-gray-900">A4</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  A common paper size for assignments, applications, and
                  general documents.
                </p>
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-gray-900">Letter</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  A standard paper size commonly used in the United States
                  and some other regions.
                </p>
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-gray-900">Fit</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Choose this option when you want the page dimensions to
                  adapt to the image.
                </p>
              </div>
            </div>
          </div>

          <h3 className="mt-8 text-lg font-semibold text-gray-900">
            Portrait or landscape?
          </h3>

          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-gray-600">
            <li>
              <strong className="text-gray-900">Portrait:</strong> Usually
              suitable for scanned documents, certificates, and vertical
              photographs.
            </li>
            <li>
              <strong className="text-gray-900">Landscape:</strong> Often
              more suitable for wide photographs, diagrams, and screenshots.
            </li>
          </ul>

          <p className="mt-4 leading-8 text-gray-600">
            If you are unsure, create a test PDF and check the output before
            using it for an important submission.
          </p>
        </section>

        <section id="practical-examples" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Practical Examples of JPG to PDF Conversion
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900">
                1. Combining assignment pages
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Take photographs of each handwritten assignment page,
                arrange them in the correct order, and combine them into
                one PDF for submission.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                2. Preparing job application documents
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Combine supported image files of certificates or other
                documents when an application portal requests a single PDF.
                Always check the portal's file-size and document requirements.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                3. Organizing receipts and bills
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Put photographs of related receipts into one document to
                make them easier to review and store.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                4. Sharing travel photographs
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Combine selected photographs into a single PDF when you
                want to share a simple, ordered collection.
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
                Images are not uploading
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Check that the selected files are JPG or JPEG images. Try
                opening the image on your device to confirm that it is not
                damaged, and select it again.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Images appear in the wrong order
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Return to the image preview and arrange the images in the
                required sequence before creating the PDF.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                The PDF pages look too small or too large
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Try changing the page size or orientation. Fit, A4, and
                Letter can produce different layouts depending on the
                original image dimensions.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Text in the PDF is blurry
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                The quality of the PDF depends partly on the original image.
                Use a sharper, higher-resolution photograph or scan when
                possible.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                The PDF does not open after downloading
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Download the file again and check that the download completed.
                Try opening it with an updated PDF reader or browser.
              </p>
            </div>
          </div>
        </section>

        <section id="privacy" className="mt-12 scroll-mt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Privacy and File Safety
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            Images can contain personal information, identity documents,
            financial records, or other sensitive details. Before using an
            online converter, understand how the service processes uploaded
            files and what its privacy policy says.
          </p>

          <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-gray-600">
            <li>
              Avoid uploading sensitive documents on public or shared
              computers.
            </li>
            <li>
              Use a trusted network when working with personal files.
            </li>
            <li>
              Keep original images backed up until you have checked the
              resulting PDF.
            </li>
            <li>
              Review the service's privacy policy before uploading
              confidential documents.
            </li>
          </ul>

          <p className="mt-4 leading-8 text-gray-600">
            Read the{" "}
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
            Convert Your JPG Images into a PDF
          </h2>

          <p className="mt-3 leading-7 text-gray-700">
            Ready to combine your images? Open the Nexaimer JPG to PDF
            converter, arrange your files, select your page settings, and
            create your document.
          </p>

          <Link
            href="/jpg-to-pdf"
            className="mt-6 inline-flex rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
          >
            Start JPG to PDF Conversion →
          </Link>
        </section>

        <section className="mt-14 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore More PDF Tools and Guides
          </h2>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
            <Link
              href="/jpg-to-pdf"
              className="text-cyan-700 hover:underline"
            >
              JPG to PDF Tool
            </Link>
            <Link
              href="/pdf-to-jpg"
              className="text-cyan-700 hover:underline"
            >
              PDF to JPG Tool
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
              href="/guides/pdf-to-jpg"
              className="text-cyan-700 hover:underline"
            >
              PDF to JPG Guide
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
