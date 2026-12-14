/**
 * Search copy for the collection pages that matter most (pods and safes).
 * Shown as a short intro under the heading and a guide + FAQ below the product grid.
 * Prices are filled in from the live catalogue so the text never goes stale.
 * Facts here come from the site's own policies (delivery, MOF, made in Malaysia) and product data.
 */
export type Faq = { q: string; a: string };
export type CollectionSeo = {
  meta: string;
  intro: string[];
  guideTitle: string;
  guide: { h: string; p: string }[];
  faqs: Faq[];
};
type Ctx = { min: number; max: number; count: number };
const money = (n: number) => "RM" + n.toLocaleString("en-MY");

const safesCommon = (c: Ctx): Faq[] => [
  {
    q: "What is the difference between a fireproof and a fire-resistant safe?",
    a: "No safe is completely fireproof. A fire-resistant safe is built to keep paper and valuables protected for a stated time in a fire. Several Richman and Chubbsafes models are listed with up to 2 hours of fire resistance. Check the rating on each product page before you buy.",
  },
  {
    q: "How much does a safe cost in Malaysia?",
    a: `Our ${c.count} safes range from ${money(c.min)} to ${money(c.max)}. Small digital and hotel safes are at the lower end, and large fire-resistant and burglar-resistant safes are at the upper end. Every price is shown on the product page.`,
  },
  {
    q: "Are the safes ready stock?",
    a: "No. All our safes are backorder items and we do not keep ready stock. Send a quote request and we confirm the lead time and delivery date with your quotation.",
  },
  {
    q: "Do you deliver and install safes?",
    a: "Yes, we deliver and install safes in the Klang Valley. Safes are heavy, so they never qualify for free delivery and a transport charge applies. We also move existing safes with our safe relocation service.",
  },
];

