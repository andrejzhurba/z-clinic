import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileStickyBar from "@/components/layout/MobileStickyBar";
import BookingModalProvider from "@/components/booking/BookingModalProvider";
import MetaPixelProvider from "@/components/analytics/MetaPixelProvider";
import AttributionCapture from "@/components/analytics/AttributionCapture";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://clinic-z.ua"),
  title: {
    default: "Z — відбілювання зубів преміум-класу в Києві | до 8 тонів за візит",
    template: "%s — клініки Z",
  },
  description:
    "Мережа клінік естетичної стоматології «Z». Відбілювання зубів без болю та шкоди для емалі: до 8 тонів за 60 хвилин, гарантія тону 12 місяців. 3 клініки в Києві. Запис онлайн зі знижкою −20%.",
  openGraph: {
    title: "Z — усмішка на 8 тонів світліше за один візит",
    description:
      "Преміальне відбілювання зубів у Києві. Без болю, безпечно для емалі, гарантія результату. Запишіться на безкоштовну консультацію.",
    url: "https://clinic-z.ua",
    siteName: "Клініки Z",
    locale: "uk_UA",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f8fafc",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">
        <MetaPixelProvider />
        <AttributionCapture />
        <BookingModalProvider>
          {/* pb-20 — место под липкой мобильной панелью (не перекрывает футер) */}
          <div className="flex min-h-dvh flex-col pb-[76px] md:pb-0">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <MobileStickyBar />
        </BookingModalProvider>
      </body>
    </html>
  );
}
