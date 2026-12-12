import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://warm-cup.danyatochka.ru"),
  title: "Тёплая чашка — кофейня",
  description:
    "Демонстрационный сайт кофейни: меню, галерея, бронирование столика.",
  openGraph: {
    title: "Тёплая чашка — кофейня",
    description:
      "Демонстрационный сайт кофейни: меню, галерея, бронирование столика.",
    url: "https://warm-cup.danyatochka.ru/",
    siteName: "Тёплая чашка",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1600,
        height: 1067,
        alt: "Чашка кофе с латте-артом на деревянном столе",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Тёплая чашка — кофейня",
    description:
      "Демонстрационный сайт кофейни: меню, галерея, бронирование столика.",
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${playfair.variable} antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-cream text-coffee font-sans">
        {children}
      </body>
    </html>
  );
}
