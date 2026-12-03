import type { NextConfig } from "next";
import { renamedProjects } from "./src/data/portfolio";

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
  ["/collections/office-projectors", "/collections/projector-screens-presentation-tools"],
  ["/collections/feature-on-homepage", "/"],
  ["/pages/refund-policy", "/pages/refund-return-policy"],
  ["/pages/smes-corporates", "/portfolio"],
  ["/pages/office-relocation-or-office-furniture-disposal-service", "/services#relocation"],
  ["/cart", "/quote"],
];

// Product, site and client images live in a Cloudflare R2 bucket. The r2.dev
// address is rate-limited and not meant for production, so the site serves them
// from its own domain at /media/*. The bucket already sends a one-year immutable
// cache header, which Vercel's CDN honours.
const R2_ORIGIN = "https://pub-0394e669f99a47be83c5487b3c89e601.r2.dev/s/1022051";

const nextConfig: NextConfig = {
  cacheComponents: true,
  async rewrites() {
    return [{ source: "/media/:path*", destination: `${R2_ORIGIN}/:path*` }];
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
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return moved.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
