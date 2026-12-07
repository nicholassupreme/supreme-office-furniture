import Link from "next/link";
import { IconArrow } from "@/components/icons";
import { ACE_COLUMNS, ACE_ROWS } from "@/data/ace-compare";
import { allProducts, getProduct } from "@/lib/catalog";
import { acePods, podDept, rm, waLink } from "@/lib/site";

/** Slug prefix that groups every layout of one Ace series, so "From" is the cheapest layout. */
const FAMILY: Record<string, string> = {
  uno: "ace-uno",
  plus: "ace-plus",
  flex: "ace-flex",
  duo: "ace-flex-duo",
  meet: "ace-meet",
  hub: "ace-hub",
};

/** Homepage card photo overrides (local files in /public), used instead of the product's first gallery image. */
const CARD_IMAGE: Record<string, string> = {
  meet: "/ace/meet-home-card.webp",
  flex: "/ace/flex-home-card.webp",
};

const rowValue = (label: string, id: string) =>
  ACE_ROWS.find(([l]) => l === label)?.[1][id];

/** Homepage "Office pods" band: one card per Ace series, 1 to 6 seater, photos and prices from the catalogue. */
export function HomePods() {
  const products = allProducts().filter((p) => p.dept === podDept);

  const cards = ACE_COLUMNS.map((col) => {
    const main = getProduct(col.slug);
    const prefix = FAMILY[col.id];
    const family = products.filter(
      (p) => p.slug.startsWith(prefix) && !(col.id === "flex" && p.slug.startsWith("ace-flex-duo")),
    );
    const prices = family.map((p) => p.price).filter((n): n is number => n != null && n > 0);
    const size = rowValue("External size (W × D × H, mm)", col.id)?.split(" × ");
    return {
      id: col.id,
      name: col.short,
      href: `/products/${col.slug}`,
      image: CARD_IMAGE[col.id] ?? main?.images[0] ?? null,
      seats: rowValue("Seats", col.id) ?? "",
      footprint: size ? `${size[0]} × ${size[1]} mm` : null,
      from: prices.length ? rm(Math.min(...prices)) : null,
      layouts: family.length,
    };
  });

  return (
    <section className="mx-auto mt-20 max-w-[1320px] px-4 md:mt-28 md:px-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-oak">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ace-pods-logo.webp" alt="Ace Pods" className="h-6 w-auto" />
            <span className="sr-only">Ace Pods</span>
          </p>
          <h2 className="mt-3 text-[28px] font-semibold tracking-[-0.025em] md:text-4xl">Office pods</h2>
          <p className="mt-2 text-muted">Quiet acoustic pods for 1 to 6 people, from calls to team meetings.</p>
        </div>
        <Link
          href={`/collections/${podDept}`}
          className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand sm:inline-flex"
        >
          View all pods <IconArrow />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-2.5 md:gap-3 lg:grid-cols-3 lg:gap-4">
        {cards.map((c) => (
          <Link
            key={c.id}
            href={c.href}
            className="group flex flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-line/70 transition duration-300 hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.2)]"
          >
            <div className="relative flex aspect-[4/3] items-center justify-center border-b border-line/70 bg-white">
              {c.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.image}
                  alt={`${c.name} acoustic office pod`}
                  loading="lazy"
                  className="h-[88%] w-[82%] object-contain transition duration-500 group-hover:scale-105"
                />
              )}
              <span className="absolute left-3 top-3 rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-ink-2">
                {c.seats}
              </span>
            </div>
            <div className="flex flex-1 flex-col px-3 pb-3.5 pt-3 sm:px-4 sm:pb-4 sm:pt-3.5">
              <p className="text-base font-semibold tracking-tight group-hover:text-brand sm:text-lg">{c.name}</p>
              {c.footprint && <p className="mt-0.5 text-xs text-muted sm:text-sm">{c.footprint} footprint</p>}
              <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                {c.from && (
                  <p className="whitespace-nowrap text-sm text-ink-2">
                    From <span className="font-semibold text-ink">{c.from}</span>
                  </p>
                )}
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  <span className="hidden sm:inline">View</span> <IconArrow />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          href={waLink("Hi Ace Pods, I'd like help choosing a pod size.", acePods.phone)}
          target="_blank" rel="noopener noreferrer"
          className="rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:brightness-95"
        >
          WhatsApp Us
        </a>
        <a href={`tel:+${acePods.phone}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-ink">
          Call Us
        </a>
        <span className="text-sm text-muted">Not sure which size? Pod enquiries go straight to the Ace Pods team.</span>
      </div>
      <Link href={`/collections/${podDept}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold sm:hidden">
        View all pods <IconArrow />
      </Link>
    </section>
  );
}
