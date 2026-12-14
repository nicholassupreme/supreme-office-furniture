"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ProductCard, type CardData } from "./product-card";
import { podSeats, SEAT_GROUPS } from "@/lib/ace-order";
import { COLOUR_FAMILIES, MATERIALS } from "@/lib/card-extras";
import { allIcon, FacetIcon, facetPillClass, facetRowClass } from "./facet-icons";

type Item = CardData & { subs: string[]; dept: string };
type Facet = { slug: string; name: string };

const PRICE = [
  { id: "all", label: "Any price", test: () => true },
  { id: "u500", label: "Under RM500", test: (p: number) => p < 500 },
  { id: "500-1500", label: "RM500 – 1,500", test: (p: number) => p >= 500 && p < 1500 },
  { id: "1500-5000", label: "RM1,500 – 5,000", test: (p: number) => p >= 1500 && p < 5000 },
  { id: "5000+", label: "RM5,000 and up", test: (p: number) => p >= 5000 },
];
const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name A–Z" },
];
const PAGE = 24;

/** Main length / diameter in mm from names like "1800W x 900D", "900dia mm" or "2400W x 1200D / 3000W x 1200D". */
export function tableLengthMm(name: string): number | null {
  const m = name.match(/(\d{3,4})\s*(?:W\b|dia)/i);
  return m ? Number(m[1]) : null;
}
const mmToFt = (mm: number) => {
  const ft = mm / 304.8;
  return `${Number.isInteger(Math.round(ft * 10) / 10) ? Math.round(ft) : (Math.round(ft * 10) / 10).toFixed(1)}ft`;
};

