import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { serviceAreaLocations, serviceAreaRegions } from "@/data/serviceAreas";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bostonhoodandduct.com";
  const lastModified = new Date();

  const blogUrls: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));
  const serviceAreaUrls: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/service-areas/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...serviceAreaRegions.map((region) => ({
      url: `${baseUrl}/service-areas/${region.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...serviceAreaLocations.map((location) => ({
      url: `${baseUrl}/service-areas/${location.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: location.phase === 1 ? 0.7 : 0.6,
    })),
  ];

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/kitchen-hood-cleaning/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/air-duct-cleaning/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/who-we-serve/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...blogUrls,
    ...serviceAreaUrls,
  ];
}
