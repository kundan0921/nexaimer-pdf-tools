
import Link from "next/link";
import {
  AlertTriangle,
  FileText,
  ShieldAlert,
  Scale,
  LockKeyhole,
  Mail,
  Globe,
  Copyright,
  Megaphone,
  RefreshCw,
} from "lucide-react";

const sections = [
  {
    icon: FileText,
    title: "1. General Information",
    paragraphs: [
      "Nexaimer PDF Tools provides online utilities for common PDF and image document operations, including merging, splitting, compressing, rotating, converting, and managing PDF files.",
      "The information and tools available on this website are provided for general informational and practical purposes. They are not a substitute for professional, legal, financial, or technical advice.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "2. No Guarantee of Results",
    paragraphs: [
      "We make reasonable efforts to keep our tools functional and useful. However, we do not guarantee that every PDF or image file will be processed successfully.",
      "Results may vary depending on file size, document structure, encryption, file format, browser compatibility, device capabilities, and other technical factors.",
      "Always open and inspect the output file before using, sharing, printing, or submitting it.",
    ],
  },
  {
    icon: ShieldAlert,
    title: "3. File Backup and Data Loss",
    paragraphs: [
      "You are responsible for maintaining original copies and backups of important documents before processing them.",
      "Our tools may process files within your browser, depending on the functionality being used. However, unexpected browser crashes, device failures, software errors, or other technical problems may affect your work.",
      "Nexaimer is not responsible for loss of files stored on your device or for documents that are not successfully downloaded.",
    ],
  },
  {
    icon: LockKeyhole,
    title: "4. Security and Password Protection",
    paragraphs: [
      "Our PDF password-protection feature provides document encryption functionality. However, no security measure can guarantee absolute protection against every possible attack or method of access.",
      "Keep your passwords secure. If you lose a password, we may not be able to recover or restore access to your document.",
      "PDF permission restrictions may not be enforced by every PDF reader or application. Do not rely on permission settings as a substitute for appropriate information security measures.",
    ],
  },
  {
    icon: Copyright,
    title: "5. Copyright and User Responsibility",
    paragraphs: [
      "You are responsible for ensuring that you have the necessary rights and permissions to process, modify, convert, or distribute any document or image you use with our tools.",
      "Nexaimer does not claim ownership of files selected or processed by visitors.",
      "Do not use our tools to violate copyright, privacy, intellectual property rights, or other applicable laws.",
    ],
  },
  {
    icon: Globe,
    title: "6. Third-Party Services and External Links",
    paragraphs: [
      "Our website may use third-party infrastructure, hosting providers, software libraries, or other services to deliver its functionality.",
      "Our website may also contain links to external websites. These websites are operated independently, and we do not control or guarantee their content, availability, security, or privacy practices.",
      "Please review the applicable terms and privacy policies of third-party services before using them.",
    ],
  },
  {
    icon: Megaphone,
    title: "7. Advertising and Sponsored Content",
    paragraphs: [
      "Nexaimer PDF Tools may display advertisements from third-party advertising providers, including Google AdSense, if advertising services are enabled on the website.",
      "Advertisements may use cookies or similar technologies in accordance with applicable settings, consent requirements, and the relevant advertising provider's policies.",
      "The appearance of an advertisement does not mean that Nexaimer recommends, verifies, or guarantees the advertised product, service, or website.",
      "We are not responsible for transactions, claims, products, or services offered by third-party advertisers.",
    ],
  },
  {
    icon: Scale,
    title: "8. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Nexaimer disclaims liability for indirect, incidental, special, or consequential losses arising from the use of this website or its tools.",
      "We do not guarantee uninterrupted access, error-free operation, or compatibility with every device, browser, or document.",
      "Nothing in this Disclaimer excludes or limits any liability or legal rights that cannot lawfully be excluded or limited under applicable law.",
    ],
  },
  {
    icon: RefreshCw,
    title: "9. Updates to This Disclaimer",
    paragraphs: [
      "We may update this Disclaimer when website features, services, advertising practices, or applicable legal requirements change.",
      "The updated version will be published on this page with a revised effective date. Your continued use of the website after an update means you should review the revised Disclaimer.",
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="border-b border-slate-100 bg-gradient-to-br from-cyan-50 via-white to-blue-50">
        <div className="container-main py-16 text-center sm:py-20">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <AlertTriangle size={30} />
          </div>

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
            Important Information
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            <span className="gradient-text">Disclaimer</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Please review the following information about the use,
            functionality, limitations, and third-party services of
            Nexaimer PDF Tools.
          </p>

          <p className="mt-5 text-sm text-slate-500">
            Effective date: November 29, 2026
          </p>
        </div>
      </section>

      <section className="container-main py-14 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle
                size={24}
                className="mt-1 shrink-0 text-amber-700"
              />

              <div>
                <h2 className="font-bold text-slate-900">
                  Please read before using our tools
                </h2>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Always keep a backup of important documents and verify
                  every processed PDF. You are responsible for deciding
                  whether an output file is suitable for your intended use.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <section
                  key={section.title}
                  className="border-b border-slate-100 pb-9 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                      <Icon size={21} />
                    </div>

                    <h2 className="text-xl font-bold sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-5 space-y-3 text-sm leading-8 text-slate-600 sm:pl-[52px]">
                    {section.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold">10. Contact Us</h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              If you have questions about this Disclaimer or the use of
              Nexaimer PDF Tools, please contact us through our Contact page.
            </p>

            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-cyan-700 hover:underline"
            >
              <Mail size={17} />
              Contact Nexaimer
            </Link>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/"
              className="font-semibold text-cyan-700 hover:underline"
            >
              ← Back to Nexaimer PDF Tools
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
