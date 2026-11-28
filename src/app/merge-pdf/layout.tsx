
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merge PDF Online Free – Combine PDF Files | Nexaimer",
  description:
    "Merge multiple PDF files into one document online for free. Upload, reorder and combine PDF documents directly in your browser with Nexaimer PDF Tools.",
  keywords: [
    "merge PDF",
    "combine PDF files",
    "merge PDF online free",
    "join PDF files",
    "PDF merger",
    "Nexaimer PDF Tools",
  ],
  alternates: {
    canonical: "https://tools.nexaimer.com/merge-pdf",
  },
  openGraph: {
    title: "Merge PDF Online Free | Nexaimer PDF Tools",
    description:
      "Combine multiple PDF documents into one file with our free online PDF merger.",
    url: "https://tools.nexaimer.com/merge-pdf",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function MergePDFLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
