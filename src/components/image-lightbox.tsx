"use client";

import { useCallback, useEffect, useState } from "react";
import { IconClose } from "./icons";

/**
 * Full-screen image viewer. Click the image to zoom in/out (scroll or drag to pan when zoomed),
 * arrow keys / buttons to move between images, Esc or backdrop click to close.
 */
export function ImageLightbox({
  images,
  index,
  alt,
  onIndex,
  onClose,
}: {
  images: string[];
  index: number;
  alt: string;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const [zoomed, setZoomed] = useState(false);
  const count = images.length;

  const go = useCallback(
    (d: number) => {
      setZoomed(false);
      onIndex((index + d + count) % count);
    },
    [index, count, onIndex],
  );

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && count > 1) go(1);
      if (e.key === "ArrowLeft" && count > 1) go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [go, onClose, count]);

  return (
    <div className="fixed inset-0 z-[60] bg-ink/95" role="dialog" aria-modal="true" aria-label={`${alt} – enlarged image`}>
      {/* Scroll area: m-auto keeps the image centred when small and fully scrollable when zoomed */}
      <div className="absolute inset-0 flex overflow-auto" onClick={() => !zoomed && onClose()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[index]}
          alt={`${alt} ${index + 1}`}
          onClick={(e) => {
            e.stopPropagation();
            setZoomed((z) => !z);
          }}
          draggable={false}
          className={`m-auto rounded-lg bg-white object-contain ${
            zoomed
              ? "max-w-none w-[220vw] cursor-zoom-out md:w-[160vw]"
              : "max-h-[88vh] max-w-[94vw] cursor-zoom-in"
          }`}
        />
      </div>

      <button onClick={onClose} className="absolute right-4 top-4 rounded-full bg-white/15 p-3 text-white backdrop-blur hover:bg-white/25" aria-label="Close">
        <IconClose />
      </button>

      {count > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 px-4 py-3 text-xl text-white backdrop-blur hover:bg-white/25 md:left-6"
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            onClick={() => go(1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 px-4 py-3 text-xl text-white backdrop-blur hover:bg-white/25 md:right-6"
            aria-label="Next image"
          >
            ›
          </button>
        </>
      )}

      <p className="tabular pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-ink/70 px-3 py-1 text-sm text-white/80">
        {count > 1 && <>{index + 1} / {count} · </>}
        {zoomed ? "Click to zoom out" : "Click image to zoom"}
      </p>
    </div>
  );
}
