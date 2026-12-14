
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JPG to PDF Converter Online Free - Nexaimer",
  description:
    "Convert JPG to PDF online for free. Combine up to 50 JPG images into one PDF, rearrange pages, choose A4 or landscape, and download securely.",
  keywords: [
    "JPG to PDF",
    "convert JPG to PDF",
    "JPEG to PDF converter",
    "images to PDF",
    "free JPG to PDF converter",
    "multiple JPG to PDF",
  ],
  alternates: {
    canonical: "https://tools.nexaimer.com/jpg-to-pdf",
  },
  openGraph: {
    title: "JPG to PDF Converter Online Free - Nexaimer",
    description:
      "Combine multiple JPG images into one PDF for free with Nexaimer.",
    url: "https://tools.nexaimer.com/jpg-to-pdf",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function JPGToPDFLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
