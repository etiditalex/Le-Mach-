"use client";

import { useEffect, useState } from "react";
import { Bell, Coffee, Droplet, Tv, Users, Utensils, Wifi, Wind } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { RoomRecord } from "@/lib/hotel-types";
import { publicRoomImageUrls } from "@/lib/room-images";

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

function listedPhotos(id: string, name: string) {
  return publicRoomImageUrls({ id }).map((src, index) => ({
    src,
    alt: `${name} photo ${index + 1}`,
  }));
}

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
    images: listedPhotos("standard", "Standard Room"),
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
    images: listedPhotos("deluxe", "Deluxe Room"),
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
    images: listedPhotos("family", "Family Suite"),
  },
];

export function publicRoomCards(rooms: RoomRecord[]): CatalogRoom[] {
  return rooms.map(room => {
    const preset = catalog.find(entry => entry.id === room.id);
    return {
      id: room.id, name: room.name, price: room.pricePerNight,
      view: preset?.view ?? "", size: preset?.size ?? "",
      description: room.description ?? preset?.description ?? "",
      beds: preset?.beds ?? ["Comfortable bedding"],
      amenities: preset?.amenities ?? sharedAmenities,
      images: publicRoomImageUrls(room).map((src, index) => ({
        src,
        alt: `${room.name} photo ${index + 1}`,
      })),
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
