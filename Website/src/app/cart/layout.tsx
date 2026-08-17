import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Shopping Cart - SehatGrow Pakistan",
  description:
    "Review your organic seeds, equipment, and garden kits. Secure checkout with Cash on Delivery and Bank Transfer in Pakistan.",
  alternates: {
    canonical: "https://sehatgrow.com/cart",
  },
};

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
