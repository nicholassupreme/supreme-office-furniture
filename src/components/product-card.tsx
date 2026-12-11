import Link from "next/link";
import { rm } from "@/lib/site";
import { MadeInMalaysia, isMadeInMalaysia } from "./made-in-malaysia";
import { CardQuoteButton } from "./card-quote-button";
import type { CardExtras } from "@/lib/card-extras";

export type CardData = {
  slug: string;
  name: string;
  price: number | null;
  priceMax: number | null;
  image: string | null;
  dept?: string;
} & Partial<CardExtras>;

/** Strip store-specific noise like "(kindly contact us before ordering)" from card titles. */
export function cleanName(name: string) {
  return name
    .replace(/\s*[\(\-–|]\s*(kindly|please)?\s*contact us before order(ing)?\)?/i, "")
    .replace(/\s*\((pre order unit[^)]*|minimum order[^)]*)\)/i, "")
    .replace(/RectangularSized/g, "Rectangular Sized")
    .replace(/\bsingle[- ]seater\b/gi, "1 Seater")
    .trim();
}

export function ProductCard({ p, priority = false, rich = false }: { p: CardData; priority?: boolean; rich?: boolean }) {
  const from = p.priceMax != null && p.price != null && p.priceMax > p.price;
  if (rich) {
    const href = `/products/${p.slug}`;
    return (
      <article className="group relative">
        <div className="relative aspect-[10/9] overflow-hidden rounded-xl bg-white ring-1 ring-line/70 transition group-hover:ring-ink/15">
          <Link href={href} aria-label={cleanName(p.name)} className="absolute inset-0 block">
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={p.image}
                alt={p.name}
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                className={`h-full w-full object-contain ${p.slug.startsWith("ace-") ? "scale-[1.08]" : "p-4"}`}
              />
            ) : (
              <span className="grid h-full place-items-center text-sm text-muted">No image</span>
            )}
            {p.image2 && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={p.image2}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full bg-white object-cover opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
              />
            )}
          </Link>
          {isMadeInMalaysia(p.slug) && <MadeInMalaysia className="pointer-events-none absolute right-2 top-2 h-10 w-10" />}
          <div className="absolute inset-x-2.5 bottom-2.5 hidden translate-y-[calc(100%+12px)] transition-transform duration-200 group-focus-within:translate-y-0 group-hover:translate-y-0 [@media(hover:hover)]:block">
            <CardQuoteButton slug={p.slug} name={p.name} price={p.price} image={p.image} dept={p.dept} needsOptions={p.needsOptions} />
          </div>
        </div>
        <div className="mt-2.5 px-0.5">
          <Link href={href} className="line-clamp-2 min-h-[2.7em] text-[13.5px] font-medium leading-[1.35] text-ink hover:text-brand">
            {cleanName(p.name)}
          </Link>
          <div className="mt-0.5 flex h-4 items-center justify-between gap-2">
            <p className="truncate text-xs text-muted">{p.dims ?? ""}</p>
            <div className="flex shrink-0 items-center gap-1" aria-hidden>
              {(p.dots ?? []).map((hex) => (
                <span key={hex} className="h-3 w-3 rounded-full ring-1 ring-black/15" style={{ background: hex }} />
              ))}
            </div>
          </div>
          <p className="tabular mt-1.5 text-[15px] font-semibold text-ink">
            {from && <span className="font-normal text-muted">From </span>}
            {rm(p.price)}
          </p>
        </div>
      </article>
    );
  }
  return (
    <Link href={`/products/${p.slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-white ring-1 ring-line/70 transition group-hover:ring-ink/15">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.image}
            alt={p.name}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={`h-full w-full object-contain transition duration-500 ${p.slug.startsWith("ace-") ? "scale-[1.08] group-hover:scale-[1.12]" : "p-5 group-hover:scale-[1.04]"}`}
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-muted">No image</div>
        )}
        {isMadeInMalaysia(p.slug) && <MadeInMalaysia className="absolute bottom-2.5 right-2.5 h-11 w-11" />}
      </div>
      <div className="mt-3 px-0.5">
        <p className="line-clamp-3 text-[14.5px] font-medium leading-snug text-ink group-hover:text-brand">
          {cleanName(p.name)}
        </p>
        <p className="tabular mt-1.5 text-[14px] text-ink-2">
          {from && <span className="text-muted">From </span>}
          {rm(p.price)}
        </p>
      </div>
    </Link>
  );
}
