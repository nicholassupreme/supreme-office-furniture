import "server-only";
import type { Product } from "@/lib/catalog";
import { defaultPrice } from "@/lib/catalog";
import { cleanName } from "@/components/product-card";
import { isMadeInMalaysia } from "@/components/made-in-malaysia";
import { getPodContent } from "@/data/pods";
import { podDept, rm, site } from "@/lib/site";

/** Brand named in Product schema (Google uses it for "Richman safe", "Ace pod" style searches). */
export function brandOf(p: Pick<Product, "slug" | "name" | "subs" | "dept">): string {
  if (p.subs.includes("richman-safes-series")) return "Richman";
  if (p.subs.includes("moem-safe-series")) return "MOEM";
  if (p.subs.includes("chubbsafes-series")) return "Chubbsafes";
  if (p.slug.startsWith("ace-")) return "Ace";
  if (p.slug.startsWith("satu-office-pod")) return "SATU";
  if (p.slug.startsWith("quattro-office-pod")) return "Quattro";
  return "Supreme Office";
}

const BAD_SUMMARY = /^\s*(whatsapp|size\b|dimension|call us|please|kindly|[^a-z0-9])/i;

/** A summary is usable as a search snippet only if it reads like a sentence, not a spec dump or a "WhatsApp us" line. */
const usable = (s: string) => s.length >= 60 && !BAD_SUMMARY.test(s) && !/whatsapp us/i.test(s);

/** Cut at a word boundary so the snippet never ends mid-word. */
export function trimTo(s: string, max = 155): string {
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\-–\s]+$/, "") + "…";
}

const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");

/** Meta description for a product page. Every product gets a unique, readable one with price and location. */
export function productDescription(p: Product): string {
  const name = cleanName(p.name);
  const price = defaultPrice(p);
  const from = price != null ? ` From ${rm(price)}.` : "";

  const pod = getPodContent(p.slug);
  if (pod) {
    const seats = pod.seats.toLowerCase().includes("person") || pod.seats.toLowerCase().includes("people") ? pod.seats : pod.seatLabel;
    const my = isMadeInMalaysia(p.slug) ? " Made in Malaysia." : "";
    const layout = pod.layoutLabel ? ` ${pod.layoutLabel} layout.` : "";
    return trimTo(`${name} for ${seats}.${layout} ${pod.tagline}${from}${my} Klang Valley delivery and installation.`);
  }

  if (p.dept === "security-safe-box") {
    const fire = /\b2\s*hours?\b/i.test(plain(p.html)) ? " Up to 2-hour fire resistance." : "";
    return trimTo(`${name}.${fire}${from} Supplied by Supreme Office Furniture, Klang, with delivery and installation in Klang Valley.`);
  }

  if (usable(p.summary)) return trimTo(p.summary);
  return trimTo(`${name} from Supreme Office Furniture, Klang.${from} Quotation via WhatsApp, delivery in Klang Valley.`);
}

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: site.url + it.path })),
});

export const jsonLdString = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");

export const isPodProduct = (p: Pick<Product, "dept">) => p.dept === podDept;
