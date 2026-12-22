
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kingdom Solutions | Technology & Digital Transformation",
  description:
    "Kingdom Solutions delivers AI, custom software, IoT, automation, modernization, and digital growth services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
