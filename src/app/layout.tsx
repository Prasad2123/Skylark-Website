import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { FloatingEnquiryButton } from "@/components/layout/FloatingEnquiryButton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SyllabusModal } from "@/components/modals/SyllabusModal";
import { SyllabusProvider } from "@/context/SyllabusContext";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains-mono",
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
      className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#F8F7F4] font-sans text-[#3D4B63]">
        <SyllabusProvider>
          <Navbar />
          <main className="w-full min-w-0 flex-1">{children}</main>
          <Footer />
          <FloatingEnquiryButton />
          <SyllabusModal />
        </SyllabusProvider>
      </body>
    </html>
  );
}
