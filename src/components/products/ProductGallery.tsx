"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ProductImage } from "@/types/product";

type ProductGalleryProps = {
  images: ProductImage[];
  productName?: string;
};

export function ProductGallery({
  images,
  productName = "Product",
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [loadedSrcs, setLoadedSrcs] = useState<Record<string, boolean>>({});
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const activeImgRef = useRef<HTMLImageElement | null>(null);
  const zoomButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const active = images[activeIndex] ?? images[0];
  const hasMultiple = images.length > 1;

  useEffect(() => {
    const img = activeImgRef.current;
    if (active && img && img.complete && img.naturalWidth > 0) {
      setLoadedSrcs((prev) =>
        prev[active.src] ? prev : { ...prev, [active.src]: true },
      );
    }
  }, [active]);

  const showPrevious = () =>
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const showNext = () =>
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    if (!isZoomed) return;

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsZoomed(false);
        zoomButtonRef.current?.focus();
      } else if (hasMultiple && event.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      } else if (hasMultiple && event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isZoomed, hasMultiple, images.length]);

  if (!active || failedSrcs[active.src]) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center border border-line/70 bg-cream/40 px-8 text-center">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-brass">
            {productName}
          </p>
          <p className="mt-3 font-serif text-2xl text-ink">
            {!active ? "Product photograph pending" : "Photograph unavailable"}
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
            {!active
              ? "An original studio photograph for this piece has not yet been added. Enquire on WhatsApp to request current images and availability."
              : "The preview could not be loaded. Enquire on WhatsApp to request current images and piece details."}
          </p>
        </div>
      </div>
    );
  }

  const isActiveLoaded = Boolean(loadedSrcs[active.src]);

  return (
    <div
      onKeyDown={
        hasMultiple && !isZoomed
          ? (event) => {
              if (event.key === "ArrowLeft") showPrevious();
              if (event.key === "ArrowRight") showNext();
            }
          : undefined
      }
    >
      <div className="relative aspect-[4/5] overflow-hidden border border-line/70 bg-stone">
        {!isActiveLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cream/75 motion-safe:animate-pulse motion-reduce:animate-none"
          />
        )}
        <button
          ref={zoomButtonRef}
          type="button"
          onClick={() => setIsZoomed(true)}
          aria-label={`Inspect larger image of ${productName}`}
          className="group relative block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-brass"
        >
          <Image
            key={active.src}
            ref={activeImgRef}
            src={active.src}
            alt={active.alt}
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
            onLoad={() =>
              setLoadedSrcs((prev) => ({ ...prev, [active.src]: true }))
            }
            onError={() =>
              setFailedSrcs((prev) => ({ ...prev, [active.src]: true }))
            }
            className={`object-cover object-center transition-opacity duration-300 ease-out motion-reduce:transition-none ${
              isActiveLoaded ? "opacity-100" : "opacity-0"
            }`}
            preload={activeIndex === 0}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center border border-line bg-ivory/90 text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ivory"
          >
            <Expand size={14} />
          </span>
        </button>

        {hasMultiple && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center border border-line bg-ivory/90 text-ink transition-colors hover:border-ink hover:bg-ivory"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center border border-line bg-ivory/90 text-ink transition-colors hover:border-ink hover:bg-ivory"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {hasMultiple && (
        <ul
          className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5"
          aria-label="Product images"
        >
          {images.map((image, index) => (
            <li key={`${image.src}-${index}`}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-pressed={index === activeIndex}
                className={`relative block aspect-square w-full overflow-hidden border bg-stone transition-colors ${
                  index === activeIndex
                    ? "border-ink ring-1 ring-ink"
                    : "border-line hover:border-brass"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      {isZoomed &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} expanded image`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => {
              setIsZoomed(false);
              zoomButtonRef.current?.focus();
            }}
          >
            <div
              className="relative flex h-full max-h-[88vh] w-full max-w-4xl flex-col border border-line/30 bg-ivory p-3 sm:p-5"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
                <p className="text-xs uppercase tracking-[0.18em] text-muted">
                  {productName}
                  {hasMultiple ? ` · View ${activeIndex + 1} of ${images.length}` : ""}
                </p>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setIsZoomed(false);
                    zoomButtonRef.current?.focus();
                  }}
                  aria-label="Close expanded view"
                  className="inline-flex h-9 w-9 items-center justify-center border border-line text-ink transition-colors hover:border-ink hover:bg-stone/50"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="relative mt-3 flex-1 overflow-hidden bg-warm-white">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />

                {hasMultiple && (
                  <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous image"
                      className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center border border-line bg-ivory/95 text-ink transition-colors hover:border-ink"
                    >
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center border border-line bg-ivory/95 text-ink transition-colors hover:border-ink"
                    >
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
