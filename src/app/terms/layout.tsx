
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions – Nexaimer PDF Tools",
  description:
    "Read the Terms and Conditions for using Nexaimer PDF Tools, including permitted usage, user responsibilities, service limitations and disclaimers.",
  alternates: {
    canonical: "https://tools.nexaimer.com/terms",
  },
  openGraph: {
    title: "Terms and Conditions | Nexaimer PDF Tools",
    description:
      "Review the terms and conditions governing your use of Nexaimer PDF Tools.",
    url: "https://tools.nexaimer.com/terms",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function TermsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
