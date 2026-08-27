import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aniket Parihar | Senior Product Manager",
  description:
    "I find the opportunity and ship it. Senior PM and ex-founder. 10+ years, 45M+ users, €2.5M+ revenue, 8+ products shipped. Berlin.",
  openGraph: {
    title: "Aniket Parihar | Senior Product Manager",
    description:
      "I find the opportunity and ship it. Senior PM and ex-founder. 45M+ users, €2.5M+ revenue. Berlin.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
