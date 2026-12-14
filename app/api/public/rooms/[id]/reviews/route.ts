import { NextResponse } from "next/server";
import { fetchRoomById } from "@/lib/repositories/rooms";
import { fetchRoomReviews, insertRoomReview } from "@/lib/repositories/room-reviews";
import { missingRoomMediaSchema, ROOM_MEDIA_MIGRATION } from "@/lib/room-images";
import { parseGuestReview, reviewAverage } from "@/lib/room-reviews";
import { publicJson } from "@/lib/public-json";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const runtime = "nodejs";

const recentPosts = new Map<string, number[]>();

function clientKey(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || req.headers.get("x-real-ip") || "local";
}

function withinRateLimit(key: string) {
  const now = Date.now();
  const recent = (recentPosts.get(key) ?? []).filter((stamp) => now - stamp < 60 * 60 * 1000);
  if (recent.length >= 8) {
    recentPosts.set(key, recent);
    return false;
  }
  recent.push(now);
  recentPosts.set(key, recent);
  return true;
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    const reviews = await fetchRoomReviews(params.id);
    return publicJson({
      reviews,
      average: reviewAverage(reviews.map((review) => review.rating)),
      count: reviews.length,
    });
  } catch (error) {
    console.error(error);
    const schema = missingRoomMediaSchema(error as { code?: string; message?: string });
    if (schema) {
      return publicJson({ reviews: [], average: null, count: 0 });
    }
    return publicJson({ error: "Reviews are unavailable right now." }, { status: 503 });
  }
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = parseGuestReview(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  if (parsed.honeypot) return NextResponse.json({ ok: true });
  if (!withinRateLimit(clientKey(req))) {
    return NextResponse.json({ error: "Please wait a while before posting another review." }, { status: 429 });
  }

  try {
    const room = await fetchRoomById(params.id);
    if (!room) return NextResponse.json({ error: "That room is not available." }, { status: 404 });
    const review = await insertRoomReview({
      roomId: room.id,
      guestName: parsed.guestName,
      rating: parsed.rating,
      comment: parsed.comment,
    });
    return NextResponse.json({ ok: true, review });
  } catch (error) {
    console.error(error);
    const dbError = error as { code?: string; message?: string };
    if (missingRoomMediaSchema(dbError)) {
      console.error(ROOM_MEDIA_MIGRATION);
      return NextResponse.json(
        { error: "Reviews can't be posted just yet. Please try again later." },
        { status: 503 }
      );
    }
    if (dbError.code === "23514") {
      return NextResponse.json({ error: "Check the name, rating, and comment, then try again." }, { status: 400 });
    }
    return NextResponse.json({ error: "Could not post your review." }, { status: 500 });
  }
}
