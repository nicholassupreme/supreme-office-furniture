/**
 * Homepage "Shop by category": one entry per group (10: Office Pods, Boards and Office Essentials are separate).
 * - `slug`      where the card title and "Shop all" link go (a department slug from taxonomy.json)
 * - `imageSlug` any department or sub-category slug whose first product photo is used as the card photo
 * - `countSlugs` departments added together for the "N items" total
 * - `items`     the important sub-categories listed on the card (any sub-category or department slug)
 * Reorder, swap or relabel freely.
 */
export type HomeCategoryGroup = {
  title: string;
  slug: string;
  imageSlug: string;
  countSlugs: string[];
  /** Footer links under the list. Defaults to one "Shop all" link to `slug`; use two where the card spans two departments. */
  shopAll?: { slug: string; label: string }[];
  items: { slug: string; label: string }[];
  /** Pods: hand-picked products shown as cards in the panel (photo, name, seats, price) instead of sub-category tiles. */
  featured?: { slug: string; label: string; seats: string }[];
  /** Button under the featured cards. */
  viewMore?: { slug: string; label: string };
};

export const homeCategories: HomeCategoryGroup[] = [
  {
    title: "Chairs",
    slug: "office-work-chairs-malaysia",
    imageSlug: "ergonomic-office-chairs",
    countSlugs: ["office-work-chairs-malaysia"],
    items: [
      { slug: "ergonomic-office-chairs", label: "Ergonomic Chairs" },
      { slug: "director-high-back-office-chairs-malaysia", label: "Director & High Back" },
      { slug: "medium-low-back-office-chairs-malaysia", label: "Medium & Low Back" },
      { slug: "meeting-chairs", label: "Meeting Chairs" },
      { slug: "visitor-office-chairs-malaysia", label: "Visitor Chairs" },
      { slug: "training-classroom-chairs-malaysia", label: "Training & Classroom" },
    ],
  },
  {
    title: "Desks",
    slug: "office-desks-tables",
    imageSlug: "standard-office-desk",
    countSlugs: ["office-desks-tables"],
    items: [
      { slug: "standard-office-desk", label: "Standard Desks" },
      { slug: "l-shape-office-table", label: "L-Shape Desks" },
      { slug: "director-s-desk", label: "Director's Desks" },
      { slug: "reception-counter-tables", label: "Reception Counters" },
      { slug: "height-adjustable-desk-standing-desk", label: "Standing Desks" },
    ],
  },
  {
    title: "Workstations",
    slug: "office-workstations",
    imageSlug: "1-3-seater-workstation-prices-are-negotiable",
    countSlugs: ["office-workstations"],
    items: [
      { slug: "1-3-seater-workstation-prices-are-negotiable", label: "1–3 Seaters" },
      { slug: "4-5-seater-workstation-prices-are-negotiable", label: "4–5 Seaters" },
      { slug: "6-7-seater-workstation-prices-are-negotiable", label: "6–7 Seaters" },
      { slug: "8-seater-or-more-workstation-prices-are-negotiable", label: "8+ Seaters" },
      { slug: "office-partitions", label: "Office Partitions" },
    ],
  },
  {
    title: "Meeting Tables",
    slug: "meeting-conference-table",
    imageSlug: "table-length-900mm-to-2900mm",
    countSlugs: ["meeting-conference-table"],
    items: [
      { slug: "table-length-900mm-to-2900mm", label: "2–10 Seaters (900–2900mm)" },
      { slug: "table-length-3000mm-to-4500mm", label: "10–16 Seaters (3000–4500mm)" },
      { slug: "length-20ft-6000mm-above", label: "16+ Seaters (4600mm+)" },
    ],
  },
  {
    title: "Sofas & Lounge",
    slug: "office-sofas-bench-seating-malaysia",
    imageSlug: "1-seater-office-sofa",
    countSlugs: ["office-sofas-bench-seating-malaysia", "lounge-waiting-seating"],
    shopAll: [
      { slug: "office-sofas-bench-seating-malaysia", label: "All sofas" },
      { slug: "lounge-waiting-seating", label: "Lounge & waiting" },
    ],
    items: [
      { slug: "1-seater-office-sofa", label: "1-Seater Sofas" },
      { slug: "2-seater-office-sofa", label: "2-Seater Sofas" },
      { slug: "3-seater-or-more-office-sofa", label: "3-Seater & Up" },
      { slug: "link-chairs-waiting-benches-malaysia", label: "Waiting Benches" },
    ],
  },
  {
    title: "Storage",
    slug: "office-wooden-storage",
    imageSlug: "low-height-office-cabinets",
    countSlugs: ["office-wooden-storage", "steel-storage"],
    shopAll: [
      { slug: "office-wooden-storage", label: "Wooden storage" },
      { slug: "steel-storage", label: "Steel storage" },
    ],
    items: [
      { slug: "low-height-office-cabinets", label: "Low Height Cabinets" },
      { slug: "full-high-height-office-cabinets", label: "Full Height Cabinets" },
      { slug: "mobile-fixed-pedestals", label: "Mobile & Fixed Pedestals" },
      { slug: "steel-cabinets-cupboards-mobile-compactors", label: "Steel Cabinets" },
      { slug: "steel-lockers", label: "Steel Lockers" },
    ],
  },
  {
    title: "Safes",
    slug: "security-safe-box",
    imageSlug: "security-safe-box",
    countSlugs: ["security-safe-box"],
    items: [
      { slug: "richman-safes-series", label: "Richman Safes" },
      { slug: "moem-safe-series", label: "MOEM Safes" },
      { slug: "chubbsafes-series", label: "Chubbsafes" },
    ],
  },
  {
    title: "Office Pods",
    slug: "office-phone-booth-open-pods",
    imageSlug: "office-phone-booth-open-pods",
    countSlugs: ["office-phone-booth-open-pods"],
    shopAll: [{ slug: "office-phone-booth-open-pods", label: "All pods" }],
    items: [],
    // The main pod of each size, 1 to 6 seater. Each is its own layout product with its own price.
    featured: [
      { slug: "ace-uno-modern-spacious-1-seater-acoustic-phone-pod-booth", label: "Ace Uno", seats: "1 seater" },
      { slug: "ace-plus-office-pod-phone-booth-silent-acoustic-pod-for-1-seater-kindly-contact-us-before-ordering-", label: "Ace Plus", seats: "1 seater" },
      { slug: "ace-flex-duo-up-to-2-seaters-discussion-booth-", label: "Ace Flex Duo", seats: "Up to 2 seaters" },
      { slug: "ace-meet-dk1-sofa-fixed-centre-table", label: "Ace Meet", seats: "Up to 4 seaters" },
      { slug: "ace-hub-office-phone-booth-pods-silent-acoustic-phone-booth-for-up-to-6-seater-kindly-contact-us-before-order-", label: "Ace Hub", seats: "Up to 6 seaters" },
    ],
    viewMore: { slug: "office-phone-booth-open-pods", label: "View more pods" },
  },
  {
    title: "Boards",
    slug: "whiteboards-presentation",
    imageSlug: "flip-chart-furniture",
    countSlugs: ["writing-boards", "notice-boards", "flip-chart-furniture"],
    items: [
      { slug: "writing-boards", label: "Whiteboards" },
      { slug: "notice-boards", label: "Notice Boards" },
      { slug: "flip-chart-furniture", label: "Flip Charts" },
    ],
  },
  {
    title: "Office Essentials",
    slug: "office-school-equipments",
    imageSlug: "paper-shredder-machines",
    countSlugs: ["office-school-equipments"],
    items: [
      { slug: "projector-screens", label: "Projector Screens" },
      { slug: "lectern-rostrum", label: "Lectern & Rostrum" },
      { slug: "paper-shredder-machines", label: "Paper Shredders" },
      { slug: "signage-display-equipments", label: "Signage & Queue Stands" },
      { slug: "storage-equipments-trolleys", label: "Trolleys & Storage" },
      { slug: "architecture-tools-furniture", label: "Architecture Tools" },
    ],
  },
];
