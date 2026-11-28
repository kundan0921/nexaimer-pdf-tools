
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer – Nexaimer PDF Tools",
  description:
    "Read the Nexaimer PDF Tools Disclaimer covering tool accuracy, service availability, document processing and limitations of use.",
  alternates: {
    canonical: "https://tools.nexaimer.com/disclaimer",
  },
  openGraph: {
    title: "Disclaimer | Nexaimer PDF Tools",
    description:
      "Understand the limitations and responsibilities associated with using Nexaimer PDF Tools.",
    url: "https://tools.nexaimer.com/disclaimer",
    siteName: "Nexaimer PDF Tools",
    type: "website",
  },
};

export default function DisclaimerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
