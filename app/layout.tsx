import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tally Prime TDL - Complete Guide & Reference",
  description: "Comprehensive guide to Tally Definition Language (TDL) for Tally Prime customization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
