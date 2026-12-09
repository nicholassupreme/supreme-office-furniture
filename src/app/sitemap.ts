import type { MetadataRoute } from "next";
import { allProducts } from "@/lib/catalog";
import { taxonomy } from "@/lib/taxonomy";
import { contentUpdated, site } from "@/lib/site";
import { projects } from "@/data/portfolio";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/collections/all", "/services", ...services.map((s) => `/services/${s.slug}`), "/workstations/build", "/about", "/contact", "/partners", "/portfolio", "/blogs/news", ...projects.map((p) => `/portfolio/${p.slug}`)];
  const cols = taxonomy.flatMap((d) => [d.slug, ...d.subs.map(([s]) => s)]).map((s) => `/collections/${s}`);
  const lastModified = new Date(contentUpdated);
  return [
    ...pages.map((p) => ({ url: site.url + p, lastModified })),
    ...blogPosts.map((b) => ({ url: `${site.url}/blogs/news/${b.slug}`, lastModified: new Date(b.date) })),
    ...cols.map((p) => ({ url: site.url + p, lastModified })),
    ...allProducts().map((p) => ({ url: `${site.url}/products/${p.slug}`, lastModified })),
  ];
}
