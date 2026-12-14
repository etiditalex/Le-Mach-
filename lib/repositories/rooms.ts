import { getServiceSupabase } from "@/lib/supabase/service";
import type { RoomRecord } from "@/lib/hotel-types";
import { coerceImageList } from "@/lib/room-images";

type RoomRow = {
  id: string;
  name: string;
  price_per_night: number;
  image: string;
  description: string;
  images?: unknown;
  images_managed?: boolean | null;
  updated_at?: string;
};

function toRoom(r: RoomRow): RoomRecord {
  const images = coerceImageList(r.images);
  return {
    id: r.id,
    name: r.name,
    pricePerNight: r.price_per_night,
    image: r.image,
    images,
    imagesManaged: r.images_managed === true,
    description: r.description || undefined,
  };
}

export async function fetchAllRooms(): Promise<RoomRecord[]> {
  const sb = getServiceSupabase();
  const { data, error } = await sb.from("rooms").select("*").order("id");
  if (error) throw error;
  const rows = (data ?? []) as RoomRow[];
  rows.sort((a, b) => (b.updated_at ?? "").localeCompare(a.updated_at ?? ""));
  return rows.map(toRoom);
}

export async function fetchRoomById(id: string): Promise<RoomRecord | null> {
  const sb = getServiceSupabase();
  const { data, error } = await sb.from("rooms").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return toRoom(data as RoomRow);
}
