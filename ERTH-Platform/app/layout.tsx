import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "ERTH | إرث", template: "%s | ERTH" },
  description: "إرث مبادرة شبابية مستقلة تؤمن بالتعلّم والمبادرة وصناعة الأثر.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "ERTH | إرث",
    description: "نبني اليوم ما سيترك أثرًا غدًا.",
    type: "website",
    locale: "ar_SA"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <div className="ambient ambient-one" /><div className="ambient ambient-two" />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
