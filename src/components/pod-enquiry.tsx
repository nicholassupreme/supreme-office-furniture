"use client";

import { IconWhatsApp } from "./icons";
import { acePods, waLink } from "@/lib/site";
import { track } from "@/lib/analytics";

/** Pod enquiries go straight to the Ace Office Pods number (WhatsApp or call), never the quote basket. */
export function PodEnquiry({ slug, name, optText }: { slug: string; name: string; optText?: string }) {
  const msg = `Hi Ace Pods, I'm interested in: ${name}${optText ? ` (${optText})` : ""}. https://www.supreme.com.my/products/${slug}`;
  const ev = (method: "whatsapp" | "call") => track("pod_enquiry", { method, product: slug, page_path: typeof window !== "undefined" ? window.location.pathname : undefined });
  return (
    <div className="mt-6">
      <a
        href={waLink(msg, acePods.phone)}
        onClick={() => ev("whatsapp")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-wa text-sm font-semibold text-white transition hover:bg-wa-ink"
      >
        <IconWhatsApp className="h-4 w-4 text-white" /> WhatsApp Us
      </a>
      <a
        href={`tel:+${acePods.phone}`}
        onClick={() => ev("call")}
        target="_blank" rel="noopener noreferrer"
        className="mt-3 flex h-12 items-center justify-center rounded-full bg-accent text-sm font-semibold text-white transition hover:bg-accent-ink"
      >
        Call Us
      </a>
      <p className="mt-3 text-center text-[13px] text-muted">Pod enquiries are handled directly by the Ace Pods team.</p>
    </div>
  );
}
