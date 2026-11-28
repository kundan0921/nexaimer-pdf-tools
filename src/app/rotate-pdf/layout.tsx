
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rotate PDF Online Free – Rotate PDF Pages | Nexaimer",
  description:
    "Rotate PDF pages online for free. Rotate individual pages or entire PDF documents by 90, 180 or 270 degrees directly in your browser with Nexaimer PDF Tools.",
  keywords: [
    "rotate PDF",
    "rotate PDF pages",
    "rotate PDF online free",
    "change PDF orientation",
    "PDF page rotation",
    "Nexaimer PDF Tools",
  ],
  alternates: {
    canonical: "https://tools.nexaimer.com/rotate-pdf",
  },
  openGraph: {
    title: "Rotate PDF Online Free | Nexaimer PDF Tools",
    description:
      "Rotate PDF pages by 90, 180 or 270 degrees with our free online PDF tool.",
    url: "https://tools.nexaimer.com/rotate-pdf",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function RotatePDFLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