export const collectionSeo: Record<string, (c: Ctx) => CollectionSeo> = {
  "office-phone-booth-open-pods": (c) => ({
    meta: `Soundproof office pods and phone booths in Malaysia for 1 to 6 people, from ${money(c.min)}. Made in Malaysia, MOF registered, Klang Valley delivery.`,
    intro: [
      `Soundproof phone booths and meeting pods for focus work and private calls, built for Malaysian offices. Choose from ${c.count} pods for 1, 2, up to 4 and up to 6 people, from ${money(c.min)} to ${money(c.max)}.`,
      "Our Ace pods are made in Malaysia and sold with Klang Valley delivery and installation. Supreme Office Furniture is a Ministry of Finance (MOF) registered company, so government agencies, banks, schools and listed companies can buy through e-Perolehan.",
    ],
    guideTitle: "How to choose an office pod",
    guide: [
      { h: "1 seater phone booths", p: "A private space for one person: calls, video meetings and quiet focus work in an open-plan office. Ace Uno, Ace Plus, Ace Flex and Ace Pebble are the 1 seater pods; SATU is also a 1 seater." },
      { h: "2 seater pods", p: "For one-to-one meetings, interviews and pairing. Ace Flex Duo seats two people, with a table and seating." },
      { h: "Up to 4 and up to 6 seater meeting pods", p: "A closed meeting room without building walls. Ace Meet and Quattro seat up to 4 people, and Ace Hub seats up to 6, with layouts that include sofas, tables, whiteboards and multimedia screens." },
      { h: "Layouts and prices", p: "Each pod layout has its own product page and price, so you pay for the layout you choose. Compare the Ace models on any Ace pod page." },
    ],
    faqs: [
      { q: "How much does an office pod cost in Malaysia?", a: `Pods on this page range from ${money(c.min)} to ${money(c.max)}, depending on the number of seats and the interior layout. Each layout is priced separately on its own page.` },
      { q: "How many people fit in an office pod?", a: "We have 1 seater, 2 seater, up to 4 seater and up to 6 seater pods. Use the seat filters at the top of this page to see each size." },
      { q: "Are your office pods made in Malaysia?", a: "Our Ace pods are made in Malaysia, except Ace Pebble, which is imported. The Made in Malaysia badge only appears on pods that qualify." },
      { q: "Do you deliver and install office pods?", a: "Yes. Delivery within the Klang Valley is a flat RM400 per trip, and installation is priced per pod model. We also deliver and install outside the Klang Valley, with prices that depend on location. Pods never qualify for free delivery." },
      { q: "Can government agencies and companies buy office pods from you?", a: "Yes. Supreme Office Furniture is MOF registered and e-Perolehan friendly, and we supply government agencies, banks, universities and public listed companies. Send a quote request and we reply with a quotation." },
    ],
  }),

  "security-safe-box": (c) => ({
    meta: `Fire-resistant, digital and fingerprint safes from Richman, MOEM and Chubbsafes, from ${money(c.min)}. Delivery and installation in Klang Valley.`,
    intro: [
      `Fire-resistant, digital, fingerprint and dial-lock safes for home, hotel and office use. Choose from ${c.count} safes by Richman, MOEM and Chubbsafes, from ${money(c.min)} to ${money(c.max)}.`,
      "Supreme Office Furniture has supplied Malaysian offices since 1985. We deliver and install safes in the Klang Valley and can relocate an existing safe.",
    ],
    guideTitle: "How to choose a safe",
    guide: [
      { h: "Fire-resistant safes", p: "For documents, cash and backups. Look for the fire-resistance rating on each product page; several Richman and Chubbsafes models are listed with up to 2 hours." },
      { h: "Digital, fingerprint and dial locks", p: "Electronic and digital locks are quick to use and easy to reset. Fingerprint models are keyless. Dial locks need no batteries." },
      { h: "Home, hotel and office sizes", p: "Small safes suit a room or a hotel cupboard. Medium and large fire-resistant safes and drawer safes suit offices, clinics and retail. Check the external size and weight before you order." },
      { h: "Burglar-resistant and bank-grade safes", p: "The MOEM Titan range is described as fire and burglar resistant, and Chubbsafes makes the Mini Banker and RPF 5000 drawer series. Contact us if you need help matching a safe to what you are storing." },
    ],
    faqs: safesCommon(c),
  }),

  "richman-safes-series": (c) => ({
    meta: `Richman safes in Malaysia, from ${money(c.min)} to ${money(c.max)}. Prices shown, delivery and installation in Klang Valley from Supreme Office Furniture.`,
    intro: [`Richman safes in Malaysia: fire-resistant safes, digital and fingerprint safes, dial-lock safes and hotel safes, from ${money(c.min)} to ${money(c.max)}.`],
    guideTitle: "About Richman safes",
    guide: [{ h: "The range", p: "Small sized to super large fire-resistant safes, X-series fingerprint and digital lock safes, drawer safes and compact hotel and home safes. Several models are listed with up to 2 hours of fire resistance. All Richman safes are backorder items, with the lead time confirmed on your quote." }],
    faqs: safesCommon(c),
  }),

  "moem-safe-series": (c) => ({
    meta: `MOEM safes in Malaysia, from ${money(c.min)} to ${money(c.max)}. Prices shown, delivery and installation in Klang Valley from Supreme Office Furniture.`,
    intro: [`MOEM safes in Malaysia: ACURA home and office safes, ARMADILLO fire-resistant safes and Titan fire and burglar resistant safes, from ${money(c.min)} to ${money(c.max)}.`],
    guideTitle: "About MOEM safes",
    guide: [{ h: "The range", p: "The ACURA and Avanguard safes for home and office, ARMADILLO fire-resistant safes, Titan fire and burglar resistant safes, and a hotel electronic safe. All MOEM safes are backorder items, with the lead time confirmed on your quote." }],
    faqs: safesCommon(c),
  }),

  "chubbsafes-series": (c) => ({
    meta: `Chubbsafes in Malaysia, from ${money(c.min)} to ${money(c.max)}. Prices shown, delivery and installation in Klang Valley from Supreme Office Furniture.`,
    intro: [`Chubbsafes in Malaysia: Mini Banker series and Guardian, Custodian, Fortress and RPF 5000 drawer safes, from ${money(c.min)} to ${money(c.max)}.`],
    guideTitle: "About Chubbsafes",
    guide: [{ h: "The range", p: "The Mini Banker range in several sizes, plus Guardian, Custodian and Fortress safes and the RPF 5000 series 4 drawer safe. All Chubbsafes are backorder items, with the lead time confirmed on your quote." }],
    faqs: safesCommon(c),
  }),
};
