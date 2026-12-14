"use client";

import Image from "next/image";
import { usePublicRooms } from "@/hooks/usePublicRooms";
import { isStarterRoomPhoto } from "@/lib/room-images";
import { photos } from "./photos";
import { GoldButton, SectionTitle, SnapCarousel } from "./ui";

const offers = [
  {
    roomId: "standard",
    title: "Standard Room",
    detail: "From KSh 4,500 a night",
    image: photos.standard,
    alt: "Standard room at Le Mach Hotel",
    href: "/booking?room=standard",
  },
  {
    roomId: "deluxe",
    title: "Deluxe Room",
    detail: "Two bedrooms · from KSh 8,000",
    image: photos.deluxe,
    alt: "Deluxe room at Le Mach Hotel",
    href: "/booking?room=deluxe",
  },
  {
    roomId: "family",
    title: "Family Suite",
    detail: "Breakfast included · KSh 10,000",
    image: photos.family,
    alt: "Family suite at Le Mach Hotel",
    href: "/booking?room=family",
  },
  {
    roomId: "",
    title: "Meetings",
    detail: "Boardrooms and celebrations",
    image: photos.boardroom,
    alt: "Boardroom at Le Mach Hotel",
    href: "/meetings-events",
  },
];

function stayDetail(roomId: string, price: number) {
  const amount = price.toLocaleString("en-KE");
  if (roomId === "deluxe") return `Two bedrooms · from KSh ${amount}`;
  if (roomId === "family") return `Breakfast included · KSh ${amount}`;
  return `From KSh ${amount} a night`;
}

export default function HomeOffers() {
  const rooms = usePublicRooms();
  const cards = offers.map((offer) => {
    if (!offer.roomId || !rooms) return offer;
    const room = rooms.find((item) => item.id === offer.roomId);
    if (!room) return offer;
    const cover = room.images[0]?.src;
    const image = cover && !isStarterRoomPhoto(cover, offer.roomId) ? cover : offer.image;
    return {
      ...offer,
      title: room.name,
      detail: stayDetail(offer.roomId, room.price),
      image,
      alt: `${room.name} at Le Mach Hotel`,
    };
  });

  return (
    <section className="bg-white px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Stays" />
        <p className="mx-auto -mt-4 mb-8 max-w-[32.5rem] text-center font-dosis text-lg leading-8 text-[#4a4a4a] sm:text-xl">
          Take advantage of our room rates, from a standard room to the family suite with breakfast.
        </p>
        <SnapCarousel label="offers">
          {cards.map((offer) => (
            <article
              key={offer.href}
              className="relative aspect-[3/4] w-[78%] max-w-[320px] shrink-0 snap-start overflow-hidden sm:w-[300px]"
            >
              <Image src={offer.image} alt={offer.alt} fill sizes="320px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-8 text-center text-white">
                <h3 className="font-display text-2xl font-medium uppercase leading-none tracking-wide sm:text-[2rem]">
                  {offer.title}
                </h3>
                <p className="mt-2 font-dosis text-sm tracking-wide text-white/90">{offer.detail}</p>
                <GoldButton href={offer.href} className="mt-5">
                  {offer.title === "Meetings" ? "View" : "Book Now"}
                </GoldButton>
              </div>
            </article>
          ))}
        </SnapCarousel>
      </div>
    </section>
  );
}
