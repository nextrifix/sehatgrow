import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Organic Growing Kits & Seeds - SehatGrow Pakistan",
  description:
    "Buy pathogen-free sprouting seeds, premium microgreen starter kits, and organic substrates online in Pakistan. Free delivery to Karachi, Lahore, and Islamabad.",
  alternates: {
    canonical: "https://sehatgrow.com/shop",
  },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
