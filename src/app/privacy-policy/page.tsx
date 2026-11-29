
import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  LockKeyhole,
  Cookie,
  Mail,
  Server,
  Eye,
  Globe,
} from "lucide-react";

const sections = [
  {
    icon: FileText,
    title: "1. PDF File Processing",
    content: [
      "Nexaimer PDF Tools provides online utilities for working with PDF documents.",
      "Our current PDF tools are designed to process selected documents directly in your web browser. Your documents are not intentionally uploaded to a Nexaimer document-processing server by these tools.",
      "Files may remain temporarily in your browser's memory while you use a tool. Output files are downloaded through your browser.",
      "For your security, close the page after use and avoid processing confidential documents on public or shared devices.",
    ],
  },
  {
    icon: LockKeyhole,
    title: "2. Data Security",
    content: [
      "We aim to provide a safer document-processing experience through browser-side processing.",
      "No website, browser, or internet connection can guarantee absolute security. We recommend keeping your browser and operating system updated and using trusted devices and networks.",
      "Password protection features provide an additional layer of document protection but cannot guarantee protection against every possible method of unauthorized access.",
    ],
  },
  {
    icon: Server,
    title: "3. Website and Technical Information",
    content: [
      "When you visit our website, hosting, infrastructure, security, and other service providers may process technical information such as your IP address, browser type, device information, request timestamps, and server logs.",
      "This information may be used for website delivery, security, troubleshooting, performance monitoring, and prevention of abuse.",
      "The specific information collected and retained depends on the services enabled and their respective privacy practices.",
    ],
  },
  {
    icon: Cookie,
    title: "4. Cookies and Similar Technologies",
    content: [
      "Nexaimer PDF Tools and services integrated into the website may use cookies, pixels, local storage, or similar technologies.",
      "These technologies may be used for essential website functionality, security, remembering preferences, analytics, and advertising where applicable.",
      "Third-party services may place or read cookies on your browser in accordance with their own privacy policies and settings.",
      "You can manage or block cookies through your browser settings. Blocking certain cookies may affect website functionality.",
    ],
  },
  {
    icon: Eye,
    title: "5. Advertising and Google AdSense",
    content: [
      "We may display advertisements through third-party advertising services, including Google AdSense.",
      "If Google AdSense or another advertising service is enabled, advertising partners may use cookies, web beacons, IP addresses, or similar technologies to display, measure, and improve advertisements.",
      "Depending on your location, consent choices, and available advertising settings, advertisements may be personalized or non-personalized. Personalized advertising may use information about your visits to this and other websites to provide advertisements that may be more relevant to your interests.",
      "Third-party advertising providers may process information according to their own privacy policies. Nexaimer does not control every data-processing activity performed by those providers.",
      "You can review and manage Google's advertising preferences through Google Ads Settings: https://adssettings.google.com/.",
      "For more information about how Google handles information from websites and apps that use its services, visit: https://policies.google.com/technologies/partner-sites.",
      "Where required by applicable law or advertising platform requirements, we will provide appropriate consent and privacy choices before relevant advertising technologies are used.",
    ],
  },
  {
    icon: Globe,
    title: "6. Analytics and Third-Party Services",
    content: [
      "We may use third-party services to host, secure, analyze, and improve the website.",
      "These services may include hosting infrastructure, analytics tools, advertising providers, and other technical services.",
      "Such providers may process technical or usage information under their own privacy policies and terms. We encourage visitors to review the policies of relevant third-party services.",
      "We will update this policy if our use of third-party services changes materially.",
    ],
  },
  {
    icon: Mail,
    title: "7. Contact Form and Communication",
    content: [
      "Our Contact page may open your device's default email application to prepare a message. If you send an email, your email provider will process the message and its contents.",
      "Information you voluntarily include in an email may be used to respond to your enquiry and provide support.",
      "Please do not send passwords, sensitive identity documents, or confidential PDF files through general enquiries.",
    ],
  },
  {
    icon: FileText,
    title: "8. Children's Privacy",
    content: [
      "Nexaimer PDF Tools is a general-purpose document utility website and is not specifically directed at children.",
      "We do not knowingly seek to collect personal information from children in violation of applicable laws.",
      "If you believe a child has provided personal information through a service associated with this website, please contact us so the matter can be reviewed.",
    ],
  },
  {
    icon: LockKeyhole,
    title: "9. Your Choices and Privacy Rights",
    content: [
      "You can choose which files to open with our tools and can stop using a tool at any time.",
      "You can manage cookies and browser permissions through your browser settings.",
      "You may be able to manage personalized advertising through the settings provided by advertising platforms, including Google Ads Settings.",
      "Depending on your location and applicable law, you may have rights to request access to, correction of, or deletion of personal information, or to object to or restrict certain processing.",
      "To make a privacy-related enquiry or request, contact us using the details provided below.",
    ],
  },
  {
    icon: Globe,
    title: "10. International Data Processing",
    content: [
      "Some hosting, analytics, security, and advertising providers may process information on servers located in countries other than your own.",
      "Where applicable, these providers are responsible for handling information in accordance with their contractual obligations, privacy policies, and applicable legal requirements.",
    ],
  },
  {
    icon: FileText,
    title: "11. Changes to This Privacy Policy",
    content: [
      "We may update this Privacy Policy when our tools, website features, third-party services, advertising practices, or legal requirements change.",
      "Any revised version will be published on this page with an updated effective date.",
      "We encourage visitors to review this page periodically.",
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
            Effective date: November 29, 2026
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
                  Our current PDF utilities are designed to process selected
                  documents in your browser rather than upload them to a
                  document-processing server operated by Nexaimer. Website
                  infrastructure and third-party services may separately
                  process technical information as described in this policy.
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
                      <p key={index} className="break-words">
                        {paragraph.startsWith("https://") ? (
                          <a
                            href={paragraph}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-all font-medium text-cyan-700 hover:underline"
                          >
                            {paragraph}
                          </a>
                        ) : paragraph.includes("https://adssettings.google.com/") ? (
                          <>
                            You can review and manage Google's advertising
                            preferences through{" "}
                            <a
                              href="https://adssettings.google.com/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-cyan-700 hover:underline"
                            >
                              Google Ads Settings
                            </a>
                            .
                          </>
                        ) : paragraph.includes(
                            "https://policies.google.com/technologies/partner-sites"
                          ) ? (
                          <>
                            For more information about how Google handles
                            information from websites and apps that use its
                            services, visit{" "}
                            <a
                              href="https://policies.google.com/technologies/partner-sites"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-cyan-700 hover:underline"
                            >
                              Google's Partner Sites Policy
                            </a>
                            .
                          </>
                        ) : (
                          paragraph
                        )}
                      </p>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold">12. Contact Us</h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              If you have questions about this Privacy Policy or how
              Nexaimer PDF Tools handles information, please contact us.
            </p>

            <a
              href="mailto:nexaimer91@gmail.com"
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
