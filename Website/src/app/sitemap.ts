import { MetadataRoute } from "next";
import { MOCK_PLANTS } from "@/data/mockData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sehatgrow.com";

  // Base static routes
  const routes = ["", "/encyclopedia", "/shop", "/cart"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic plant encyclopedia routes for programmatic SEO
  const plantRoutes = MOCK_PLANTS.map((plant) => ({
    url: `${baseUrl}/encyclopedia/${plant.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...routes, ...plantRoutes];
}
