import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = ["/", "/shop/", "/collections/", "/new-arrivals/", "/about/", "/contact/"].map((path) => ({
    url: absoluteUrl(path),
    lastModified,
    priority: path === "/" ? 1 : 0.8,
  }));

  const collections = categories.map((category) => ({
    url: absoluteUrl(`/collections/${category.slug}/`),
    lastModified,
    priority: 0.8,
  }));

  // Sample listings are noindex, so they are left out of the sitemap too.
  const realProducts = products
    .filter((product) => !product.isSample)
    .map((product) => ({ url: absoluteUrl(`/products/${product.slug}/`), lastModified, priority: 0.6 }));

  return [...pages, ...collections, ...realProducts];
}
