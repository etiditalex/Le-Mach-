"use client";

import Image from "next/image";
import Link from "next/link";
import { usePublicRooms } from "@/hooks/usePublicRooms";
import { GoldButton, SectionTitle, SnapCarousel } from "./ui";

export default function HomeRooms() {
  const rooms = usePublicRooms();
  return (
    <section className="bg-[#f5f5f5] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Rooms" />
        <p className="mx-auto -mt-4 mb-10 max-w-[32.5rem] text-center font-dosis text-lg leading-8 text-[#4a4a4a] sm:text-xl">
          Every room includes free WiFi, air conditioning, hot water, and a smart TV. Some
          open onto a balcony over the gardens.
        </p>
        {!rooms && <p className="text-center">Loading rooms…</p>}
        {rooms?.length === 0 && <p className="text-center">No rooms are currently listed.</p>}
        {!!rooms?.length && <SnapCarousel label="rooms">
          {rooms.map((room) => (
            <article
              key={room.id}
              className="w-[86%] max-w-[360px] shrink-0 snap-start bg-white shadow-sm sm:w-[340px]"
            >
              <Link href={`/rooms/${room.id}`} className="relative block aspect-[4/3]" aria-label={`View ${room.name}`}>
                {room.images[0] && <Image src={room.images[0].src} alt={room.images[0].alt} fill sizes="360px" className="object-cover" />}
              </Link>
              <div className="px-6 py-7 text-center">
                <h3 className="font-display text-[1.85rem] font-medium uppercase leading-none tracking-wide text-[#111]">
                  <Link href={`/rooms/${room.id}`} className="hover:text-primary">{room.name}</Link>
                </h3>
                <p className="mt-3 font-dosis text-xs uppercase tracking-[0.18em] text-primary">{room.beds.join(" · ")}</p>
                <p className="mt-4 font-dosis text-[15px] leading-7 text-[#555]">{room.description}</p>
                <p className="mt-4 font-dosis text-sm font-semibold text-[#111]">KSh {room.price.toLocaleString("en-KE")} per night</p>
                <Link href={`/rooms/${room.id}`} className="mt-4 inline-block font-dosis text-sm uppercase tracking-[0.16em] text-primary hover:text-primary-dark">
                  View room
                </Link>
                <GoldButton href={`/booking?room=${encodeURIComponent(room.id)}`} className="mt-3">
                  Book Now
                </GoldButton>
              </div>
            </article>
          ))}
        </SnapCarousel>}
      </div>
    </section>
  );
}
