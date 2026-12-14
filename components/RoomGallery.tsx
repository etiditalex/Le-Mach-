"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function RoomGallery({ name, images }: { name: string; images: string[] }) {
  const [index, setIndex] = useState(0);
  const signature = images.join("|");

  useEffect(() => {
    setIndex(0);
  }, [signature]);

  if (!images.length) return null;

  const safeIndex = ((index % images.length) + images.length) % images.length;
  const current = images[safeIndex];
  const showAnother = (step: number) => setIndex((safeIndex + step + images.length) % images.length);

  return (
    <div>
      <div className="relative mb-4 h-72 overflow-hidden rounded-lg bg-[#EFE8DC] sm:h-96 lg:h-[28rem]">
        <Image
          src={current}
          alt={`${name}, photo ${safeIndex + 1} of ${images.length}`}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 70vw"
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label={`Previous photo of ${name}`}
              onClick={() => showAnother(-1)}
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#4A4A4A] shadow-md transition-colors hover:text-primary"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label={`Next photo of ${name}`}
              onClick={() => showAnother(1)}
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#4A4A4A] shadow-md transition-colors hover:text-primary"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <p className="absolute bottom-3 right-3 rounded bg-black/60 px-2.5 py-1 text-sm text-white">
              {safeIndex + 1} / {images.length}
            </p>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {images.map((src, photoIndex) => {
            const selected = photoIndex === safeIndex;
            return (
              <button
                key={`${src}-${photoIndex}`}
                type="button"
                onClick={() => setIndex(photoIndex)}
                aria-label={`Show photo ${photoIndex + 1} of ${name}`}
                aria-current={selected ? "true" : undefined}
                className={`relative h-28 overflow-hidden rounded-lg sm:h-36 ${
                  selected ? "ring-2 ring-primary ring-offset-2" : "ring-1 ring-black/10"
                }`}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 768px) 50vw, 20vw" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
