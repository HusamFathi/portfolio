import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { yearsShipping } from "@/data/profile";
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
  title: "Husam Fathi ALQidray — Full-Stack Software Engineer",
  description:
    `Full-Stack Software Engineer building Flutter apps, real-time Django backends and AI automation. ${yearsShipping} years shipping production software.`,
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#top"
          className="sr-only z-[60] rounded-[4px] bg-fg px-3 py-2 text-sm text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
