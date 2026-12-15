import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import { FloatingEnquiryButton } from "@/components/layout/FloatingEnquiryButton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SyllabusModal } from "@/components/modals/SyllabusModal";
import { SyllabusProvider } from "@/context/SyllabusContext";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Skylark Computer | Practical Programming & Software Training Since 2007",
  description:
    "Established in 2007 in Pradhikaran, Nigdi, Pune. 10,000+ students trained in C++, Java, Python BI, Web, Android, and MySQL CLI with mock interviews and domain internships.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#F9F8F5] font-sans text-[#334155]">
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
