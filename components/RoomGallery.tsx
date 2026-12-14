"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function RoomGallery({ name, images }: { name: string; images: string[] }) {
  const [openAt, setOpenAt] = useState<number | null>(null);
  const signature = images.join("|");

  useEffect(() => {
    setOpenAt(null);
  }, [signature]);

  useEffect(() => {
    if (openAt == null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenAt(null);
      if (event.key === "ArrowRight") setOpenAt((current) => (current == null ? current : (current + 1) % images.length));
      if (event.key === "ArrowLeft") {
        setOpenAt((current) => (current == null ? current : (current - 1 + images.length) % images.length));
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [openAt, images.length]);

  if (!images.length) return null;

  const hero = images[0];
  const side = images.slice(1, 3);
  const thumbs = images.slice(3, 8);
  const extra = Math.max(0, images.length - 8);
  const lightboxIndex = openAt == null ? 0 : ((openAt % images.length) + images.length) % images.length;

  return (
    <div>
      <div className="grid gap-2 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,0.85fr)] lg:grid-rows-1">
        <button
          type="button"
          onClick={() => setOpenAt(0)}
          className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#EFE8DC] text-left lg:aspect-auto lg:h-[22rem]"
          aria-label={`Open photo 1 of ${name}`}
        >
          <Image src={hero} alt={`${name}, photo 1`} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" />
        </button>
        {side.length > 0 && (
          <div className={`grid gap-2 ${side.length > 1 ? "grid-cols-2 lg:grid-cols-1 lg:grid-rows-2" : ""} lg:h-[22rem]`}>
            {side.map((src, index) => (
              <button
                key={`${src}-${index}`}
                type="button"
                onClick={() => setOpenAt(index + 1)}
                className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#EFE8DC] lg:aspect-auto lg:h-full lg:min-h-0"
                aria-label={`Open photo ${index + 2} of ${name}`}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 22vw" />
              </button>
            ))}
          </div>
        )}
      </div>

      {thumbs.length > 0 && (
        <div className="mt-2 flex gap-2">
          {thumbs.map((src, index) => {
            const photoIndex = index + 3;
            const isLast = index === thumbs.length - 1;
            const showMore = isLast && extra > 0;
            return (
              <button
                key={`${src}-${photoIndex}`}
                type="button"
                onClick={() => setOpenAt(photoIndex)}
                className="relative h-16 min-w-0 flex-1 overflow-hidden rounded-lg bg-[#EFE8DC] sm:h-24"
                aria-label={
                  showMore
                    ? `Open photo ${photoIndex + 1} of ${name}, ${extra} more ${extra === 1 ? "photo" : "photos"}`
                    : `Open photo ${photoIndex + 1} of ${name}`
                }
              >
                <Image src={src} alt="" fill className="object-cover" sizes="20vw" />
                {showMore && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/45 px-1 text-center text-sm font-semibold text-white sm:text-base">
                    +{extra} {extra === 1 ? "photo" : "photos"}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {openAt != null && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label={`${name} photos`}>
          <button
            type="button"
            onClick={() => setOpenAt(null)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#4A4A4A] hover:text-primary"
            aria-label="Close photos"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative h-[70vh] w-full max-w-5xl">
            <Image
              src={images[lightboxIndex]}
              alt={`${name}, photo ${lightboxIndex + 1} of ${images.length}`}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setOpenAt((lightboxIndex - 1 + images.length) % images.length)}
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#4A4A4A] hover:text-primary"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setOpenAt((lightboxIndex + 1) % images.length)}
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#4A4A4A] hover:text-primary sm:right-16"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded bg-black/60 px-3 py-1 text-sm text-white">
                {lightboxIndex + 1} / {images.length}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
