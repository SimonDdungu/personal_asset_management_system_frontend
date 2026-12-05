import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Providers from "../providers/Providers";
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
  title: "Accretion AMS | Personal Asset Management System",
  description: "Accretion AMS is a personal asset management system that helps you record, manage, and track physical and financial assets, monitor liabilities, calculate net worth, and visualize your wealth with insightful financial analytics.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <meta name="apple-mobile-web-app-title" content="Accretion AMS" />
      <body className="min-h-full bg-gray-100">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
