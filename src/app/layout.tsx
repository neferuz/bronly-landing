import type { Metadata } from "next";
import { Wix_Madefor_Display, Wix_Madefor_Text } from "next/font/google";
import "./globals.css";

/* One family, two optical sizes: Display sets the headlines, Text does the rest. */
const display = Wix_Madefor_Display({
  subsets: ["cyrillic", "latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const text = Wix_Madefor_Text({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL('https://bronly.uz'),
  title: {
    default: "Bronly — Онлайн-запись и CRM через Telegram",
    template: "%s | Bronly"
  },
  description: "Автоматизируйте запись клиентов с Bronly. Онлайн-запись, CRM и рассылки в одном Telegram mini app для салонов красоты, барбершопов, клиник и студий.",
  keywords: [
    "онлайн-запись", "CRM", "Telegram бот", "запись клиентов", 
    "crm для салона", "crm для барбершопа", "альтернатива yclients", 
    "альтернатива altegio", "bronly", "телеграм бот для записи"
  ],
  authors: [{ name: "Bronly Team" }],
  creator: "Bronly",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://bronly.uz",
    title: "Bronly — Онлайн-запись и CRM через Telegram",
    description: "Автоматизируйте запись клиентов с Bronly. Онлайн-запись, CRM и рассылки в одном Telegram mini app.",
    siteName: "Bronly",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bronly - CRM в Telegram",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bronly — Онлайн-запись и CRM через Telegram",
    description: "Автоматизируйте запись клиентов с Bronly. Онлайн-запись, CRM и рассылки в одном Telegram mini app.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/b-orange.svg',
    shortcut: '/b-orange.svg',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${display.variable} ${text.variable}`}>
      {/* Lenis smooth scroll is off for now: it made scrolling feel heavy.
          Re-enable by wrapping children in <SmoothScroll> once the design lands. */}
      <body>{children}</body>
    </html>
  );
}
