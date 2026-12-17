import type { ReactNode } from "react";

/**
 * Line icons for the sub-category / department pills on collection pages.
 * Keyed by collection slug. All icons share one 24x24 grid, 1.7 stroke, currentColor.
 */

const P = ({ d }: { d: string }) => <path d={d} />;
const Paths = ({ d }: { d: string[] }) => (
  <>
    {d.map((x) => (
      <P key={x} d={x} />
    ))}
  </>
);

/** Row of short ticks (chairs seen from above) along a table edge. */
const Ticks = ({ y, from, to, n }: { y: number; from: number; to: number; n: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const x = n === 1 ? (from + to) / 2 : from + ((to - from) * i) / (n - 1);
      return <path key={i} d={`M${x - 1} ${y}h2`} />;
    })}
  </>
);

/** Front view of a sofa with `n` seat cushions. */
const Sofa = ({ n }: { n: 1 | 2 | 3 }) => {
  const xl = n === 1 ? 5 : n === 2 ? 3 : 1.5;
  const xr = 24 - xl;
  const inner0 = xl + 3;
  const inner1 = xr - 3;
  return (
    <>
      <path d={`M${xl} 11.5a1.5 1.5 0 0 1 3 0V16H${inner1}v-4.5a1.5 1.5 0 0 1 3 0V18a1 1 0 0 1-1 1H${xl + 1}a1 1 0 0 1-1-1Z`} />
      <path d={`M${inner0} 11V8a2 2 0 0 1 2-2H${xr - 5}a2 2 0 0 1 2 2v3`} />
      {Array.from({ length: n - 1 }, (_, i) => {
        const x = inner0 + ((inner1 - inner0) * (i + 1)) / n;
        return <path key={i} d={`M${x} 11v5`} />;
      })}
      <path d={`M${xl + 1.5} 19v1.5M${xr - 1.5} 19v1.5`} />
    </>
  );
};

const Base = () => <Paths d={["M12 16.5V19", "M8 21h8", "M12 19v2"]} />;

