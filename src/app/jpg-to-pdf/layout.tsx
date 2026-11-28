
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JPG to PDF Online Free – Convert Images to PDF | Nexaimer",
  description:
    "Convert multiple JPG and JPEG images into a single PDF document online for free. Arrange images, choose page size and orientation, and download your PDF using Nexaimer PDF Tools.",
  keywords: [
    "JPG to PDF",
    "convert JPG to PDF",
    "images to PDF",
    "JPEG to PDF converter",
    "JPG to PDF online free",
    "Nexaimer PDF Tools",
  ],
  alternates: {
    canonical: "https://tools.nexaimer.com/jpg-to-pdf",
  },
  openGraph: {
    title: "JPG to PDF Online Free | Nexaimer PDF Tools",
    description:
      "Turn multiple JPG images into one PDF document with our free online converter.",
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
  return <>{children}</>;
}
