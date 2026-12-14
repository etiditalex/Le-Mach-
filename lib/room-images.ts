export const MAX_ROOM_IMAGES = 20;

export const ROOM_MEDIA_MIGRATION =
  "In the Supabase SQL editor, run supabase/migrations/20261214120000_room_images_and_reviews.sql, then try again.";

const cloudinary = (path: string) =>
  `https://res.cloudinary.com/dyfnobo9r/image/upload/f_auto,q_auto,w_1200/${path}`;

/** Starter galleries for the original room pages, used until an admin saves a custom set. */
const LEGACY_GALLERIES: Record<string, string[]> = {
  standard: [
    "v1773837496/LEMACHGARDENS12of5621_d09e4v.jpg",
    "v1773837496/LEMACHGARDENS16of562_ouub2u.jpg",
    "v1773837496/LEMACHGARDENS17of562_wefrcn.jpg",
    "v1773837495/LEMACHGARDENS14of562_tkmzvc.jpg",
    "v1773837495/LEMACHGARDENS6of562_x8fn3x.jpg",
    "v1773837495/LEMACHGARDENS11of562_jh9vzn.jpg",
    "v1773837495/LEMACHGARDENS7of562_cohiqd.jpg",
    "v1773837495/LEMACHGARDENS8of562_zcckde.jpg",
  ].map(cloudinary),
  deluxe: [
    "v1773839990/LEMACHGARDENS333of562_kjjury.jpg",
    "v1773839990/LEMACHGARDENS337of562_ehegod.jpg",
    "v1773839990/LEMACHGARDENS339of562_goabil.jpg",
    "v1773839989/LEMACHGARDENS330of562_j5zdhm.jpg",
    "v1773839989/LEMACHGARDENS332of562_u2i6bj.jpg",
    "v1773839989/LEMACHGARDENS328of562_al2oim.jpg",
    "v1773839989/LEMACHGARDENS331of562_jsv5x6.jpg",
    "v1773839988/LEMACHGARDENS317of562_kplmrj.jpg",
    "v1773839989/LEMACHGARDENS319of562_fnigu4.jpg",
    "v1773839988/LEMACHGARDENS302of562_n3f4y7.jpg",
    "v1773839988/LEMACHGARDENS300of562_uhl0eq.jpg",
    "v1773839988/LEMACHGARDENS301of562_w5lzhz.jpg",
    "v1773405758/LEMACHGARDENS272of562_oerxub.jpg",
  ].map(cloudinary),
  family: [
    "v1773839988/LEMACHGARDENS301of562_w5lzhz.jpg",
    "v1773839990/LEMACHGARDENS333of562_kjjury.jpg",
    "v1773839990/LEMACHGARDENS337of562_ehegod.jpg",
    "v1773839990/LEMACHGARDENS339of562_goabil.jpg",
    "v1773839989/LEMACHGARDENS330of562_j5zdhm.jpg",
    "v1773839989/LEMACHGARDENS332of562_u2i6bj.jpg",
    "v1773839989/LEMACHGARDENS328of562_al2oim.jpg",
    "v1773839989/LEMACHGARDENS331of562_jsv5x6.jpg",
    "v1773839988/LEMACHGARDENS317of562_kplmrj.jpg",
    "v1773839989/LEMACHGARDENS319of562_fnigu4.jpg",
    "v1773839988/LEMACHGARDENS302of562_n3f4y7.jpg",
    "v1773839988/LEMACHGARDENS300of562_uhl0eq.jpg",
  ].map(cloudinary),
};

export type RoomImageSource = {
  id: string;
  image?: string | null;
  images?: unknown;
  imagesManaged?: boolean;
};

export function isSafeImageUrl(value: string): boolean {
  if (!value || value.length > 2000) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function coerceImageList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === "string");
  }
  if (typeof value === "string" && value.trim()) {
    try {
      return coerceImageList(JSON.parse(value) as unknown);
    } catch {
      return [];
    }
  }
  return [];
}

export function parseRoomImages(value: unknown): { images: string[] } | { error: string } {
  if (!Array.isArray(value) || value.length === 0) {
    return { error: "Add at least one photo." };
  }
  if (value.length > MAX_ROOM_IMAGES) {
    return { error: `A room can have at most ${MAX_ROOM_IMAGES} photos.` };
  }

  const images: string[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    if (typeof item !== "string" || !isSafeImageUrl(item.trim())) {
      return { error: "Each photo must be an https link from an uploaded image." };
    }
    const url = item.trim();
    if (seen.has(url)) continue;
    seen.add(url);
    images.push(url);
  }

  if (!images.length) return { error: "Add at least one photo." };
  return { images };
}

/** Photos guests should see. A saved gallery replaces the starter set. */
export function publicRoomImageUrls(room: RoomImageSource): string[] {
  const stored = coerceImageList(room.images)
    .map((url) => url.trim())
    .filter(isSafeImageUrl);
  const cover = room.image?.trim() ?? "";
  const unique = (urls: string[]) => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const url of urls) {
      if (!isSafeImageUrl(url) || seen.has(url)) continue;
      seen.add(url);
      out.push(url);
      if (out.length >= MAX_ROOM_IMAGES) break;
    }
    return out;
  };

  if (room.imagesManaged) {
    if (stored.length) return unique(stored);
    if (cover) return unique([cover]);
  }

  const legacy = LEGACY_GALLERIES[room.id] ?? [];
  return unique([cover, ...stored, ...legacy]);
}

export function missingRoomMediaSchema(
  error: { code?: string; message?: string } | null | undefined
): boolean {
  if (!error) return false;
  if (error.code === "42703" || error.code === "42P01") return true;
  const message = error.message ?? "";
  return (
    /relation ["']room_reviews["'] does not exist/i.test(message) ||
    /column ["']images(_managed)?["'] .* does not exist/i.test(message)
  );
}
