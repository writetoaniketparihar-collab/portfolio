import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Aniket Parihar | Senior Product Manager",
  description:
    "Senior Product Manager with 10+ years in tech. Shipped 8+ products impacting 45M+ users at Zalando, Paytm, and seed-stage startups. €2.5M+ revenue uplift. Berlin-based.",
  openGraph: {
    title: "Aniket Parihar | Senior Product Manager",
    description:
      "Senior Product Manager who ships. 10+ years, 45M+ users, €2.5M+ revenue. Berlin.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
