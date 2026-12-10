"use client";

import { useEffect, useState } from "react";

const PHOTOS = Array.from({ length: 14 }, (_, i) => `https://supreme-media.nicholas-495.workers.dev/site/hero/office-${String(i + 1).padStart(2, "0")}.webp`);
const INTERVAL_MS = 3000;

/**
 * Hero photo that crossfades through office interiors every 3 seconds.
 * Renders into the existing hero photo box (same size and overlays as before).
 * The first photo is what the server renders; reduced-motion users keep it static.
 */
export function HeroPhotos() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Warm the cache so each swap is instant
    PHOTOS.slice(1).forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
    const id = setInterval(() => setIndex((i) => (i + 1) % PHOTOS.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {PHOTOS.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={i === 0 ? "Office interiors furnished by Supreme Office Furniture" : ""}
          aria-hidden={i !== index}
          fetchPriority={i === 0 ? "high" : "auto"}
          loading={i === 0 ? "eager" : "lazy"}
          className={`hero-photo absolute inset-0 h-full w-full object-cover object-[70%_50%] transition-opacity duration-700 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}
