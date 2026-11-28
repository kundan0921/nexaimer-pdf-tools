
import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  LockKeyhole,
  Cookie,
  Mail,
  Server,
} from "lucide-react";

const sections = [
  {
    icon: FileText,
    title: "1. PDF File Processing",
    content: [
      "Nexaimer PDF Tools is designed to process PDF documents directly in your web browser.",
      "The PDF tools currently provided by this website use browser-side processing for document operations. Your selected documents are not intentionally uploaded to a Nexaimer document-processing server by these tools.",
      "Your files may remain temporarily in your browser's memory while you use a tool. Downloaded output files are saved through your browser.",
      "For your security, close the page when you have finished and avoid using public or shared devices for confidential documents.",
    ],
  },
  {
    icon: LockKeyhole,
    title: "2. Data Security",
    content: [
      "We aim to provide a safer document-processing experience by keeping document operations in your browser.",
      "However, no website, browser, or internet connection can guarantee absolute security. Keep your browser updated and use trusted devices and networks.",
      "Password protection features are intended to add a layer of document protection. They should not be treated as a guarantee against every possible method of unauthorized access.",
    ],
  },
  {
    icon: Server,
    title: "3. Website and Technical Information",
    content: [
      "When you visit a website, its hosting and infrastructure providers may process technical information such as IP address, browser type, device information, request timestamps, and server logs.",
      "This information may be used by the relevant providers to operate, secure, and troubleshoot the website.",
      "We do not claim that no technical information is collected. The exact information retained depends on the hosting, security, and other services used by the website.",
    ],
  },
  {
    icon: Cookie,
    title: "4. Cookies and Similar Technologies",
    content: [
      "The website or its hosting and integrated services may use cookies or similar technologies for essential functionality, security, preferences, analytics, or advertising if those services are enabled.",
      "You can manage cookies through your browser settings. Blocking certain cookies may affect some website functionality.",
      "This policy should be updated if analytics, advertising, or other third-party tracking services are introduced.",
    ],
  },
  {
    icon: Mail,
    title: "5. Contact Form and Communication",
    content: [
      "The Contact page currently prepares an email using your device's default email application. It does not directly submit your message to a Nexaimer server.",
      "If you choose to send that email, your email provider will process the message and its contents.",
      "Please do not include passwords, sensitive identity documents, or confidential information in general enquiries.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "6. Third-Party Services",
    content: [
      "The website may rely on hosting providers, infrastructure services, or browser-delivered software assets to operate.",
      "Those providers may process information under their own privacy policies and terms. We encourage visitors to review the policies of any relevant third-party services.",
    ],
  },
  {
    icon: FileText,
    title: "7. Children's Privacy",
    content: [
      "Nexaimer PDF Tools is a general-purpose document utility website and is not specifically directed at children.",
      "If you believe a child has provided personal information through a service associated with this website, please contact us so the matter can be reviewed.",
    ],
  },
  {
    icon: LockKeyhole,
    title: "8. Your Choices and Rights",
    content: [
      "You can choose which files to open with our tools and can stop using a tool at any time.",
      "You can manage browser permissions and cookies through your browser settings.",
      "Depending on your location and applicable law, you may have additional rights concerning personal information processed by website operators or service providers.",
    ],
  },
  {
    icon: FileText,
    title: "9. Changes to This Policy",
    content: [
      "We may update this Privacy Policy when our tools, website features, or legal requirements change.",
      "Any updated version will be published on this page with a revised effective date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="border-b border-slate-100 bg-gradient-to-br from-cyan-50 via-white to-blue-50">
        <div className="container-main py-16 text-center sm:py-20">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
            <ShieldCheck size={30} />
          </div>

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
            Your Privacy Matters
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Privacy <span className="gradient-text">Policy</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Learn how Nexaimer PDF Tools handles information when you visit
            our website and use our document utilities.
          </p>

          <p className="mt-5 text-sm text-slate-500">
            Effective date: November 28, 2026
          </p>
        </div>
      </section>

      <section className="container-main py-14 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 rounded-2xl border border-cyan-100 bg-cyan-50/60 p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 shrink-0 text-cyan-700" size={23} />
              <div>
                <h2 className="font-bold text-slate-900">
                  Our approach to document privacy
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Our current PDF utilities are designed to process your
                  selected documents in your browser rather than uploading
                  them to a document-processing server operated by Nexaimer.
                  Please read the complete policy to understand the role of
                  hosting and other website services.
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

                  <div className="mt-5 space-y-3 pl-0 text-sm leading-8 text-slate-600 sm:pl-[52px]">
                    {section.content.map((paragraph, index) => (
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
              If you have questions about this Privacy Policy or how
              Nexaimer PDF Tools handles information, please contact us.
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
