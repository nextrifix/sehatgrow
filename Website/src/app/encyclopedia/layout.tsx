import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plant Encyclopedia - SehatGrow Home Gardening Pakistan",
  description:
    "Explore our complete guide of plants, sprouts, microgreens, and medicinal herbs. Learn Urdu names, nutritional details, and Pakistani sowing calendars.",
  alternates: {
    canonical: "https://sehatgrow.com/encyclopedia",
  },
};

export default function EncyclopediaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
