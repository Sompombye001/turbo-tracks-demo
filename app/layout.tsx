import type { Metadata } from "next";
import { Bebas_Neue, Inter, Sora } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Turbo Tracks — The Gambia's First Go-Kart Experience",
  description:
    "Experience high-speed adrenaline at The Gambia's premier go-kart destination. Book your race today at Turbo Tracks.",
  keywords: [
    "go-kart Gambia",
    "Turbo Tracks",
    "karting Banjul",
    "go-kart racing Gambia",
  ],
  openGraph: {
    title: "Turbo Tracks — The Gambia's First Go-Kart Experience",
    description: "Born To Race. No Limits. Just Speed.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable} ${sora.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
