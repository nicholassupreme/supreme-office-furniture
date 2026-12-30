import "server-only";
import catalogJson from "@/data/catalog.json";
import hiddenSlugs from "@/data/hidden-products.json";
import { taxonomy, type Dept } from "@/lib/taxonomy";
import { cardExtras, type CardExtras } from "@/lib/card-extras";

export type Variant = { opts: Record<string, string>; price: number | null; image?: string | null };
export type Product = {
  slug: string;
  name: string;
  dept: string;
  subs: string[];
  price: number | null;
  priceMax: number | null;
  images: string[];
  options: string[];
  variants: Variant[];
  /** Optional colour dots for option values (value -> hex) */
  swatches?: Record<string, string>;
  html: string;
  summary: string;
  made_to_order: boolean;
  featured: boolean;
};
/** What listing pages send to the browser */
export type Card = Pick<Product, "slug" | "name" | "dept" | "subs" | "price" | "priceMax"> & { image: string | null } & CardExtras;

/** Products listed in hidden-products.json keep their data but are left off the site. Remove a slug to bring it back. */
const hidden = new Set<string>(hiddenSlugs);
const catalog = (catalogJson as Product[]).filter((p) => !hidden.has(p.slug));
const bySlug = new Map(catalog.map((p) => [p.slug, p]));

export const allProducts = () => catalog;

/** The price the product page shows on first load (first variant). Google requires feed and markup to match it. */
export const defaultPrice = (p: Product): number | null => (p.variants.length ? (p.variants[0].price ?? null) : p.price);
/** The site states "All items are made to order", so every product is a backorder (never claim stock the page denies). */
export const availabilityOf = (_p: Product): "backorder" => "backorder";
// On Vercel, slugs with accents or symbols (e.g. "café", "120°") reach the page percent-encoded.
const safeDecode = (s: string) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};
export const getProduct = (slug: string) => bySlug.get(slug) ?? bySlug.get(safeDecode(slug)) ?? bySlug.get(safeDecode(slug).normalize("NFC"));
export const toCard = (p: Product): Card => ({
  slug: p.slug, name: p.name, dept: p.dept, subs: p.subs, price: p.price, priceMax: p.priceMax, image: p.images[0] ?? null,
  ...cardExtras(p),
});
export const deptCount = (slug: string) => catalog.filter((p) => p.dept === slug).length;
export const subCount = (slug: string) => catalog.filter((p) => p.subs.includes(slug)).length;

export type Collection =
  | { kind: "all"; slug: "all"; name: string; blurb: string }
  | { kind: "dept"; slug: string; name: string; blurb: string; dept: Dept }
  | { kind: "sub"; slug: string; name: string; blurb: string; dept: Dept };

export function getCollection(slug: string): Collection | undefined {
  if (slug === "all") return { kind: "all", slug: "all", name: "All Products", blurb: "Every product in our catalogue." };
  for (const d of taxonomy) {
    if (d.slug === slug) return { kind: "dept", slug, name: d.name, blurb: d.blurb, dept: d };
    const s = d.subs.find(([s]) => s === slug);
    if (s) return { kind: "sub", slug, name: s[1], blurb: d.blurb, dept: d };
  }
}

export function collectionProducts(c: Collection): Product[] {
  if (c.kind === "all") return catalog;
  if (c.kind === "dept") return catalog.filter((p) => p.dept === c.slug);
  return catalog.filter((p) => p.subs.includes(c.slug));
}

export function related(p: Product, n = 8): Product[] {
  const key = p.subs[0];
  const pool = catalog.filter((q) => q.slug !== p.slug && (key ? q.subs.includes(key) : q.dept === p.dept));
  const i = Math.max(0, pool.findIndex((q) => q.name > p.name));
  return [...pool.slice(i), ...pool.slice(0, i)].slice(0, n);
}

/** A representative product image for a collection (first product that has one). */
export function coverImage(slug: string): string | null {
  const c = getCollection(slug);
  if (!c) return null;
  return collectionProducts(c).find((p) => p.images[0])?.images[0] ?? null;
}

/**
 * Star product for every department and sub-category, shown in the menu dropdowns.
 * Prefers products the old store featured on its homepage, then the store's own order.
 * Pin a specific product for a slot in STAR_OVERRIDES (slug of collection -> product slug).
 */
const STAR_OVERRIDES: Record<string, string> = {};

export function menuStars(): Record<string, Card> {
  const out: Record<string, Card> = {};
  const pick = (list: Product[]) => {
    const ok = list.filter((p) => p.images[0] && p.price);
    return ok.find((p) => p.featured) ?? ok[0];
  };
  for (const d of taxonomy) {
    const slots = [d.slug, ...d.subs.map(([s]) => s)];
    for (const slug of slots) {
      const c = getCollection(slug)!;
      const pinned = STAR_OVERRIDES[slug] && getProduct(STAR_OVERRIDES[slug]);
      const p = pinned || pick(collectionProducts(c));
      if (p) out[slug] = toCard(p);
    }
  }
  return out;
}

/** Phone booths shown in the "Phone Booths" dropdown, in this order. */
const MENU_BOOTHS: [string, string, string][] = [
  ["ace-uno-modern-spacious-1-seater-acoustic-phone-pod-booth", "Ace Uno", "1 seater"],
  ["ace-plus-office-pod-phone-booth-silent-acoustic-pod-for-1-seater-kindly-contact-us-before-ordering-", "Ace Plus", "1 seater"],
  ["ace-flex-spacious-single-seater-kindly-contact-us-before-ordering", "Ace Flex", "Spacious 1 seater"],
  ["ace-meet-office-pod-office-phone-booth-for-2-4-seater-kindly-contact-us-before-order-", "Ace Meet", "2–4 seater"],
];

export type MenuBooth = { slug: string; name: string; tag: string; price: number | null; image: string | null };

/** Menu photo overrides (e.g. show a furnished pod instead of the empty one). */
const MENU_IMAGE: Record<string, string> = {
  "ace-meet-office-pod-office-phone-booth-for-2-4-seater-kindly-contact-us-before-order-": "/ace/meet-menu.webp",
};

export function menuBooths(): MenuBooth[] {
  return MENU_BOOTHS.flatMap(([slug, name, tag]) => {
    const p = getProduct(slug);
    return p ? [{ slug, name, tag, price: p.price, image: MENU_IMAGE[slug] ?? p.images[0] ?? null }] : [];
  });
}
