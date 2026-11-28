import { MetadataRoute } from "next";
import { services } from "@/content/services";
import { flagshipProducts } from "@/content/products";
import { projects } from "@/content/projects";
import { blogPosts } from "@/content/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://codekap.in";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/products",
    "/portfolio",
    "/pricing",
    "/press",
    "/resources",
    "/careers",
    "/contact",
    "/analyzer",
    "/privacy",
    "/terms",
    "/refund"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const productRoutes = flagshipProducts.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/resources/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...productRoutes, ...projectRoutes, ...blogRoutes];
}