export function CollectionBrowser({
  items,
  facets,
  facetKey,
  aceFirst = false,
  seatChips = false,
  sizeGroups = false,
  materialFilter = false,
}: {
  items: Item[];
  facets: Facet[]; // sub-categories (or departments on /collections/all)
  facetKey: "subs" | "dept";
  aceFirst?: boolean; // Ace pods first, by seater count
  seatChips?: boolean; // Office Pods: filter chips + sections by seat count
  sizeGroups?: boolean; // Meeting tables: sections by length in mm (default view)
  materialFilter?: boolean; // Chairs: PU Leather / Fabric buttons
}) {
  const [facet, setFacet] = useState<string>("all");
  const [seatKey, setSeatKey] = useState<string>("all");
  const [price, setPrice] = useState("all");
  const [colour, setColour] = useState("all");
  const [material, setMaterial] = useState("all");
  const [sort, setSort] = useState(sizeGroups ? "size" : aceFirst ? "featured" : "price-asc");
  const sorts = sizeGroups ? [{ id: "size", label: "Size: small to large" }, ...SORTS.filter((s) => s.id !== "featured")] : SORTS;
  // Small collections (safes, pods) render every product in the HTML so search engines see all of them;
  // only big collections use infinite scroll.
  const [shown, setShown] = useState(items.length <= 120 ? items.length : PAGE);
  const sentinel = useRef<HTMLDivElement>(null);

  const facetCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const it of items) {
      const keys = facetKey === "subs" ? it.subs : [it.dept];
      for (const k of keys) c[k] = (c[k] ?? 0) + 1;
    }
    return c;
  }, [items, facetKey]);

  const list = useMemo(() => {
    const pt = PRICE.find((p) => p.id === price)!.test;
    const out = items.filter(
      (it) =>
        (facet === "all" || (facetKey === "subs" ? it.subs.includes(facet) : it.dept === facet)) &&
        (!seatChips || seatKey === "all" || String(podSeats(it.slug)) === seatKey) &&
        (colour === "all" || (it.colours ?? []).includes(colour)) &&
        (material === "all" || (it.materials ?? []).includes(material)) &&
        (price === "all" || (it.price != null && pt(it.price))),
    );
    if (sort === "featured" && aceFirst) {
      out.sort((a, b) => {
        const sa = podSeats(a.slug) ?? 99, sb = podSeats(b.slug) ?? 99;
        return sa - sb || (a.price ?? 1e9) - (b.price ?? 1e9);
      });
    }
    if (sort === "size") {
      out.sort((a, b) => (tableLengthMm(a.name) ?? 1e9) - (tableLengthMm(b.name) ?? 1e9) || (a.price ?? 1e9) - (b.price ?? 1e9));
    }
    if (sort === "price-asc") out.sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
    if (sort === "price-desc") out.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [items, facet, facetKey, price, colour, material, sort, aceFirst, seatChips, seatKey]);

  const colourCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const it of items) for (const k of it.colours ?? []) c[k] = (c[k] ?? 0) + 1;
    return c;
  }, [items]);
  const materialCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const it of items) for (const k of it.materials ?? []) c[k] = (c[k] ?? 0) + 1;
    return c;
  }, [items]);
  const colourOptions = COLOUR_FAMILIES.filter((f) => colourCounts[f.id]);

  const seatCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const it of items) {
      const k = String(podSeats(it.slug));
      c[k] = (c[k] ?? 0) + 1;
    }
    return c;
  }, [items]);
  const grouped = seatChips && seatKey === "all" && sort === "featured";
  const sizeGrouped = sizeGroups && sort === "size";
  const bySize = useMemo(() => {
    if (!sizeGrouped) return [];
    const m = new Map<number | null, Item[]>();
    for (const it of list) {
      const k = tableLengthMm(it.name);
      m.set(k, [...(m.get(k) ?? []), it]);
    }
    return [...m.entries()].sort((a, b) => (a[0] ?? 1e9) - (b[0] ?? 1e9));
  }, [list, sizeGrouped]);

  const flat = !grouped && !sizeGrouped;
  const hasMore = flat && shown < list.length;

  // Infinite scroll: load the next batch shortly before the bottom sentinel scrolls into view.
  // Re-created after every batch so it fires again if the sentinel is still on screen.
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setShown((n) => n + PAGE * 2);
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, shown]);

  const visibleFacets = facets.filter((f) => facetCounts[f.slug]);
  const reset = (fn: () => void) => {
    fn();
    setShown(items.length <= 120 ? items.length : PAGE);
  };

  return (
    <div>
      {seatChips && (
        <div className="rounded-[18px] border border-line bg-surface p-4 md:p-5">
          <p className="text-sm font-semibold">Shop by seats <span className="font-normal text-muted">– how many people need to fit?</span></p>
          <div className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap">
            <Chip active={seatKey === "all"} onClick={() => reset(() => setSeatKey("all"))}>
              All pods <span className="opacity-60">{items.length}</span>
            </Chip>
            {SEAT_GROUPS.filter((g) => seatCounts[g.seats]).map((g) => (
              <Chip key={g.key} active={seatKey === g.key} onClick={() => reset(() => setSeatKey(g.key))}>
                {g.label} <span className="opacity-60">{seatCounts[g.seats]}</span>
              </Chip>
            ))}
          </div>
        </div>
      )}

      {visibleFacets.length > 1 && (
        <div className={facetRowClass}>
          <Tile active={facet === "all"} onClick={() => reset(() => setFacet("all"))} count={items.length} icon={allIcon}>
            All
          </Tile>
          {visibleFacets.map((f) => (
            <Tile key={f.slug} active={facet === f.slug} onClick={() => reset(() => setFacet(f.slug))} count={facetCounts[f.slug]} slug={f.slug} icon={<FacetIcon slug={f.slug} />}>
              {f.name}
            </Tile>
          ))}
        </div>
      )}

      <div className="sticky top-[57px] z-30 -mx-4 mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-2.5 backdrop-blur md:top-[65px] md:-mx-6 md:px-6 xl:top-[114px]">
        <div className="flex flex-wrap items-center gap-2">
          {materialFilter && MATERIALS.some((m) => materialCounts[m.id]) && (
            <div className="flex items-center gap-2" role="group" aria-label="Material">
              <span className="text-sm font-medium text-muted">Material:</span>
              {MATERIALS.filter((m) => materialCounts[m.id]).map((m) => (
                <Chip key={m.id} active={material === m.id} onClick={() => reset(() => setMaterial(material === m.id ? "all" : m.id))}>
                  {m.label} <span className="opacity-60">{materialCounts[m.id]}</span>
                </Chip>
              ))}
            </div>
          )}
          {colourOptions.length > 1 && (
            <Select
              label="Colour"
              value={colour}
              onChange={(v) => reset(() => setColour(v))}
              options={[["all", "Any colour"], ...colourOptions.map((f): [string, string] => [f.id, `${f.label} (${colourCounts[f.id]})`])]}
            />
          )}
          <Select label="Price" value={price} onChange={(v) => reset(() => setPrice(v))} options={PRICE.map((p) => [p.id, p.label])} />
          {(colour !== "all" || price !== "all" || material !== "all") && (
            <button className="h-10 px-2 text-sm font-medium text-brand underline" onClick={() => reset(() => { setColour("all"); setPrice("all"); setMaterial("all"); })}>
              Clear
            </button>
          )}
        </div>
        <div className="flex items-center gap-4">
          <p className="tabular text-sm text-muted">
            <b className="font-semibold text-ink">{list.length}</b> {list.length === 1 ? "product" : "products"}
          </p>
          <Select label="Sort" value={sort} onChange={(v) => reset(() => setSort(v))} options={sorts.map((s) => [s.id, s.label])} />
        </div>
      </div>

      {list.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-medium">No products match these filters.</p>
          <button className="mt-3 text-sm font-medium text-brand underline" onClick={() => reset(() => { setFacet("all"); setPrice("all"); setColour("all"); setMaterial("all"); setSeatKey("all"); })}>
            Clear filters
          </button>
        </div>
      ) : sizeGrouped ? (
        <div className="mt-8 flex flex-col gap-12">
          {bySize.map(([mm, rows], gi) => (
            <section key={mm ?? "other"} aria-labelledby={`size-${mm ?? "other"}`}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h2 id={`size-${mm ?? "other"}`} className="tabular rounded-lg bg-brand px-4 py-2 text-lg font-semibold text-white">
                  {mm ? `${mm}mm` : "Other sizes"}
                </h2>
                <p className="tabular text-sm text-muted">
                  {mm ? `${mmToFt(mm)} · ` : "Combination & modular sets · "}
                  {rows.length} {rows.length === 1 ? "table" : "tables"}
                </p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {rows.map((p, i) => (
                  <ProductCard key={p.slug} p={p} rich priority={gi === 0 && i < 5} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : grouped ? (
        <div className="mt-8 flex flex-col gap-12">
          {SEAT_GROUPS.map((g) => {
            const rows = list.filter((p) => podSeats(p.slug) === g.seats);
            if (!rows.length) return null;
            return (
              <section key={g.key} aria-labelledby={`seat-${g.key}`}>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <h2 id={`seat-${g.key}`} className="rounded-lg bg-brand px-4 py-2 text-lg font-semibold text-white">{g.label}</h2>
                  <p className="text-sm text-muted">{g.blurb}</p>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {rows.map((p, i) => (
                    <ProductCard key={p.slug} p={p} rich priority={g.seats === 1 && i < 5} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {list.slice(0, shown).map((p, i) => (
            <ProductCard key={p.slug} p={p} rich priority={i < 5} />
          ))}
        </div>
      )}

      {hasMore && (
        <div ref={sentinel} className="mt-12 flex flex-col items-center gap-3" aria-live="polite">
          <p className="tabular text-sm text-muted">
            Showing {shown} of {list.length}
          </p>
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-brand" aria-hidden />
          <noscript>
            <p className="text-sm text-muted">Enable JavaScript to see more products.</p>
          </noscript>
        </div>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`tabular shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[13.5px] font-medium transition ${
        active ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink-2 hover:border-ink/30"
      }`}
    >
      {children}
    </button>
  );
}

function Tile({ active, onClick, count, icon, slug, children }: { active: boolean; onClick: () => void; count: number; icon: React.ReactNode; slug?: string; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={active} className={facetPillClass(active, slug)}>
      {icon}
      <span>{children}</span>
      <span className={`text-xs font-medium ${active ? "text-white/70" : "text-muted"}`}>{count}</span>
    </button>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 appearance-none rounded-full border border-line bg-surface pl-4 pr-9 text-sm font-medium outline-none focus:border-brand"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
      <svg className="pointer-events-none absolute right-3.5 top-1/2 h-3 w-3 -translate-y-1/2 text-muted" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="m3 4.5 3 3 3-3" />
      </svg>
    </label>
  );
}
