
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy – Nexaimer PDF Tools",
  description:
    "Read the Nexaimer PDF Tools Privacy Policy to understand how our website handles user information, uploaded files, cookies and privacy.",
  alternates: {
    canonical: "https://tools.nexaimer.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Nexaimer PDF Tools",
    description:
      "Learn about privacy, data handling and user information when using Nexaimer PDF Tools.",
    url: "https://tools.nexaimer.com/privacy-policy",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function PrivacyPolicyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
