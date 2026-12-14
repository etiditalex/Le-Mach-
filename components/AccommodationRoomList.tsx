"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bed, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { usePublicRooms, type CatalogRoom } from "@/hooks/usePublicRooms";

function RoomFeature({ room }: { room: CatalogRoom }) {
  const [index, setIndex] = useState(0);
  const count = room.images.length;
  const photo = room.images[index] ?? room.images[0];
  const meta = [room.view, room.size].filter(Boolean).join(" — ");

  const showPhoto = (next: number) => {
    if (count < 2) return;
    setIndex((next + count) % count);
  };

  return (
    <article className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE8DC]">
        <Link href={`/rooms/${room.id}`} className="absolute inset-0 z-0 block" aria-label={`View ${room.name}`}>
          {photo ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : null}
        </Link>
        {count > 1 ? (
          <>
            <button
              type="button"
              aria-label={`Previous photo of ${room.name}`}
              onClick={() => showPhoto(index - 1)}
              className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#4A4A4A] shadow-md transition-colors hover:text-primary sm:left-3"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label={`Next photo of ${room.name}`}
              onClick={() => showPhoto(index + 1)}
              className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#4A4A4A] shadow-md transition-colors hover:text-primary sm:right-3"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        ) : null}
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary sm:tracking-[0.22em]">
          {meta}
        </p>
        <h3 className="mt-2 font-serif text-3xl font-medium text-primary-dark sm:mt-3 sm:text-5xl">
          <Link href={`/rooms/${room.id}`} className="hover:text-primary">
            {room.name}
          </Link>
        </h3>
        <p className="mt-4 text-sm text-[#5C5C5C] sm:text-[15px]">
          From{" "}
          <span className="font-semibold text-primary-dark">
            KSh {room.price.toLocaleString("en-KE")}
          </span>{" "}
          per night
        </p>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#5A5A5A] sm:text-base">
          {room.description}
        </p>

        <div className="mt-6 border-t border-black/10 pt-5">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
            <Bed className="h-4 w-4" />
            Bed configuration
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 bg-[#F4F1EA] px-4 py-3">
            {room.beds.map((bed) => (
              <span key={bed} className="inline-flex items-center gap-1.5 text-sm text-[#3A3A3A]">
                <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.75} />
                {bed}
              </span>
            ))}
          </div>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-8">
          {room.amenities.map((amenity) => (
            <li key={amenity.label} className="flex items-start gap-2 text-sm leading-snug text-[#3F3F3F]">
              <amenity.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="min-w-0">{amenity.label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/rooms/${room.id}`}
            className="flex min-h-11 w-full items-center justify-center border border-primary px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-primary hover:text-white sm:w-auto sm:tracking-[0.16em]"
          >
            View room
          </Link>
          <Link
            href={`/booking?room=${room.id}`}
            className="flex min-h-11 w-full items-center justify-center bg-primary px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary-dark sm:w-auto sm:tracking-[0.16em]"
          >
            Book this room
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function AccommodationRoomList() {
  const list = usePublicRooms();

  return (
    <section className="bg-logo px-4 py-12 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 sm:gap-20 lg:gap-28">
        {!list && <p>Loading rooms…</p>}
        {list?.length === 0 && <p>No rooms are currently listed.</p>}
        {list?.map((room) => (
          <RoomFeature key={room.id} room={room} />
        ))}
      </div>
    </section>
  );
}
