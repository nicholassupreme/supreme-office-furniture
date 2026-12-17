"use client";

import Link from "next/link";
import { useState } from "react";
import { IconArrow } from "@/components/icons";

export type CategoryItem = {
  slug: string;
  label: string;
  count: number;
  img: string | null;
};

export type FeaturedPod = {
  slug: string;
  label: string;
  seats: string;
  price: string | null;
  img: string | null;
};

export type CategoryGroup = {
  title: string;
  slug: string;
  count: number;
  img: string | null;
  shopAll: { slug: string; label: string }[];
  items: CategoryItem[];
  /** Pods: product cards shown instead of sub-category tiles. */
  featured?: FeaturedPod[];
  viewMore?: { slug: string; label: string };
};

/** One photo box used everywhere in this block, so every picture is the same size (4:3). */
function Photo({ src, className = "", eager = false }: { src: string | null; className?: string; eager?: boolean }) {
  return (
    <div className={`flex items-center justify-center bg-white ${className}`}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          loading={eager ? "eager" : "lazy"}
          className="h-[86%] w-[78%] object-contain"
        />
      )}
    </div>
  );
}

/**
 * Homepage "Shop by category".
 * Desktop: category list on the left (hover or click to switch), sub-category photos on the right.
 * Phone: a plain 2-column grid of category photos.
 */
export function HomeCategoryBrowser({ groups }: { groups: CategoryGroup[] }) {
  const [active, setActive] = useState(0);
  // Photos load lazily until the visitor first touches the list; after that, switching panels loads them straight away (no blank tiles).
  const [touched, setTouched] = useState(false);
  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };
  const g = groups[active];

  return (
    <>
      {/* Phone and tablet */}
      <div className="mt-8 grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3 lg:hidden">
        {groups.map((c) => (
          <Link
            key={c.slug}
            href={`/collections/${c.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-line/70"
          >
            <Photo src={c.img} className="aspect-[4/3] border-b border-line/70" />
            <div className="flex items-baseline justify-between gap-2 px-3 py-2.5">
              <span className="text-[15px] font-semibold tracking-tight">{c.title}</span>
              <span className="text-xs text-muted">{c.count}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Desktop */}
      <div className="mt-8 hidden items-start gap-6 lg:flex">
        <div role="tablist" aria-label="Categories" className="flex w-[340px] flex-none flex-col gap-2">
          {groups.map((c, i) => {
            const on = i === active;
            return (
              <button
                key={c.slug}
                type="button"
                role="tab"
                id={`cat-tab-${i}`}
                aria-selected={on}
                aria-controls="cat-panel"
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                onClick={() => pick(i)}
                className={`flex h-16 items-center gap-3.5 rounded-xl border p-2 pr-4 text-left transition-colors ${
                  on
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-surface text-ink hover:border-brand/40"
                }`}
              >
                <Photo src={c.img} className="h-12 w-16 flex-none rounded-lg" />
                <span className="flex-1 text-base font-semibold">{c.title}</span>
                <span className={`text-[13px] ${on ? "text-white" : "text-muted"}`}>{c.count}</span>
              </button>
            );
          })}
        </div>

        <div
          id="cat-panel"
          role="tabpanel"
          aria-labelledby={`cat-tab-${active}`}
          className="flex min-w-0 flex-1 flex-col rounded-2xl bg-surface p-6 ring-1 ring-line/70"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-2xl font-bold tracking-tight">{g.title}</h3>
            <div className="flex flex-wrap justify-end gap-x-5 gap-y-1">
              {g.shopAll.map((l) => (
                <Link
                  key={l.slug}
                  href={`/collections/${l.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
                >
                  {l.label} <IconArrow />
                </Link>
              ))}
            </div>
          </div>
          {g.featured?.length ? (
            <>
              <div className="mt-5 grid grid-cols-3 gap-4">
                {g.featured.map((f) => (
                  <Link key={f.slug} href={`/products/${f.slug}`} className="group flex flex-col gap-2">
                    <Photo
                      src={f.img}
                      eager={touched}
                      className="aspect-[4/3] overflow-hidden rounded-xl border border-line/70 [&_img]:transition [&_img]:duration-500 group-hover:[&_img]:scale-105"
                    />
                    <div className="flex items-baseline justify-between gap-2 text-[15px]">
                      <span className="font-semibold group-hover:text-brand">{f.label}</span>
                      <span className="text-[13px] text-muted">{f.seats}</span>
                    </div>
                    {f.price && <span className="text-[15px] font-bold">{f.price}</span>}
                  </Link>
                ))}
              </div>
              {g.viewMore && (
                <Link
                  href={`/collections/${g.viewMore.slug}`}
                  className="mx-auto mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-[15px] font-semibold text-white transition hover:opacity-90"
                >
                  {g.viewMore.label} <IconArrow />
                </Link>
              )}
            </>
          ) : (
            <div className="mt-5 grid grid-cols-3 gap-4">
              {g.items.map((it) => (
                <Link key={it.slug} href={`/collections/${it.slug}`} className="group flex flex-col gap-2">
                  <Photo
                    src={it.img}
                    eager={touched}
                    className="aspect-[4/3] overflow-hidden rounded-xl border border-line/70 [&_img]:transition [&_img]:duration-500 group-hover:[&_img]:scale-105"
                  />
                  <div className="flex items-baseline justify-between gap-2 text-[15px]">
                    <span className="font-semibold group-hover:text-brand">{it.label}</span>
                    <span className="text-[13px] text-muted">{it.count}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
