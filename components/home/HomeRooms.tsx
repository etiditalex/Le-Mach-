import Image from "next/image";
import { photos } from "./photos";
import { GoldButton, SectionTitle, SnapCarousel } from "./ui";

const rooms = [
  {
    name: "Standard Room",
    meta: "King bed · 2 guests",
    price: "From KSh 4,500 a night",
    description:
      "A comfortable room for couples and solo travelers, with air conditioning, free WiFi, a private bathroom, and a smart TV.",
    image: photos.standardAlt,
    alt: "Standard room at Le Mach Hotel with a bed and smart TV",
    href: "/booking?room=standard",
  },
  {
    name: "Deluxe Room",
    meta: "2 bedrooms · 4 guests",
    price: "From KSh 8,000 a night",
    description:
      "Extra space for families and small groups. Two bedrooms, a garden view, and the same quiet comfort as the rest of the house. Breakfast is not included.",
    image: photos.deluxeAlt,
    alt: "Deluxe room at Le Mach Hotel with a king bed",
    href: "/booking?room=deluxe",
  },
  {
    name: "Family Suite",
    meta: "2 bedrooms · breakfast included",
    price: "KSh 10,000 a night",
    description:
      "A spacious suite with two bedrooms and a living area. Bed and breakfast is included, for a family stay among the Kilifi gardens.",
    image: photos.familyAlt,
    alt: "Family suite bedroom at Le Mach Hotel",
    href: "/booking?room=family",
  },
];

export default function HomeRooms() {
  return (
    <section className="bg-[#f5f5f5] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Rooms" />
        <p className="mx-auto -mt-4 mb-10 max-w-[32.5rem] text-center font-dosis text-lg leading-8 text-[#4a4a4a] sm:text-xl">
          Every room includes free WiFi, air conditioning, hot water, and a smart TV. Some
          open onto a balcony over the gardens.
        </p>
        <SnapCarousel label="rooms">
          {rooms.map((room) => (
            <article
              key={room.name}
              className="w-[86%] max-w-[360px] shrink-0 snap-start bg-white shadow-sm sm:w-[340px]"
            >
              <div className="relative aspect-[4/3]">
                <Image src={room.image} alt={room.alt} fill sizes="360px" className="object-cover" />
              </div>
              <div className="px-6 py-7 text-center">
                <h3 className="font-display text-[1.85rem] font-medium uppercase leading-none tracking-wide text-[#111]">
                  {room.name}
                </h3>
                <p className="mt-3 font-dosis text-xs uppercase tracking-[0.18em] text-primary">{room.meta}</p>
                <p className="mt-4 font-dosis text-[15px] leading-7 text-[#555]">{room.description}</p>
                <p className="mt-4 font-dosis text-sm font-semibold text-[#111]">{room.price}</p>
                <GoldButton href={room.href} className="mt-5">
                  Book Now
                </GoldButton>
              </div>
            </article>
          ))}
        </SnapCarousel>
      </div>
    </section>
  );
}
