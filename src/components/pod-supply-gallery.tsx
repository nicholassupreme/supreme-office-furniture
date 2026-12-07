"use client";

import Link from "next/link";
import { useState } from "react";
import { ImageLightbox } from "./image-lightbox";

export type SupplyPhoto = { src: string; caption: string; slug: string };

/** A small gallery of pods we've already supplied and installed for clients. Client names are never shown. */
export function PodSupplyGallery({ photos, portrait = false }: { photos: SupplyPhoto[]; portrait?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  if (photos.length === 0) return null;
  return (
    <section className="mt-20 border-t border-line pt-12" aria-labelledby="supply-h">
      <h2 id="supply-h" className="text-2xl font-semibold tracking-tight md:text-[30px]">Installed in offices across Malaysia</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted">A look at Ace pods we have supplied and installed for our clients.</p>

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Enlarge photo: ${p.caption}`}
            className={`group relative cursor-zoom-in overflow-hidden rounded-2xl bg-line ${portrait ? "aspect-[3/4]" : "aspect-[4/3]"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.caption} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-3 pt-8 text-left text-xs font-medium text-white">{p.caption}</span>
          </button>
        ))}
      </div>

      <Link href="/portfolio" className="mt-5 inline-block border-b border-ink pb-0.5 text-xs font-semibold uppercase tracking-wide hover:text-brand">
        See more projects
      </Link>

      {open !== null && (
        <ImageLightbox images={photos.map((p) => p.src)} index={open} alt={photos[open].caption} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}
