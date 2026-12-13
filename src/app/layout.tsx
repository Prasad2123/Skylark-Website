import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { FloatingEnquiryButton } from "@/components/layout/FloatingEnquiryButton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SyllabusModal } from "@/components/modals/SyllabusModal";
import { SyllabusProvider } from "@/context/SyllabusContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Skylark Computer | Industry-Ready Tech Training Since 2007",
  description:
    "Established in 2007 in Nigdi, Pune. 10,000+ students trained and placed in top MNCs with industry-exposed trainers, domain internships, and communication coaching.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${outfit.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-cream text-slate-body font-sans">
        <SyllabusProvider>
          <Navbar />
          <main className="flex-1 w-full min-w-0">{children}</main>
          <Footer />
          <FloatingEnquiryButton />
          <SyllabusModal />
        </SyllabusProvider>
      </body>
    </html>
  );
}
