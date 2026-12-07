"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ImageLightbox } from "./image-lightbox";

export type SupplyPhoto = { src: string; caption: string; slug: string };

/**
 * Past-supply photos for one product, as a carousel: up to 4 photos in view on desktop (2 on phones),
 * scroll by dragging with the mouse, swiping, or the arrow buttons. Client names are never shown.
 */
export function PodSupplyGallery({ photos, portrait = false }: { photos: SupplyPhoto[]; portrait?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, photos.length]);

  if (photos.length === 0) return null;

  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  const arrow = "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-ink text-lg text-white shadow transition hover:bg-brand disabled:pointer-events-none disabled:opacity-0";

  return (
    <section className="mt-20 border-t border-line pt-12" aria-labelledby="supply-h">
      <h2 id="supply-h" className="text-2xl font-semibold tracking-tight md:text-[30px]">Installed in offices across Malaysia</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted">A look at this pod in our clients&apos; offices. Drag or use the arrows to see more.</p>

      <div className="relative mt-8">
        <div
          ref={track}
          onScroll={measure}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || !track.current) return;
            drag.current = { down: true, moved: false, x: e.clientX, left: track.current.scrollLeft };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d.down || !track.current) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 5) d.moved = true;
            if (d.moved) track.current.scrollLeft = d.left - dx;
          }}
          onPointerUp={() => {
            drag.current.down = false;
          }}
          onPointerLeave={() => {
            drag.current.down = false;
          }}
          className="flex cursor-grab gap-3 overflow-x-auto [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => {
                if (drag.current.moved) {
                  drag.current.moved = false;
                  return;
                }
                setOpen(i);
              }}
              onDragStart={(e) => e.preventDefault()}
              aria-label={`Enlarge photo ${i + 1} of ${photos.length}`}
              className={`group relative shrink-0 basis-[calc((100%-0.75rem)/2)] overflow-hidden rounded-2xl bg-line lg:basis-[calc((100%-2.25rem)/4)] ${portrait ? "aspect-[3/4]" : "aspect-[4/3]"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.caption} loading="lazy" draggable={false} className="h-full w-full select-none object-cover transition duration-500 group-hover:scale-[1.04]" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-3 pt-8 text-left text-xs font-medium text-white">{p.caption}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => page(-1)} disabled={edge.start} aria-label="Previous photos" className={`${arrow} left-2`}>‹</button>
        <button type="button" onClick={() => page(1)} disabled={edge.end} aria-label="Next photos" className={`${arrow} right-2`}>›</button>
      </div>

      {open !== null && (
        <ImageLightbox images={photos.map((p) => p.src)} index={open} alt={photos[open].caption} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}
