import type { Metadata } from "next";
import Script from "next/script";
import { Quicksand, Public_Sans } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-head",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Orbis Digital Globals",
  description:
    "Isi ulang, tagihan, dan voucher game dengan total yang tampil sebelum bayar via QRIS.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${quicksand.variable} ${publicSans.variable}`}>
      <body>
        <link rel="preload" as="image" href="/hero/ob-orbit.webp" />
        {children}
        <Script src="/orbisdigitalglobals.js?v=4" strategy="afterInteractive" />
      </body>
    </html>
  );
}
