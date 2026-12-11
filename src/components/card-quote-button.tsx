"use client";

import Link from "next/link";
import { useQuote } from "./quote-store";
import { podSeats } from "@/lib/ace-order";
import { noFreeDeliveryDepts } from "@/lib/site";
import { cleanName } from "./product-card";

type Props = {
  slug: string;
  name: string;
  price: number | null;
  image: string | null;
  dept?: string;
  needsOptions?: boolean;
};

const base =
  "flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-accent text-[13px] font-semibold text-white shadow-sm transition hover:bg-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2";

/** Hover button on a product card. Only products with nothing to choose go straight into the quote basket. */
export function CardQuoteButton({ slug, name, price, image, dept, needsOptions }: Props) {
  const { add } = useQuote();
  if (podSeats(slug) != null) {
    return (
      <Link href={`/products/${slug}`} className={base}>
        Enquire
      </Link>
    );
  }
  if (needsOptions || price == null) {
    return (
      <Link href={`/products/${slug}`} className={base}>
        Choose options
      </Link>
    );
  }
  return (
    <button
      type="button"
      className={base}
      onClick={() =>
        add({ slug, name: cleanName(name), image, opts: {}, price, noFreeDelivery: dept ? noFreeDeliveryDepts.includes(dept) : false })
      }
    >
      Add to quote
    </button>
  );
}
