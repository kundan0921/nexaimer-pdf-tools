
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compress PDF Online Free – Reduce PDF File Size | Nexaimer",
  description:
    "Compress PDF files online for free and reduce their file size. Optimize PDF documents directly in your browser with Nexaimer PDF Tools.",
  keywords: [
    "compress PDF",
    "reduce PDF file size",
    "PDF compressor online",
    "compress PDF online free",
    "optimize PDF",
    "Nexaimer PDF Tools",
  ],
  alternates: {
    canonical: "https://tools.nexaimer.com/compress-pdf",
  },
  openGraph: {
    title: "Compress PDF Online Free | Nexaimer PDF Tools",
    description:
      "Reduce PDF file size with our free online PDF compression tool.",
    url: "https://tools.nexaimer.com/compress-pdf",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function CompressPDFLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
