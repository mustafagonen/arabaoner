import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ArabaOner.com - Hayalinizdeki Arabayı Bulun",
  description: "Bütçenize ve ihtiyaçlarınıza en uygun aracı saniyeler içinde bulun. Yapay zeka destekli araba öneri sistemi.",
  keywords: "araba önerisi, araba karşılaştırma, araba seçimi, bütçeye uygun araba, en iyi araba",
  openGraph: {
    title: "ArabaOner.com - Hayalinizdeki Arabayı Bulun",
    description: "Bütçenize ve ihtiyaçlarınıza en uygun aracı saniyeler içinde bulun.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