const icons: Record<string, ReactNode> = {
  /* ---------- Office chairs ---------- */
  "ergonomic-office-chairs": (
    <>
      <Paths d={["M9 3h6a2 2 0 0 1 2 2v6.5H7V5a2 2 0 0 1 2-2Z", "M5.5 13.5h13a1 1 0 0 1 0 2h-13a1 1 0 0 1 0-2Z", "M9.5 7.5c1.4 1 3.6 1 5 0"]} />
      <Base />
    </>
  ),
  "director-high-back-office-chairs-malaysia": (
    <>
      <Paths d={["M8 2h8a1 1 0 0 1 1 1v9.5H7V3a1 1 0 0 1 1-1Z", "M9.5 5h5", "M5 11.5V16 M19 11.5V16", "M6 14h12v2.5H6Z"]} />
      <Paths d={["M12 16.5V19", "M8 21h8"]} />
    </>
  ),
  "medium-low-back-office-chairs-malaysia": (
    <>
      <Paths d={["M8.5 7h7a1 1 0 0 1 1 1v4h-9V8a1 1 0 0 1 1-1Z", "M5.5 13.5h13a1 1 0 0 1 0 2h-13a1 1 0 0 1 0-2Z"]} />
      <Base />
    </>
  ),
  "meeting-chairs": (
    <Paths d={["M8 3h8a1 1 0 0 1 1 1v7H7V4a1 1 0 0 1 1-1Z", "M5 9v5.5 M19 9v5.5", "M6.5 11h11v3.5h-11Z", "M8 14.5V21 M16 14.5V21"]} />
  ),
  "secretary-task-office-chairs-malaysia": (
    <>
      <Paths d={["M9 6h6v4.5H9Z", "M6.5 12.5h11a1 1 0 0 1 0 2h-11a1 1 0 0 1 0-2Z", "M12 14.5V18", "M7 19.5h10"]} />
      <circle cx="8" cy="21" r=".9" />
      <circle cx="16" cy="21" r=".9" />
      <circle cx="12" cy="21" r=".9" />
    </>
  ),
  "classic-retro-office-chairs-malaysia": (
    <Paths d={["M8 3h8v9H8Z", "M10.7 3v9 M13.3 3v9", "M6.5 12h11v2.5h-11Z", "M8 14.5V21 M16 14.5V21"]} />
  ),
  "visitor-office-chairs-malaysia": (
    <Paths d={["M8 3h7.5a1 1 0 0 1 1 1v7H8Z", "M6 13h12v2.2H6Z", "M7.5 15.2 6 21 M16.5 15.2 18 21"]} />
  ),
  "training-classroom-chairs-malaysia": (
    <Paths d={["M4 3h7v9H4Z", "M4 12h9.5v3H4Z", "M5 15v6 M12.5 15v6", "M13.5 11h7v2h-7Z", "M12 11.5h1.5"]} />
  ),
  "cafe-banquet-chairs": (
    <Paths d={["M7 10a5 5 0 0 1 10 0", "M6 12h12", "M7.5 12 7 21 M16.5 12l.5 9", "M7.2 17h9.6"]} />
  ),
  "bar-stools-malaysia": (
    <>
      <rect x="6.5" y="4.5" width="11" height="3.2" rx="1.6" />
      <Paths d={["M9 7.7 7.5 21 M15 7.7 16.5 21 M12 7.7V21", "M8.3 14.5h7.4"]} />
    </>
  ),
  "auditorium-chairs": (
    <Paths d={["M8 3h8a1 1 0 0 1 1 1v9H7V4a1 1 0 0 1 1-1Z", "M4 11h3v6 M20 11h-3v6", "M7 15h10v2.5H7Z", "M12 17.5V21 M8.5 21h7"]} />
  ),

  /* ---------- Desks & tables ---------- */
  "standard-office-desk": (
    <Paths d={["M3 7h18v2.5H3Z", "M5 9.5V20", "M13 9.5h6V20h-6Z", "M13 14.7h6"]} />
  ),
  "l-shape-office-table": <Paths d={["M4 4h16v6.5h-9.5V20H4Z", "M7 7.5h10"]} />,
  "director-s-desk": (
    <Paths d={["M2 7h20v2.5H2Z", "M4 9.5h5V20H4Z M15 9.5h5V20h-5Z", "M9 12.5h6", "M6.5 13.5h.01 M17.5 13.5h.01 M6.5 17h.01 M17.5 17h.01"]} />
  ),
  "office-table-combo-sets": (
    <Paths d={["M2 8h14v2.5H2Z", "M4 10.5V20 M14 10.5V20", "M17.5 12.5H22V20h-4.5Z", "M17.5 16.2H22"]} />
  ),
  "height-adjustable-desk-standing-desk": (
    <Paths d={["M4 11h16v2.5H4Z", "M7 13.5V20 M17 13.5V20", "M5 20h4 M15 20h4", "M12 2.5v6", "M10.5 4 12 2.5 13.5 4", "M10.5 7 12 8.5 13.5 7"]} />
  ),
  "steel-pedestal-desk": (
    <Paths d={["M3 7h18v2.5H3Z", "M3.5 9.5h6.5V20H3.5Z", "M3.5 13.2H10 M3.5 16.6H10", "M6.2 11.4h.8 M6.2 14.9h.8 M6.2 18.3h.8", "M20 9.5V20"]} />
  ),
  "reception-counter-tables": (
    <Paths d={["M2.5 11h19", "M4 11v9h16v-9", "M9 14v3.5 M15 14v3.5", "M9.5 9a2.5 2.5 0 0 1 5 0", "M8.5 9h7"]} />
  ),
  "foldable-office-training-tables": (
    <Paths d={["M3 7h18v2H3Z", "M6 9l12 11 M18 9 6 20", "M4.5 20h3 M16.5 20h3"]} />
  ),
  "office-classroom-training-table": (
    <Paths d={["M3 7h18v2.2H3Z", "M5 9.2V20 M19 9.2V20", "M7.5 9.2v4.8h9V9.2", "M5 17.5h14"]} />
  ),
  "cafe-banquet-tables": (
    <>
      <ellipse cx="12" cy="8" rx="8.5" ry="2.8" />
      <Paths d={["M12 10.8V20", "M8 20.5h8"]} />
    </>
  ),

  /* ---------- Workstations ---------- */
  "1-3-seater-workstation-prices-are-negotiable": <Paths d={["M3 8h18v8H3Z", "M9 8v8 M15 8v8"]} />,
  "4-5-seater-workstation-prices-are-negotiable": <Paths d={["M5 5h14v14H5Z", "M12 5v14 M5 12h14"]} />,
  "6-7-seater-workstation-prices-are-negotiable": <Paths d={["M3 6h18v12H3Z", "M9 6v12 M15 6v12 M3 12h18"]} />,
  "8-seater-or-more-workstation-prices-are-negotiable": <Paths d={["M2 7h20v10H2Z", "M7 7v10 M12 7v10 M17 7v10 M2 12h20"]} />,
  "office-workstation-accessories": <Paths d={["M9 3v4 M15 3v4", "M6 7h12v3.5a6 6 0 0 1-12 0Z", "M12 16.5V21"]} />,
  "office-partitions": <Paths d={["M4 5h7v13H4Z M13 5h7v13h-7Z", "M5.5 18v2.5 M9.5 18v2.5 M14.5 18v2.5 M18.5 18v2.5", "M4 9h7 M13 9h7"]} />,

  /* ---------- Meeting & conference ---------- */
  "table-length-900mm-to-2900mm": (
    <>
      <rect x="6" y="8" width="12" height="8" rx="2" />
      <Ticks y={5.5} from={9} to={15} n={2} />
      <Ticks y={18.5} from={9} to={15} n={2} />
    </>
  ),
  "table-length-3000mm-to-4500mm": (
    <>
      <rect x="2.5" y="9" width="19" height="6" rx="2" />
      <Ticks y={6} from={6} to={18} n={4} />
      <Ticks y={18} from={6} to={18} n={4} />
    </>
  ),
  "length-20ft-6000mm-above": (
    <>
      <rect x="1.5" y="9.5" width="21" height="5" rx="2" />
      <Ticks y={6.5} from={4} to={20} n={6} />
      <Ticks y={17.5} from={4} to={20} n={6} />
    </>
  ),

  /* ---------- Sofas ---------- */
  "1-seater-office-sofa": <Sofa n={1} />,
  "2-seater-office-sofa": <Sofa n={2} />,
  "3-seater-or-more-office-sofa": <Sofa n={3} />,
  "coffee-table": (
    <>
      <rect x="3" y="8.5" width="18" height="3.2" rx="1.6" />
      <Paths d={["M6 11.7 5 20 M18 11.7l1 8.3", "M7 16.5h10"]} />
    </>
  ),

  /* ---------- Lounge & waiting ---------- */
  "lounge-chairs-benches": (
    <Paths d={["M6.5 4 9.5 14", "M9.5 14H19v2.5H9.5Z", "M11.5 10.5h6V14", "M11.5 16.5V21 M17 16.5V21"]} />
  ),
  "link-chairs-waiting-benches-malaysia": (
    <Paths d={["M3 8h5v5H3Z M9.5 8h5v5h-5Z M16 8h5v5h-5Z", "M2 14.5h20", "M5.5 14.5V20 M12 14.5V20 M18.5 14.5V20"]} />
  ),

  /* ---------- Wooden storage ---------- */
  "low-height-office-cabinets": <Paths d={["M3 11h18v9H3Z", "M12 11v9", "M10 14.5v2 M14 14.5v2"]} />,
  "low-height-cabinet-combinations": <Paths d={["M2.5 10h9v10h-9Z", "M11.5 10h10v10h-10Z", "M11.5 15h10", "M7 13v3", "M16.5 12.4h.01 M16.5 17.5h.01"]} />,
  "medium-height-office-cabinets": <Paths d={["M5 6h14v14H5Z", "M5 11h14", "M12 11v9", "M10 14.5v2 M14 14.5v2"]} />,
  "full-high-height-office-cabinets": <Paths d={["M6 2.5h12v18H6Z", "M12 8.5v12", "M6 8.5h12", "M6 14.5h12", "M10 11.5h.01 M14 11.5h.01 M10 17.5h.01 M14 17.5h.01"]} />,
  "mobile-fixed-pedestals": (
    <>
      <Paths d={["M7 3.5h10v14H7Z", "M7 8.2h10 M7 12.8h10", "M11 5.9h2 M11 10.5h2 M11 15.1h2"]} />
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="15" cy="20" r="1.4" />
    </>
  ),

  /* ---------- Steel storage ---------- */
  "steel-cabinets-cupboards-mobile-compactors": (
    <>
      <Paths d={["M5 3h14v17H5Z", "M12 3v17", "M6.5 20v1.5 M17.5 20v1.5", "M10 11v3 M14 11v3"]} />
    </>
  ),
  "steel-lockers": <Paths d={["M3 4h18v16H3Z", "M9 4v16 M15 4v16", "M5 7h2 M11 7h2 M17 7h2", "M7.5 12v2.5 M13.5 12v2.5 M19.5 12v2.5"]} />,
  "mobile-compactors": <Paths d={["M3 4h6v14H3Z M11 4h6v14h-6Z", "M2 20.5h20", "M19 10l2.5 2.5L19 15"]} />,

  /* ---------- Safes ---------- */
  "richman-safes-series": (
    <>
      <Paths d={["M4 4h16v15H4Z", "M7 19v1.8 M17 19v1.8", "M12 8v1.2 M12 13.8V15 M8.7 11.5h1.2 M14.1 11.5h1.2"]} />
      <circle cx="12" cy="11.5" r="3.3" />
    </>
  ),
  "moem-safe-series": (
    <>
      <Paths d={["M4 4h16v15H4Z", "M7 19v1.8 M17 19v1.8", "M7.5 7.5h5v3h-5Z", "M8 13.5h.01 M10 13.5h.01 M12 13.5h.01 M8 16h.01 M10 16h.01 M12 16h.01", "M16 8v8"]} />
    </>
  ),
  "chubbsafes-series": (
    <>
      <Paths d={["M4 3.5h16v16H4Z", "M7 19.5v1.5 M17 19.5v1.5", "M7 6.5h10v10H7Z", "M15.2 11.5H19"]} />
      <circle cx="12" cy="11.5" r="1.6" />
    </>
  ),

  /* ---------- Pods ---------- */
  "office-phone-booth-open-pods": (
    <Paths d={["M6 3h12a1 1 0 0 1 1 1v16H5V4a1 1 0 0 1 1-1Z", "M8.5 6h7v9h-7Z", "M3.5 20h17", "M17 11.5v2"]} />
  ),

  /* ---------- Whiteboards & presentation ---------- */
  "writing-boards": <Paths d={["M3 4h18v12H3Z", "M6.5 11l3-3.5 3 3.5 3-3.5 2 2", "M7 19.5h10"]} />,
  "notice-boards": (
    <Paths d={["M3 4h18v15H3Z", "M6 7h5v5H6Z M13 8h5v4h-5Z", "M8.5 7h.01 M15.5 8h.01", "M7 15.5h10"]} />
  ),
  "flip-chart-furniture": <Paths d={["M6 3h12v11H6Z", "M9 6.5h6 M9 9.5h4", "M9 14l-3 7 M15 14l3 7 M12 14v7"]} />,
  "projector-screens": (
    <>
      <rect x="3" y="3" width="18" height="2.4" rx="1.2" />
      <Paths d={["M5 5.4V16h14V5.4", "M12 16v3.3", "M10.7 19.8h2.6"]} />
    </>
  ),

  /* ---------- Office essentials ---------- */
  "lectern-rostrum": <Paths d={["M5 4h14l-2 5H7Z", "M7 9h10v8H7Z", "M9 17v3.5 M15 17v3.5", "M7.5 20.5h9"]} />,
  "paper-shredder-machines": <Paths d={["M4 4h16v6H4Z", "M8 7h8", "M6 10v10h12V10", "M9 13v4 M12 13v5 M15 13v4"]} />,
  "signage-display-equipments": (
    <>
      <circle cx="6" cy="5" r="1.4" />
      <circle cx="18" cy="5" r="1.4" />
      <Paths d={["M6 6.4V20 M18 6.4V20", "M4 20h4 M16 20h4", "M7.4 8h9.2v3H7.4Z"]} />
    </>
  ),
  "storage-equipments-trolleys": (
    <>
      <Paths d={["M4 7h16 M4 14h16", "M6 7v12 M18 7v12", "M18 7h3", "M8 10h5v4H8Z"]} />
      <circle cx="6" cy="20.5" r="1.3" />
      <circle cx="18" cy="20.5" r="1.3" />
    </>
  ),
  "architecture-tools-furniture": <Paths d={["M5 15l3-8h12l-3 8Z", "M8 15v5.5 M17 15v5.5", "M9.5 12.5h5l-5-3.5Z"]} />,

  /* ---------- Departments (used on the "All products" page) ---------- */
  "office-work-chairs-malaysia": (
    <>
      <Paths d={["M9 3h6a2 2 0 0 1 2 2v6.5H7V5a2 2 0 0 1 2-2Z", "M5.5 13.5h13a1 1 0 0 1 0 2h-13a1 1 0 0 1 0-2Z"]} />
      <Base />
    </>
  ),
  "office-desks-tables": <Paths d={["M3 7h18v2.5H3Z", "M5 9.5V20", "M13 9.5h6V20h-6Z", "M13 14.7h6"]} />,
  "office-workstations": <Paths d={["M3 6h18v12H3Z", "M9 6v12 M15 6v12 M3 12h18"]} />,
  "meeting-conference-table": (
    <>
      <rect x="2.5" y="9" width="19" height="6" rx="2" />
      <Ticks y={6} from={6} to={18} n={4} />
      <Ticks y={18} from={6} to={18} n={4} />
    </>
  ),
  "office-sofas-bench-seating-malaysia": <Sofa n={2} />,
  "lounge-waiting-seating": (
    <Paths d={["M3 8h5v5H3Z M9.5 8h5v5h-5Z M16 8h5v5h-5Z", "M2 14.5h20", "M5.5 14.5V20 M12 14.5V20 M18.5 14.5V20"]} />
  ),
  "office-wooden-storage": <Paths d={["M5 6h14v14H5Z", "M5 11h14", "M12 11v9", "M10 14.5v2 M14 14.5v2"]} />,
  "steel-storage": <Paths d={["M3 4h18v16H3Z", "M9 4v16 M15 4v16", "M5 7h2 M11 7h2 M17 7h2", "M7.5 12v2.5 M13.5 12v2.5 M19.5 12v2.5"]} />,
  "security-safe-box": (
    <>
      <Paths d={["M4 4h16v15H4Z", "M7 19v1.8 M17 19v1.8"]} />
      <circle cx="12" cy="11.5" r="3.3" />
    </>
  ),
  "whiteboards-presentation": <Paths d={["M3 4h18v12H3Z", "M6.5 11l3-3.5 3 3.5 3-3.5 2 2", "M7 19.5h10"]} />,
  "office-school-equipments": <Paths d={["M4 4h16v6H4Z", "M8 7h8", "M6 10v10h12V10", "M9 13v4 M12 13v5 M15 13v4"]} />,
};

