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
};
