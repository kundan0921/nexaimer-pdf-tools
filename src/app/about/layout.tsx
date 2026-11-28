
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Nexaimer PDF Tools – Free Online PDF Utilities",
  description:
    "Learn about Nexaimer PDF Tools, a collection of simple and accessible online tools to merge, split, compress, rotate and manage PDF documents.",
  alternates: {
    canonical: "https://tools.nexaimer.com/about",
  },
  openGraph: {
    title: "About Nexaimer PDF Tools",
    description:
      "Discover Nexaimer PDF Tools and our goal of making everyday PDF tasks simple and accessible.",
    url: "https://tools.nexaimer.com/about",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
