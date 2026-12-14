import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-auth";
import { getServiceSupabase } from "@/lib/supabase/service";
import { isStarterRoomPhoto, missingRoomMediaSchema, parseRoomImages, ROOM_MEDIA_MIGRATION } from "@/lib/room-images";
import { slugify } from "@/lib/slug";

export const runtime = "nodejs";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth instanceof NextResponse) return auth;

  const sb = getServiceSupabase();
  const { data, error } = await sb.from("rooms").select("*").order("id");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ rooms: data ?? [] });
}

export async function POST(req: Request) {
  const auth = await requireAdminApi();
  if (auth instanceof NextResponse) return auth;

  let body: {
    id?: string;
    name?: string;
    description?: string;
    price_per_night?: number;
    image?: string;
    images?: unknown;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = body.name?.trim();
  if (!name) return NextResponse.json({ error: "name required" }, { status: 400 });

  let id = body.id?.trim().replace(/\s+/g, "");
  if (!id) id = slugify(name);

  const price = Number(body.price_per_night);
  if (!Number.isFinite(price) || price < 0) {
    return NextResponse.json({ error: "Enter a valid nightly price." }, { status: 400 });
  }
  const description = (body.description ?? "").trim();
  const parsed = parseRoomImages(body.images ?? (body.image ? [body.image] : []));
  if ("error" in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const uploads = parsed.images.filter((url) => !isStarterRoomPhoto(url, id));
  const images = uploads.length ? uploads : parsed.images;

  const sb = getServiceSupabase();
  const { error } = await sb.from("rooms").insert({
    id,
    name,
    description,
    price_per_night: Math.floor(price),
    image: images[0],
    images,
    images_managed: true,
  });

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ error: "A room with this id already exists." }, { status: 409 });
    }
    if (missingRoomMediaSchema(error)) {
      return NextResponse.json({ error: `Photos could not be saved. ${ROOM_MEDIA_MIGRATION}` }, { status: 500 });
    }
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ id });
}
