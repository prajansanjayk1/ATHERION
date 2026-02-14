import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Atherion Technologies | High-Performance Web & Digital Solutions",
  description: "Atherion Technologies delivers lightning-fast websites, custom software, and digital growth strategies. Based in Chennai, serving the globe.",
  keywords: ["Web Development", "Software Company Chennai", "Digital Marketing", "SEO Services", "Next.js Developers", "Atherion Technologies"],
  authors: [{ name: "Atherion Technologies" }],
  openGraph: {
    title: "Atherion Technologies | High-Performance Web & Digital Solutions",
    description: "Transforming businesses with cutting-edge digital solutions. Web, Mobile, and Growth.",    type: "website",
    locale: "en_US",
    siteName: "Atherion Technologies",
  },
  metadataBase: new URL('https://atherion.vercel.app'),
  alternates: {
    canonical: '/',
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThreeBackground from "@/components/ThreeBackground";
import AuroraBackground from "@/components/AuroraBackground";
import JsonLd from "@/components/JsonLd";

import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        <CustomCursor />
        {/* <ThreeBackground /> */}
        <AuroraBackground />
        <JsonLd />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
