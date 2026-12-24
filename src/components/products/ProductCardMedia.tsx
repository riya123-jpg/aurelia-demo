"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProductImage } from "@/types/product";

type ProductCardMediaProps = {
  primaryImage?: ProductImage;
  secondaryImage?: ProductImage;
  productName: string;
};

const cardSizes = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

/**
 * Renders the fixed 4:5 product card image frame with a neutral skeleton while
 * loading and graceful error fallback. Genuine secondary photographs crossfade
 * via opacity only (300ms ease-in-out); single-shoot items stay completely static.
 */
export function ProductCardMedia({
  primaryImage,
  secondaryImage,
  productName,
}: ProductCardMediaProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [secondaryFailed, setSecondaryFailed] = useState(false);
  const primaryRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = primaryRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [primaryImage?.src]);

  if (!primaryImage || failed) {
    return (
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-line/70 bg-cream/45 px-4 text-center">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted">
            {!primaryImage
              ? "Product photograph pending"
              : "Image unavailable"}
          </p>
          {failed && (
            <p className="mt-1.5 font-serif text-lg text-ink">{productName}</p>
          )}
        </div>
      </div>
    );
  }

  const hasSecondary = Boolean(secondaryImage && !secondaryFailed);

  return (
    <div className="relative aspect-[4/5] overflow-hidden border border-line/70 bg-stone transition-colors duration-300 ease-in-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:border-brass group-focus-visible:border-brass">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cream/75 motion-safe:animate-pulse motion-reduce:animate-none"
        />
      )}

      <Image
        ref={primaryRef}
        src={primaryImage.src}
        alt={primaryImage.alt}
        fill
        sizes={cardSizes}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setLoaded(true);
          setFailed(true);
        }}
        className={`object-cover object-center transition-opacity duration-300 ease-in-out motion-reduce:transition-none ${
          loaded ? "opacity-100" : "opacity-0"
        } ${
          hasSecondary
            ? "[@media(hover:hover)]:group-hover:opacity-0 group-focus-visible:opacity-0"
            : ""
        }`}
      />

      {secondaryImage && !secondaryFailed ? (
        <Image
          src={secondaryImage.src}
          alt={secondaryImage.alt}
          fill
          sizes={cardSizes}
          onError={() => setSecondaryFailed(true)}
          className="object-cover object-center opacity-0 transition-opacity duration-300 ease-in-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      ) : null}
    </div>
  );
}
