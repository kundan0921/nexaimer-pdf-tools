
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Split PDF Online Free – Extract PDF Pages | Nexaimer",
  description:
    "Split PDF files online for free. Extract the pages you need from a PDF document and download a new PDF directly in your browser using Nexaimer PDF Tools.",
  keywords: [
    "split PDF",
    "split PDF online",
    "extract PDF pages",
    "PDF page extractor",
    "free PDF splitter",
    "Nexaimer PDF Tools",
  ],
  alternates: {
    canonical: "https://tools.nexaimer.com/split-pdf",
  },
  openGraph: {
    title: "Split PDF Online Free | Nexaimer PDF Tools",
    description:
      "Extract selected pages from your PDF and create a new PDF document online for free.",
    url: "https://tools.nexaimer.com/split-pdf",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function SplitPDFLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
