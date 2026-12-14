import type { Metadata } from "next";
import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";
import { fetchRoomById } from "@/lib/repositories/rooms";

const ROOMS: Record<string, { name: string; description: string; extra: string[] }> = {
  standard: {
    name: "Standard Room in Kilifi",
    description:
      "Standard room at Lemach Hotel in Kilifi. A king bed for 2 guests, from KSh 4,500 a night, on the Kenya coast.",
    extra: ["standard room Kilifi", "king room Kilifi"],
  },
  deluxe: {
    name: "Deluxe Room in Kilifi",
    description:
      "Two-bedroom deluxe room at Lemach Hotel in Kilifi. Sleeps 4, from KSh 8,000 a night. Breakfast is not included.",
    extra: ["deluxe room Kilifi", "two bedroom hotel Kilifi"],
  },
  family: {
    name: "Family Suite in Kilifi",
    description:
      "Family suite at Lemach Hotel in Kilifi. Two bedrooms with breakfast included, KSh 10,000 a night, on the Kenya coast.",
    extra: ["family suite Kilifi", "family stay Kilifi"],
  },
};

type Props = {
  children: React.ReactNode;
  params: { roomId: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const room = ROOMS[params.roomId];
  let name = room?.name ?? "Hotel Room in Kilifi";
  let description =
    room?.description ??
    "A room at Lemach Hotel in Kilifi County, on the Kenya coast. Book a stay just off the B69 Highway.";

  try {
    const saved = await fetchRoomById(params.roomId);
    if (saved) {
      const price = saved.pricePerNight.toLocaleString("en-KE");
      name = `${saved.name} in Kilifi`;
      description = `${saved.name} at Lemach Hotel in Kilifi. From KSh ${price} a night, on the Kenya coast.`;
    }
  } catch {
    // Keep the written title when the room list cannot be loaded.
  }

  return discoveryMetadata({
    title: name,
    description,
    path: `/rooms/${params.roomId}`,
    keywords: keywords(
      discoveryKeywords.brand,
      discoveryKeywords.stays,
      discoveryKeywords.rooms,
      discoveryKeywords.coast,
      room?.extra ?? []
    ),
  });
}

export default function RoomLayout({ children }: Props) {
  return <>{children}</>;
}
