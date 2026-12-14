import type { MetadataRoute } from "next";
import { getAllTenisSlugs } from "@/lib/tenis";
import { SITE_URL } from "@/lib/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const tenis = await getAllTenisSlugs();

  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...tenis.map((item) => ({
      url: `${SITE_URL}/tenis/${item.slug}`,
      lastModified: new Date(item.createdAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
