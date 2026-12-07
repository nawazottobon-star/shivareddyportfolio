import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vennam Sivarami Reddy | Ward 30 Corporator, Anantapur",
  description:
    "Official portfolio of Vennam Sivarami Reddy (Vennam Siva Reddy) — Ward 30 Corporator, Anantapur Municipal Corporation, former YSRCP State Joint Secretary, MCA graduate, and former Bengaluru & U.S. NRI IT leader (Dell, Wipro, GM Financial).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
