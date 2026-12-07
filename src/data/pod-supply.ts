import type { SupplyPhoto } from "@/components/pod-supply-gallery";

/**
 * Past-supply photos, keyed by the exact product slug. A product only ever shows its own photos;
 * a product with no entry here shows no gallery. To add photos for another pod, add its slug below.
 */
export const podSupply: Record<string, { portrait?: boolean; photos: SupplyPhoto[] }> = {
  "ace-uno-modern-spacious-1-seater-acoustic-phone-pod-booth": {
    portrait: true,
    photos: Array.from({ length: 12 }, (_, i) => ({
      src: `/supply/ace-uno/${String(i + 1).padStart(2, "0")}.webp`,
      slug: "ace-uno",
      caption: "Ace Uno installed at a client office",
    })),
  },
  "ace-plus-office-pod-phone-booth-silent-acoustic-pod-for-1-seater-kindly-contact-us-before-ordering-": {
    portrait: true,
    photos: Array.from({ length: 7 }, (_, i) => ({
      src: `/supply/ace-plus/${String(i + 1).padStart(2, "0")}.webp`,
      slug: "ace-plus",
      caption: "Ace Plus installed at a client office",
    })),
  },
  "ace-meet-office-pod-office-phone-booth-for-2-4-seater-kindly-contact-us-before-order-": {
    portrait: true,
    photos: Array.from({ length: 16 }, (_, i) => ({
      src: `/supply/ace-meet/${String(i + 1).padStart(2, "0")}.webp`,
      slug: "ace-meet",
      caption: "Ace Meet installed at a client office",
    })),
  },
};
