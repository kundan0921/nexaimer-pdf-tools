
import Link from "next/link";
import {
  FileText,
  Scale,
  ShieldCheck,
  AlertTriangle,
  Ban,
  RefreshCw,
  Mail,
} from "lucide-react";

const sections = [
  {
    icon: Scale,
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or using Nexaimer PDF Tools, you agree to these Terms & Conditions. If you do not agree with these terms, please discontinue using the website.",
      "These terms apply to visitors and users of the Nexaimer PDF Tools website.",
    ],
  },
  {
    icon: FileText,
    title: "2. Description of Services",
    paragraphs: [
      "Nexaimer PDF Tools provides browser-based utilities for working with PDF documents and images.",
      "Available features may include merging, splitting, compressing, rotating, converting, deleting pages, and password-protecting PDF files.",
      "We may add, modify, suspend, or discontinue features at any time.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "3. Your Files and Responsibilities",
    paragraphs: [
      "You are responsible for the files you select, upload into your browser, process, and download using our tools.",
      "You must have the legal right or necessary permission to use and modify the documents you process.",
      "Our current tools are designed to process documents in your browser rather than upload them to a Nexaimer document-processing server. Please consult our Privacy Policy for further information.",
      "You are responsible for keeping backup copies of important documents.",
    ],
  },
  {
    icon: Ban,
    title: "4. Prohibited Uses",
    paragraphs: [
      "You agree not to use the website for unlawful, fraudulent, harmful, or unauthorized activities.",
      "You must not attempt to disrupt the website, interfere with its security, introduce malicious code, or access systems without authorization.",
      "You must not use the services in a way that infringes another person's intellectual property, privacy, or other legal rights.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "5. Accuracy and Availability",
    paragraphs: [
      "We aim to provide useful and reliable tools, but we do not guarantee that every operation will work with every PDF file or browser.",
      "Some documents may be corrupted, encrypted, unusually structured, or incompatible with a particular feature.",
      "The website may occasionally be unavailable because of maintenance, technical issues, or circumstances outside our control.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "6. Disclaimer",
    paragraphs: [
      "The website and its tools are provided on an 'as available' basis, to the extent permitted by applicable law.",
      "We do not guarantee uninterrupted operation, error-free processing, or that an output file will meet every user's specific requirements.",
      "You should review processed documents before relying on them, sharing them, or using them for important purposes.",
    ],
  },
  {
    icon: Scale,
    title: "7. Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by applicable law, Nexaimer will not be liable for indirect, incidental, special, or consequential losses arising from the use of or inability to use the website.",
      "Nothing in these terms excludes liability that cannot legally be excluded under applicable law.",
      "You remain responsible for maintaining backups and verifying important documents after processing.",
    ],
  },
  {
    icon: RefreshCw,
    title: "8. Changes to These Terms",
    paragraphs: [
      "We may revise these Terms & Conditions when our services, features, or legal requirements change.",
      "Updated terms will be published on this page with a revised effective date. Continued use of the website after changes take effect indicates acceptance of the revised terms, to the extent permitted by law.",
    ],
  },
  {
    icon: FileText,
    title: "9. Intellectual Property",
    paragraphs: [
      "The website's original branding, design, content, and software are owned by or licensed to their respective rights holders.",
      "You may not reproduce, distribute, or commercially exploit protected website materials without appropriate authorization.",
      "You retain responsibility for the content and rights associated with your own documents.",
    ],
  },
  {
    icon: Scale,
    title: "10. Applicable Law",
    paragraphs: [
      "These terms are intended to operate subject to applicable laws and regulations.",
      "Where legally applicable, disputes will be handled by the competent courts or authorities having jurisdiction.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="border-b border-slate-100 bg-gradient-to-br from-cyan-50 via-white to-blue-50">
        <div className="container-main py-16 text-center sm:py-20">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
            <Scale size={30} />
          </div>

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
            Website Guidelines
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Terms & <span className="gradient-text">Conditions</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Please read these terms carefully before using Nexaimer PDF Tools.
            They explain the basic rules and responsibilities associated with
            using our website.
          </p>

          <p className="mt-5 text-sm text-slate-500">
            Effective date: November 28, 2026
          </p>
        </div>
      </section>

      <section className="container-main py-14 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-1 shrink-0 text-amber-700"
                size={23}
              />
              <div>
                <h2 className="font-bold">Important information</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Always keep original copies of important documents.
                  Review the output of every PDF operation before relying
                  on it. The website is a utility platform, not a substitute
                  for professional legal or document advice.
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
            <h2 className="text-xl font-bold">11. Contact Us</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              If you have any questions about these Terms & Conditions,
              please contact us.
            </p>
            <a
              href="mailto:contact@nexaimer.com"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-cyan-700 hover:underline"
            >
              <Mail size={17} />
              nexaimer91@gmail.com
            </a>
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
