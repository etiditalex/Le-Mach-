"use client";

import { useEffect, useState } from "react";
import { Bell, Coffee, Droplet, Tv, Users, Utensils, Wifi, Wind } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { RoomRecord } from "@/lib/hotel-types";

const cld = (src: string) =>
  src.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_1400/");

type Amenity = { icon: LucideIcon; label: string };

export type CatalogRoom = {
  id: string;
  name: string;
  price: number;
  view: string;
  size: string;
  description: string;
  beds: string[];
  amenities: Amenity[];
  images: { src: string; alt: string }[];
};

const sharedAmenities: Amenity[] = [
  { icon: Wifi, label: "Free WiFi" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: Tv, label: "Smart TV" },
  { icon: Coffee, label: "Tea & Coffee" },
  { icon: Droplet, label: "Private Bathroom" },
  { icon: Bell, label: "Room Service" },
];

const catalog: CatalogRoom[] = [
  {
    id: "standard",
    name: "Standard Room",
    price: 4500,
    view: "Garden View",
    size: "25 M²",
    description:
      "Our Standard Rooms are thoughtfully designed for a comfortable stay in Kilifi County. Each room has a king-size bed, a private bathroom with hot water, and the essentials for unwinding after a day along the coast.",
    beds: ["King Size"],
    amenities: [{ icon: Users, label: "2 Guests" }, ...sharedAmenities],
    images: [
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773837496/LEMACHGARDENS12of5621_d09e4v.jpg"),
        alt: "Standard room at Lemach Hotel",
      },
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773837496/LEMACHGARDENS16of562_ouub2u.jpg"),
        alt: "Standard room seating at Lemach Hotel",
      },
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773837495/LEMACHGARDENS7of562_cohiqd.jpg"),
        alt: "Standard room with a canopy bed at Lemach Hotel",
      },
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773837495/LEMACHGARDENS8of562_zcckde.jpg"),
        alt: "Standard room interior at Lemach Hotel",
      },
    ],
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    price: 8000,
    view: "Garden View",
    size: "45 M²",
    description:
      "Enjoy more space in our two-bedroom Deluxe Room, ideal for families and small groups. It is offered without bed and breakfast, with a garden view and room to settle in just off the B69 Highway.",
    beds: ["2 Bedrooms"],
    amenities: [{ icon: Users, label: "4 Guests" }, ...sharedAmenities],
    images: [
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773839990/LEMACHGARDENS333of562_kjjury.jpg"),
        alt: "Deluxe room at Lemach Hotel",
      },
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773839990/LEMACHGARDENS337of562_ehegod.jpg"),
        alt: "Deluxe room bedroom at Lemach Hotel",
      },
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773405758/LEMACHGARDENS272of562_oerxub.jpg"),
        alt: "Deluxe room with seating at Lemach Hotel",
      },
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773839989/LEMACHGARDENS330of562_j5zdhm.jpg"),
        alt: "Deluxe room interior at Lemach Hotel",
      },
    ],
  },
  {
    id: "family",
    name: "Family Suite",
    price: 10000,
    view: "Garden & Pool View",
    size: "60 M²",
    description:
      "Our Family Suite has two bedrooms and a living area, with bed and breakfast included. There is space for the whole family to relax, with garden and pool views in Kilifi County.",
    beds: ["2 Bedrooms"],
    amenities: [
      { icon: Users, label: "4 Guests" },
      { icon: Utensils, label: "Breakfast" },
      { icon: Tv, label: "Living Room" },
      ...sharedAmenities.filter((item) => item.label !== "Smart TV"),
    ],
    images: [
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773839988/LEMACHGARDENS301of562_w5lzhz.jpg"),
        alt: "Family suite at Lemach Hotel",
      },
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773839988/LEMACHGARDENS302of562_n3f4y7.jpg"),
        alt: "Family suite bedroom at Lemach Hotel",
      },
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773839989/LEMACHGARDENS319of562_fnigu4.jpg"),
        alt: "Family suite interior at Lemach Hotel",
      },
      {
        src: cld("https://res.cloudinary.com/dyfnobo9r/image/upload/v1773839988/LEMACHGARDENS300of562_uhl0eq.jpg"),
        alt: "Family suite living space at Lemach Hotel",
      },
    ],
  },
];

export function publicRoomCards(rooms: RoomRecord[]): CatalogRoom[] {
  return rooms.map(room => {
    const preset = catalog.find(entry => entry.id === room.id);
    const gallery = preset?.images ?? [];
    return {
      id: room.id, name: room.name, price: room.pricePerNight,
      view: preset?.view ?? "", size: preset?.size ?? "",
      description: room.description ?? preset?.description ?? "",
      beds: preset?.beds ?? ["Comfortable bedding"],
      amenities: preset?.amenities ?? sharedAmenities,
      images: room.image
        ? [{ src: room.image, alt: room.name }, ...gallery.filter(photo => photo.src !== room.image)]
        : gallery,
    };
  });
}

export function usePublicRooms() {
  const [rooms, setRooms] = useState<CatalogRoom[] | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/public/rooms", { cache: "no-store", signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error("Rooms unavailable");
        const data: { rooms: RoomRecord[] } = await response.json();
        if (!controller.signal.aborted) setRooms(publicRoomCards(data.rooms));
      })
      .catch(() => { if (!controller.signal.aborted) setRooms(catalog); });
    return () => controller.abort();
  }, []);
  return rooms;
}
