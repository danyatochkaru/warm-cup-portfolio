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
  title: "Тёплая чашка — кофейня",
  description:
    "Демонстрационный сайт кофейни: меню, галерея, бронирование столика.",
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
