
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete PDF Pages Online Free – Remove PDF Pages | Nexaimer",
  description:
    "Delete unwanted pages from PDF documents online for free. Select individual pages or page ranges and download your updated PDF directly in your browser.",
  keywords: [
    "delete PDF pages",
    "remove pages from PDF",
    "delete PDF pages online",
    "PDF page remover",
    "remove unwanted PDF pages",
    "Nexaimer PDF Tools",
  ],
  alternates: {
    canonical: "https://tools.nexaimer.com/delete-pdf-pages",
  },
  openGraph: {
    title: "Delete PDF Pages Online Free | Nexaimer PDF Tools",
    description:
      "Remove unwanted pages or selected page ranges from your PDF documents with our free online tool.",
    url: "https://tools.nexaimer.com/delete-pdf-pages",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function DeletePDFPagesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
