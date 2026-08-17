import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SehatGrow - Discover, Grow, and Shop Organic in Pakistan",
  description:
    "Pakistan's largest platform for home gardening, microgreens, sprouts, organic foods, and sustainable agriculture.",
  keywords: [
    "home gardening Pakistan",
    "microgreens Karachi Lahore Islamabad",
    "organic food",
    "hydroponics Pakistan",
    "medicinal plants",
    "sprouts",
    "grow kits",
  ],
  openGraph: {
    title: "SehatGrow - Home Gardening & Sustainable Food Pakistan",
    description: "Discover the joy of growing your own nutrient-dense microgreens, sprouts, and organic vegetables at home.",
    url: "https://sehatgrow.com",
    siteName: "SehatGrow",
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SehatGrow - Grow Your Own Organic Food",
    description: "Discover, grow, cook, and buy organic and nutrient-dense foods in Pakistan.",
  },
  alternates: {
    canonical: "https://sehatgrow.com",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] font-sans">
        <ThemeProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