/** Fallback: a simple box, so a new sub-category never ends up without an icon. */
const fallback = <Paths d={["M4 8 12 4l8 4v8l-8 4-8-4Z", "M4 8l8 4 8-4", "M12 12v8"]} />;

/** Safes brands show their logo instead of a line icon. */
export const BRAND_LOGOS: Record<string, string> = {
  "richman-safes-series": "/brands/richman.png",
  "moem-safe-series": "/brands/moem.png",
  "chubbsafes-series": "/brands/chubbsafes.png",
};

export function FacetIcon({ slug, className = "h-5 w-5" }: { slug: string; className?: string }) {
  if (BRAND_LOGOS[slug]) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={BRAND_LOGOS[slug]} alt="" width={72} height={24} className="h-6 w-[72px] shrink-0 object-contain object-left" />
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden
    >
      {icons[slug] ?? fallback}
    </svg>
  );
}

/** Pill shared by the sub-category links and the in-page filter tiles. Never truncates its title. */
export function facetPillClass(active: boolean, slug?: string) {
  // Logo pills stay white (the logos are coloured, so a blue fill would hide them); active = brand outline.
  const logo = slug ? !!BRAND_LOGOS[slug] : false;
  const look = logo
    ? active
      ? "bg-white text-brand ring-2 ring-brand"
      : "bg-white text-ink ring-1 ring-line hover:ring-ink/30"
    : active
      ? "bg-brand text-white"
      : "bg-surface text-ink hover:bg-ink/5";
  return `tabular flex h-11 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3.5 text-[13.5px] font-semibold transition ${look}`;
}
export const facetRowClass =
  "no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0";
export const allIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0" aria-hidden>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
  </svg>
);
