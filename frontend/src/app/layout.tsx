import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Inter } from "next/font/google"; // Added Inter import
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/components/AuthProvider"; // Added AuthProvider import

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Added Inter font definition, assuming it's needed for the body class change
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Navitron Logistics | Reliable Global Cargo Solutions",
  description: "Professional cargo and logistics services worldwide. Fast, secure, and reliable shipping solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}> {/* Changed body class to inter.className and removed Geist variables */}
        <AuthProvider>
          <Navbar />
          {/* The original <main> tag was removed as per the provided Code Edit */}
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
