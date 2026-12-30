import type { NextConfig } from "next";
import { renamedProjects } from "./src/data/portfolio";
import hiddenProducts from "./src/data/hidden-products.json";

// Old EasyStore URLs that changed. Product and collection URLs are unchanged.
const moved: [string, string][] = [
  ["/pages/contact-us", "/contact"],
  ["/store-locator", "/contact"],
  ["/pages/what-do-we-do", "/about"],
  ["/pages/our-awards", "/about"],
  ["/pages/our-portfolio", "/portfolio"],
  // Old portfolio slugs contained client names; they now point to anonymous slugs.
  ...Object.entries(renamedProjects).flatMap(([o, n]): [string, string][] => [
    [`/pages/${o}`, `/portfolio/${n}`],
    [`/portfolio/${o}`, `/portfolio/${n}`],
  ]),
  ["/pages/design-plan", "/services#planning"],
  ["/pages/office-furniture-supply", "/services#planning"],
  ["/pages/one-stop-office-renovation-services", "/services#renovation"],
  ["/pages/office-furniture-rental-services", "/services#rental"],
  ["/pages/office-furniture-repair", "/services#repair"],
  ["/pages/safe-box-relocation-service", "/services#safes"],
  [
    "/products/office-furniture-disposal-relocation-service",
    "/services#relocation",
  ],
  ["/legal/refund-policy", "/pages/refund-return-policy"],
  ["/pages/terms-of-service", "/pages/refund-return-policy"],
  // Duplicate listings removed; old URLs point at the kept copy.
  [
    "/products/steel-mobile-book-trolley-for-library-school",
    "/products/steel-mobile-book-trolley-for-library-school-1",
  ],
  [
    "/collections/:c/products/steel-mobile-book-trolley-for-library-school",
    "/products/steel-mobile-book-trolley-for-library-school-1",
  ],
  [
    "/products/mobile-book-trolley-for-library-school-1",
    "/products/mobile-book-trolley-for-library-school",
  ],
  [
    "/collections/:c/products/mobile-book-trolley-for-library-school-1",
    "/products/mobile-book-trolley-for-library-school",
  ],
  // Product whose old store slug was just "v".
  ["/products/v", "/products/io2-wooden-low-back-office-chair-1"],
  ["/collections/:c/products/v", "/products/io2-wooden-low-back-office-chair-1"],
  // Old products and pages that were renamed or dropped in the rebuild.
  ["/products/espress-high-back-office-chair-1", "/products/espress-high-back-office-chair"],
  ["/products/galla-high-back-office-chair-k-", "/products/galla2-high-back-office-chair-k-"],
  ["/products/4-seater-workstation-with-acrylic-partition-g-", "/products/4-seater-workstation-with-fabric-partition-g-"],
  ["/collections/cafe-banquet-chairs-malaysia", "/collections/cafe-banquet-chairs"],
  ["/collections/office-projectors", "/collections/projector-screens"],
  // Projector screens and lecterns/rostrums were one collection; now two, both under Office Essentials.
  ["/collections/projector-screens-presentation-tools", "/collections/projector-screens"],
  ["/collections/feature-on-homepage", "/"],
  ["/pages/refund-policy", "/pages/refund-return-policy"],
  ["/pages/smes-corporates", "/portfolio"],
  ["/pages/office-relocation-or-office-furniture-disposal-service", "/services#relocation"],
  ["/cart", "/quote"],
];

// Product, site and client images live in a Cloudflare R2 bucket and are served
// by the supreme-media Worker (see cloudflare/media-worker), so they never pass
// through Vercel and don't count against its CDN request limits.
const MEDIA_HOST = "supreme-media.nicholas-495.workers.dev";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: MEDIA_HOST }],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
      // Hidden products may come back, so their old links redirect temporarily.
      ...hiddenProducts.flatMap((slug) =>
        [`/products/${slug}`, `/collections/:c/products/${slug}`].map((source) => ({
          source,
          destination: "/collections/office-work-chairs-malaysia",
          permanent: false,
        })),
      ),
    ];
  },
};

export default nextConfig;
