/** Yuan Jose - Edited The Layout Component + Applied fonts **/
/** Lea - Added local fonts in repository + Changed title and description **/

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const aptos = localFont({
  src: [
    { path: "../fonts/Aptos.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Aptos-Italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/Aptos-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/Aptos-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-aptos",
});

const visbyBold = localFont({
  src: [
    { path: "../fonts/VisbyCF-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/VisbyCF-DemiBold.otf", weight: "600", style: "normal" },
  ],
  variable: "--font-visby-bold",
});

export const metadata: Metadata = {
  title: "Pantry Inventory",
  description: "Wellevate Pantry Inventory Management System",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className={`${aptos.className} ${aptos.variable} ${visbyBold.variable} font-bold antialiased min-h-full flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
