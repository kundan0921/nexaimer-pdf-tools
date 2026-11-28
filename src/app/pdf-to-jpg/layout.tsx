
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF to JPG Online Free – Convert PDF to Images | Nexaimer",
  description:
    "Convert PDF pages into high-quality JPG images online for free. Preview pages and download individual images or all pages in a ZIP file using Nexaimer PDF Tools.",
  keywords: [
    "PDF to JPG",
    "convert PDF to JPG",
    "PDF to image converter",
    "PDF to JPG online free",
    "convert PDF pages to images",
    "Nexaimer PDF Tools",
  ],
  alternates: {
    canonical: "https://tools.nexaimer.com/pdf-to-jpg",
  },
  openGraph: {
    title: "PDF to JPG Online Free | Nexaimer PDF Tools",
    description:
      "Convert PDF pages into JPG images and download them individually or as a ZIP file.",
    url: "https://tools.nexaimer.com/pdf-to-jpg",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function PDFToJPGLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
