// Projects from the old supreme.com.my portfolio pages. Photos are served from our Cloudflare R2 bucket (supreme-products).
const f = (id: string) =>
  `https://supreme-media.nicholas-495.workers.dev/f/${id}`;

/** Industry groups, in the order they appear on the portfolio page. */
export const industries = [
  "Banking & Finance",
  "Legal & Professional Services",
  "Technology & E-commerce",
  "Healthcare",
  "Education",
  "Government & GLCs",
  "Manufacturing & Industrial",
  "Automotive Manufacturing",
  "Logistics & Warehousing",
  "Property & Construction",
  "Hospitality",
  "Retail, F&B & Showrooms",
  "Co-working & Serviced Offices",
  "Oil, Gas & Energy",
  "Media & Creative",
  "NGOs, Associations & Religious",
  "Jewellery & Gold",
] as const;
export type Industry = (typeof industries)[number];

/** Old slugs (which contained client names) → new anonymous slugs. Used for redirects. */
export const renamedProjects: Record<string, string> = {
  "vettons-an-ecommerce-company": "ecommerce-office-2022",
  "ramsay-sime-darby-healthcare-nurse-college": "nursing-college-2022",
  "subang-jaya-medical-centre-sjmc-trainee-nurse-house-1":
    "trainee-nurse-hostel-2023",
  goodrich: "logistics-office-2023",
  "anonymous-client-2": "manufacturing-office-2023",
  "corporate-office-2023": "manufacturing-office-2023",
  "sme-client-1": "warehouse-office-2023",
  "sin-tohoku-metal-scrap": "small-industrial-office-2023",
};

export type Project = {
  slug: string;
  /** Industry group shown on the portfolio page. Must be one of `industries`. */
  industry: Industry;
  /** Town and state, e.g. "Klang, Selangor". */
  location: string;
  /** Kind of office/space, e.g. "Logistics office". Client names are deliberately not stored. */
  type: string;
  /** Year the project was completed. Portfolio page groups by this. */
  year: number;
  size?: string;
  summary: string;
  supplied?: string[];
  photos: string[];
};

