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

function uniqueImageUrls(urls: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const url of urls) {
    const trimmed = url.trim();
    const key = assetKey(trimmed);
    if (!isSafeImageUrl(trimmed) || seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
    if (out.length >= MAX_ROOM_IMAGES) break;
  }
  return out;
}

/** Cloudinary public id, so the same photo with a different size still counts as the old one. */
function assetKey(url: string): string {
  const path = url.split("?")[0] ?? url;
  const file = path.split("/").pop() ?? path;
  return file.replace(/\.[a-z0-9]+$/i, "");
}

function starterKeys(roomId: string): Set<string> {
  return new Set((LEGACY_GALLERIES[roomId] ?? []).map(assetKey));
}

export function isStarterRoomPhoto(url: string, roomId: string): boolean {
  const keys = starterKeys(roomId);
  return keys.size > 0 && keys.has(assetKey(url));
}

/**
 * Photos guests should see.
 * A photo uploaded in admin replaces the original gallery for that room.
 * Until then, the original gallery stays.
 */
export function publicRoomImageUrls(room: RoomImageSource): string[] {
  const stored = uniqueImageUrls(coerceImageList(room.images));
  const cover = room.image?.trim() ?? "";
  const ordered = uniqueImageUrls(cover ? [cover, ...stored] : stored);
  const uploads = ordered.filter((url) => !isStarterRoomPhoto(url, room.id));

  if (uploads.length) return uploads;

  const legacy = LEGACY_GALLERIES[room.id] ?? [];
  if (!ordered.length) return legacy.slice(0, MAX_ROOM_IMAGES);
  if (!legacy.length) return ordered;
  return uniqueImageUrls([...ordered, ...legacy]);
}

export function uploadedRoomPhotos(
  rooms: Array<RoomImageSource & { name?: string }>
): { id: string; src: string; alt: string; title: string }[] {
  return rooms.flatMap((room) => {
    const urls = publicRoomImageUrls(room).filter((url) => !isStarterRoomPhoto(url, room.id));
    const name = room.name?.trim() || "Room";
    return urls.map((src, index) => ({
      id: `upload-${room.id}-${index}`,
      src,
      alt: `${name} photo ${index + 1}`,
      title: name,
    }));
  });
}

/** True when this URL is an original photo for a room that now has an admin upload. */
export function isReplacedStarterPhoto(src: string, rooms: RoomImageSource[]): boolean {
  return rooms.some((room) => {
    const published = publicRoomImageUrls(room);
    const hasUpload = published.some((url) => !isStarterRoomPhoto(url, room.id));
    return hasUpload && isStarterRoomPhoto(src, room.id);
  });
}

/** Photos shown in the admin editor: saved uploads, without the original gallery mixed back in. */
export function editableRoomImageUrls(room: RoomImageSource): string[] {
  const published = publicRoomImageUrls(room);
  const uploads = published.filter((url) => !isStarterRoomPhoto(url, room.id));
  if (uploads.length) return uploads;
  const cover = room.image?.trim() ?? "";
  if (isSafeImageUrl(cover)) return [cover];
  return published.slice(0, 1);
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
