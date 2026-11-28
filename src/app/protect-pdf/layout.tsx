
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Protect PDF Online Free – Add Password to PDF | Nexaimer",
  description:
    "Protect PDF files with password encryption online. Set an opening password and configure printing, copying and editing permissions using Nexaimer PDF Tools.",
  keywords: [
    "protect PDF",
    "password protect PDF",
    "add password to PDF",
    "encrypt PDF online",
    "secure PDF file",
    "PDF password protection",
    "Nexaimer PDF Tools",
  ],
  alternates: {
    canonical: "https://tools.nexaimer.com/protect-pdf",
  },
  openGraph: {
    title: "Protect PDF Online Free | Nexaimer PDF Tools",
    description:
      "Encrypt your PDF with a password and configure document permissions using our online PDF protection tool.",
    url: "https://tools.nexaimer.com/protect-pdf",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function ProtectPDFLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
