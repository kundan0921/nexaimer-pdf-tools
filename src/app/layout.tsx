
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";

export const metadata: Metadata = {
  title: {
    default: "Nexaimer PDF Tools - Free Online PDF Tools",
    template: "%s | Nexaimer PDF Tools",
  },
  description:
    "Free online PDF tools by Nexaimer. Merge, split, rotate and manage PDF files quickly and easily.",
  keywords: [
    "free PDF tools",
    "merge PDF",
    "split PDF",
    "rotate PDF",
    "Nexaimer PDF",
  ],
  metadataBase: new URL("https://tools.nexaimer.com"),
  verification: {
    google: "IZa30zma3D1FhTUqAKYKthnFRtKon2nuxuhYnKuKZQo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
