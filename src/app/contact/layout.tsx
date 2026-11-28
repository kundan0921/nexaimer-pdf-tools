
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Nexaimer PDF Tools – Get in Touch",
  description:
    "Contact the Nexaimer team for questions, feedback, support or business enquiries about our free online PDF tools.",
  alternates: {
    canonical: "https://tools.nexaimer.com/contact",
  },
  openGraph: {
    title: "Contact Nexaimer PDF Tools",
    description:
      "Get in touch with Nexaimer for support, feedback and business enquiries.",
    url: "https://tools.nexaimer.com/contact",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