export const projects: Project[] = [
  {
    slug: "retail-office-damansara-2025",
    location: "Damansara, Selangor",
    industry: "Retail, F&B & Showrooms",
    type: "Retail company office",
    year: 2025,
    size: "10+ staff",
    summary:
      "An office for a retail company in Damansara, set up for 10+ staff: white bench-style workstations on slim steel frames with grey fabric screens, flip-up cable ports and perforated steel modesty panels, with white three-drawer mobile pedestals under each desk.",
    supplied: ["Workstations (10+ seaters)", "Mobile pedestals"],
    photos: Array.from(
      { length: 8 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/retail-office-damansara-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "logistics-office-port-klang-2023",
    location: "Port Klang, Selangor",
    industry: "Logistics & Warehousing",
    type: "Logistics company office",
    year: 2023,
    size: "20+ staff",
    summary:
      "An office for a logistics company in Port Klang, fitted out for 20+ staff: maple-top workstations on charcoal panel legs with three-drawer pedestals, mesh task chairs, a round meeting table, a reception counter with a raised shelf and cable grommets, and solid-top tables with white legs.",
    supplied: ["Workstations (20+ seaters)", "Pedestals", "Meeting tables", "Chairs", "Reception counter"],
    photos: Array.from(
      { length: 4 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/logistics-office-port-klang-2023/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "aerospace-office-sepang-2018",
    location: "Sepang, Selangor",
    industry: "Manufacturing & Industrial",
    type: "Aerospace company office",
    year: 2018,
    size: "50+ staff",
    summary:
      "A large open-plan office for an aerospace company in Sepang, fitted out for 50+ staff: long runs of maple-top workstations on white steel legs with low screens and lockable storage cabinets, a manager's room with an L-shaped desk and credenza, and custom-made maple cabinetries, from wall-to-wall sliding-door units with open shelving to full-height lockable storage walls.",
    supplied: ["Workstations (50+ seaters)", "Cabinets", "Custom-made cabinetries"],
    photos: Array.from(
      { length: 5 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/aerospace-office-sepang-2018/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "property-office-shah-alam-2025",
    location: "Shah Alam, Selangor",
    industry: "Property & Construction",
    type: "Property & construction office",
    year: 2025,
    summary:
      "An office for a property and construction company in Shah Alam: L-shaped corner workstations in maple finish with white steel legs, grey fabric screens with frosted upper panels and three-drawer pedestals; tall white cabinets with maple doors; and director desks with black loop legs, lockable credenzas and a built-in cable tray.",
    supplied: ["Workstations", "Pedestals", "Cabinets", "Director desks"],
    photos: Array.from(
      { length: 9 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/property-office-shah-alam-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "property-office-2025",
    location: "Malaysia",
    industry: "Property & Construction",
    type: "Property & construction office",
    year: 2025,
    size: "10+ staff",
    summary:
      "A full office fit-out for a property and construction company: open-plan workstations for 10+ staff with maple-finish tops, white loop legs, red fabric screens and three-drawer pedestals; a meeting room with a long walnut-finish table, cable trays and mesh meeting chairs; and white open-shelf cabinets with wood-finish tops for the filing room.",
    supplied: ["Workstations (10+ seaters)", "Pedestals", "Meeting table", "Meeting chairs", "Cabinets"],
    photos: Array.from(
      { length: 7 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/property-office-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "government-training-pj-2023",
    location: "Petaling Jaya, Selangor",
    industry: "Government & GLCs",
    type: "Training room",
    year: 2023,
    size: "100+ seats",
    summary:
      "Training rooms for a government-linked organisation in Petaling Jaya, fitted out for 100+ participants: flip-top training tables in dark wood-grain with perforated steel modesty panels and castors, stackable black chairs, and five wall-mounted 85-inch TVs installed in the front-of-room units.",
    supplied: ["85\" TVs (5 units)", "Training tables (100+ seaters)", "Training chairs"],
    photos: Array.from(
      { length: 5 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/government-training-pj-2023/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "manufacturing-training-shah-alam-2025",
    location: "Shah Alam, Selangor",
    industry: "Manufacturing & Industrial",
    type: "Training room",
    year: 2025,
    summary:
      "A training room for a manufacturing company in Shah Alam: flip-top training tables with maple-finish tops, modesty panels, white frames and castors, cable ports on the tabletops, and red mesh nesting chairs that clear the floor when the room is reconfigured.",
    supplied: ["Training tables", "Training chairs"],
    photos: Array.from(
      { length: 5 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/manufacturing-training-shah-alam-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "manufacturing-office-kl-2025",
    location: "Kuala Lumpur, Wilayah Persekutuan",
    industry: "Manufacturing & Industrial",
    type: "Manufacturing office",
    year: 2025,
    size: "10+ staff",
    summary:
      "A sit-stand office for a manufacturing team of 10+ in Kuala Lumpur: electric height-adjustable workstations with maple-finish tops, white frames and memory-preset controllers, grey fabric screens, cable management at every seat, and lockable three-drawer mobile pedestals.",
    supplied: ["Height-adjustable workstations (10+ seaters)", "Mobile pedestals"],
    photos: Array.from(
      { length: 4 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/manufacturing-office-kl-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "showroom-office-2024",
    location: "Malaysia",
    industry: "Retail, F&B & Showrooms",
    type: "Showroom office",
    year: 2024,
    size: "8+ staff",
    summary:
      "An office refit for a car showroom team of 8+: white-top workstations on white steel frames with grey fabric screens at every seat, matched with mesh task chairs and lockable three-drawer mobile pedestals.",
    supplied: ["Office workstations (8+ seaters)", "Office chairs", "Mobile pedestals"],
    photos: Array.from(
      { length: 4 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/showroom-office-2024/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "education-office-2025",
    location: "Klang, Selangor",
    industry: "Education",
    type: "Education office",
    year: 2025,
    size: "2 seats",
    summary:
      "Two L-shaped workstations for an education centre in Klang, set back to back: maple-finish desktops on white steel frames, grey fabric screens with frosted upper panels for privacy, and a lockable three-drawer pedestal at each desk.",
    supplied: ["Office workstations (2 seaters)", "Pedestals"],
    photos: Array.from(
      { length: 4 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/education-office-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "legal-office-2025",
    location: "Klang, Selangor",
    industry: "Legal & Professional Services",
    type: "Law firm office",
    year: 2025,
    size: "4 seats",
    summary:
      "A four-seat workstation cluster for a law firm in Klang: wood-grain desktops on white steel frames with blue fabric screens, a lockable three-drawer mobile pedestal at each seat, and a full-height open-shelf steel cabinet for files.",
    supplied: ["Office workstations (4 seaters)", "Mobile pedestals", "Steel cabinet"],
    photos: Array.from(
      { length: 5 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/legal-office-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "manufacturing-office-damansara-2025",
    location: "Damansara, Selangor",
    industry: "Manufacturing & Industrial",
    type: "Manufacturing office",
    year: 2025,
    size: "20+ staff",
    summary:
      "An office fit-out for a manufacturer in Damansara with seating for 20+: bench-style workstations with white tops, dark frames and blue acoustic screens, some height-adjustable desks, and white mobile pedestals, plus a long oak-look training table with black legs and dining chairs for the training room.",
    supplied: ["Office workstations", "Training tables", "Dining chairs"],
    photos: Array.from(
      { length: 8 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/manufacturing-office-damansara-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "finance-office-2024",
    location: "Kuala Lumpur, Wilayah Persekutuan",
    industry: "Banking & Finance",
    type: "Finance office",
    year: 2024,
    size: "20+ staff",
    summary:
      "An open-plan office for a finance team of 20+ in Kuala Lumpur: long bench-style workstations with white tops, grey panel legs and cable ports at every seat, matched with mesh task chairs, plus rectangular and round meeting tables for the meeting rooms.",
    supplied: ["Office workstations", "Office chairs", "Meeting tables"],
    photos: Array.from(
      { length: 4 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/finance-office-2024/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "logistics-office-pods-2025",
    location: "Bangsar, Kuala Lumpur",
    industry: "Logistics & Warehousing",
    type: "Office pods",
    year: 2025,
    size: "2 units, 1 seater each",
    summary:
      "Two single-person acoustic office pods for a logistics and shipping office in Bangsar: charcoal exterior, full-height glass door with matte black handle, soft grey acoustic felt lining, wood-grain worktop, LED downlight and ventilation, with a bar stool for private calls and focused work.",
    supplied: ["Office pods (2 units)"],
    photos: [
      "https://supreme-media.nicholas-495.workers.dev/site/portfolio/logistics-office-pods-2025/01.jpg",
      "https://supreme-media.nicholas-495.workers.dev/site/portfolio/logistics-office-pods-2025/02.jpg",
    ],
  },
  {
    slug: "government-office-2025",
    location: "Putrajaya, Wilayah Persekutuan",
    industry: "Government & GLCs",
    type: "Government office",
    year: 2025,
    size: "80+ staff",
    summary:
      "A large government office fit-out in Putrajaya: workstations for 80+ staff, a custom-made main conference table and a smaller meeting table together seating over 50 people at once, a marble-finish custom reception desk with gold trim, managerial and director table sets with matching cabinets, and meeting tables for the other rooms.",
    supplied: [
      "Office workstations",
      "Large and small meeting tables (50+ attendees)",
      "Custom reception desk",
      "Managerial tables",
      "Director tables",
      "Custom cabinets",
      "Meeting tables for other rooms",
    ],
    photos: Array.from(
      { length: 9 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/government-office-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "banking-office-pod-2025",
    location: "Kuala Lumpur, Wilayah Persekutuan",
    industry: "Banking & Finance",
    type: "Office pod",
    year: 2025,
    size: "1 seater",
    summary:
      "A single-person acoustic office pod for a banking and finance office in Kuala Lumpur: charcoal exterior, full-height glass door with matte black handle, orange acoustic felt lining, carpeted floor, wood-grain worktop, LED downlight, ventilation, and built-in power and USB-C charging for private calls and focused work.",
    supplied: ["Office pod"],
    photos: Array.from(
      { length: 5 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/banking-office-pod-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "manufacturing-office-2025",
    location: "Port Klang, Selangor",
    industry: "Manufacturing & Industrial",
    type: "Manufacturing office",
    year: 2025,
    size: "10+ staff",
    summary:
      "A complete, all-white office fit-out for a manufacturing team of 10+ in Port Klang: bench workstations with frosted screens, cable ports and lockable pedestals, a director's table in dark woodgrain, and a boardroom meeting table with pop-up power modules seating ten.",
    supplied: ["Office workstations", "Director table", "Meeting table"],
    photos: Array.from(
      { length: 9 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/manufacturing-office-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "industrial-office-2025",
    location: "Port Klang, Selangor",
    industry: "Manufacturing & Industrial",
    type: "Industrial office",
    year: 2025,
    size: "15+ staff",
    summary:
      "Bench-style workstations for a manufacturing and industrial team of 15+ in Port Klang. Maple-finish tops on white steel legs, tinted glass desk screens, cable ports at every seat and lockable mobile pedestals, with matching low storage cabinets along the wall.",
    supplied: ["Office workstations", "Storage cabinets"],
    photos: Array.from(
      { length: 5 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/industrial-office-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "automotive-office-2026",
    location: "Lembah Beringin, Selangor",
    industry: "Automotive Manufacturing",
    type: "Automotive office",
    year: 2026,
    size: "100+ staff",
    summary:
      "A large open-plan office for an automotive manufacturing team of 100+ in Lembah Beringin. Long grey-top workstation runs with charcoal panel legs, built-in grommets for power and cabling, and black mesh task chairs.",
    supplied: ["Office workstations"],
    photos: Array.from(
      { length: 7 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/automotive-office-2026/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "logistics-office-2026",
    location: "Klang, Selangor",
    industry: "Logistics & Warehousing",
    type: "Logistics office",
    year: 2026,
    size: "10+ staff",
    summary:
      "Open-plan workstations for a logistics and shipping team of 10+, with maple-top desks, lockable mobile pedestals and mesh task chairs, plus a private managerial room with an L-shaped executive desk, headrest chair and tall storage cabinets.",
    supplied: ["Office workstations", "Managerial table", "Storage cabinets"],
    photos: Array.from(
      { length: 9 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/logistics-office-2026/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "designer-meeting-table-2025",
    location: "Shah Alam, Selangor",
    industry: "Media & Creative",
    type: "Designer meeting table",
    year: 2025,
    summary:
      "A custom designer meeting table for a creative workspace: rounded-end oval top with black edging, a built-in power and cable module, and twin fluted pedestal bases.",
    supplied: ["Designer meeting table"],
    photos: Array.from(
      { length: 6 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/designer-meeting-table-2025/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "oil-gas-office-2026",
    location: "Papar, Sabah",
    industry: "Oil, Gas & Energy",
    type: "Oil & gas office",
    year: 2026,
    size: "40+ staff",
    summary:
      "Open-plan workstations for an oil, gas and energy team of 40+ in Papar, Sabah. Navy fabric partitions with glass upper panels, an overhead shelf and built-in power sockets at every desk.",
    supplied: ["Office workstations"],
    photos: Array.from(
      { length: 11 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/oil-gas-office-2026/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "industrial-office-2022",
    location: "Klang, Selangor",
    industry: "Manufacturing & Industrial",
    type: "Industrial office",
    year: 2022,
    size: "10+ staff",
    summary:
      "A bright open-plan office overlooking the factory floor for a manufacturing and industrial team of 10+. Lime-green fabric partitions, white desks with lockable mobile pedestals and power sockets built into each partition.",
    supplied: ["Office workstations", "Office chairs", "Mobile pedestals"],
    photos: Array.from(
      { length: 12 },
      (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/portfolio/industrial-office-2022/${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  },
  {
    slug: "ecommerce-office-2022",
    location: "Petaling Jaya, Selangor",
    industry: "Technology & E-commerce",
    type: "E-commerce office",
    year: 2022,
    size: "100+ staff",
    summary:
      "A full office fit-out for a fast-growing e-commerce company, sized for over 100 staff, from open-plan workstations to the executive suite.",
    supplied: [
      "Office tables",
      "Office chairs",
      "Executive tables and chairs",
      "Customised cabinets",
      "Office and executive sofas",
      "Chesterfield sofas",
    ],
    photos: [
      "9621288",
      "9621289",
      "9621287",
      "9621294",
      "9621269",
      "9621272",
      "9621267",
      "9621268",
      "9621270",
      "9621273",
      "9621277",
      "9621265",
      "9621271",
      "9621279",
      "9621276",
      "9621274",
      "9621275",
      "9621264",
      "9621278",
      "9621280",
      "9621283",
      "9621293",
      "9621284",
      "9621301",
      "9621282",
      "9621300",
      "9621285",
      "9621295",
      "9621286",
      "9621291",
      "9621281",
      "9621305",
      "9621299",
      "9621297",
      "9621290",
      "9621302",
      "9621298",
      "9621296",
      "9621304",
      "9621303",
    ].map((i) => f(i + ".jpg")),
  },
  {
    slug: "nursing-college-2022",
    location: "Shah Alam, Selangor",
    industry: "Education",
    type: "Nursing college",
    year: 2022,
    summary:
      "College furniture designed for students: minimalist, functional and easy to use every day.",
    photos: [
      ...[
        "9627261",
        "9627263",
        "9627268",
        "9627264",
        "9627265",
        "9627270",
        "9627271",
        "9627266",
        "9627272",
        "9627269",
      ].map((i) => f(i + ".jpg")),
      ...["9627496", "9627495", "9627500", "9627497", "9627502", "9627499"].map(
        (i) => f(i + ".png"),
      ),
    ],
  },
  {
    slug: "trainee-nurse-hostel-2023",
    location: "Subang Jaya, Selangor",
    industry: "Healthcare",
    type: "Trainee nurse hostel",
    year: 2023,
    summary:
      "New, easy-to-use hostel furniture for a hospital's trainee nurses, supplied in 2023.",
    supplied: [
      "Beds and bed frames",
      "Clothing cabinets and wardrobes",
      "Dining tables and chairs",
      "Mirrors",
      "Shoe racks",
    ],
    photos: [
      "9620778",
      "9620785",
      "9620783",
      "9620784",
      "9620822",
      "9620823",
      "9620825",
    ].map((i) => f(i + ".jpg")),
  },
  {
    slug: "logistics-office-2023",
    location: "Klang, Selangor",
    industry: "Logistics & Warehousing",
    type: "Logistics office",
    year: 2023,
    size: "15+ staff",
    summary:
      "A bright orange-and-white office for a logistics company, with workstations, a small meeting room and two director's desks.",
    supplied: [
      "Workstations",
      "Meeting room set",
      "2 director's desks",
      "Cabinet sets",
    ],
    photos: [
      "9627211",
      "9627212",
      "9627209",
      "9627210",
      "9627188",
      "9627196",
      "9627187",
      "9627189",
      "9627193",
      "9627191",
      "9627190",
      "9627197",
      "9627198",
      "9627195",
      "9627186",
      "9627192",
      "9627200",
      "9627194",
      "9627199",
      "9627201",
      "9627202",
      "9627208",
      "9627206",
      "9627207",
      "9627203",
      "9627204",
      "9627205",
    ].map((i) => f(i + ".jpg")),
  },
  {
    slug: "manufacturing-office-2023",
    location: "Shah Alam, Selangor",
    industry: "Manufacturing & Industrial",
    type: "Manufacturing office",
    year: 2023,
    size: "30+ staff",
    summary:
      "Complete workstation sets and a meeting room for a manufacturing company's office team of 30+.",
    supplied: ["Workstation sets", "Meeting room furniture"],
    photos: ["9626758", "9626755", "9626760", "9626757"].map((i) =>
      f(i + ".jpg"),
    ),
  },
  {
    slug: "warehouse-office-2023",
    location: "Shah Alam, Selangor",
    industry: "Logistics & Warehousing",
    type: "Warehouse office",
    year: 2023,
    size: "20 staff",
    summary:
      "A warehouse office for 20 staff, delivered fast so the team could get back to work in an improved space.",
    photos: [
      "9622174",
      "9622176",
      "9622171",
      "9622173",
      "9622172",
      "9622175",
    ].map((i) => f(i + ".jpg")),
  },
  {
    slug: "small-industrial-office-2023",
    location: "Klang, Selangor",
    industry: "Manufacturing & Industrial",
    type: "Small office",
    year: 2023,
    size: "Under 10 staff",
    summary:
      "Office tables and chairs in walnut for a small team. No project is too small or too big for us.",
    supplied: ["Office tables", "Office chairs"],
    photos: [
      "9626924",
      "9626928",
      "9626929",
      "9626925",
      "9626926",
      "9626927",
      "9626931",
      "9626930",
      "9626932",
    ].map((i) => f(i + ".png")),
  },
];

export const coverOf = (p: Project) => p.photos[0];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

/** Every industry with its projects (newest first), in `industries` order. Empty industries are included. */
export const projectsByIndustry = () =>
  industries.map(
    (ind) =>
      [
        ind,
        projects
          .filter((p) => p.industry === ind)
          .sort((a, b) => b.year - a.year),
      ] as const,
  );
