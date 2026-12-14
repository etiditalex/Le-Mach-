import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-auth";
import { deleteRoomReview, fetchRoomReviews } from "@/lib/repositories/room-reviews";
import { missingRoomMediaSchema, ROOM_MEDIA_MIGRATION } from "@/lib/room-images";
import { reviewAverage } from "@/lib/room-reviews";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function schemaResponse() {
  return NextResponse.json(
    { error: `Guest reviews need a database update. ${ROOM_MEDIA_MIGRATION}` },
    { status: 503 }
  );
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const auth = await requireAdminApi();
  if (auth instanceof NextResponse) return auth;

  try {
    const reviews = await fetchRoomReviews(params.id);
    return NextResponse.json({
      reviews,
      average: reviewAverage(reviews.map((review) => review.rating)),
      count: reviews.length,
    });
  } catch (error) {
    console.error(error);
    if (missingRoomMediaSchema(error as { code?: string; message?: string })) return schemaResponse();
    return NextResponse.json({ error: "Could not load reviews." }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const auth = await requireAdminApi();
  if (auth instanceof NextResponse) return auth;

  const reviewId = new URL(req.url).searchParams.get("reviewId")?.trim();
  if (!reviewId) return NextResponse.json({ error: "reviewId is required" }, { status: 400 });

  try {
    const removed = await deleteRoomReview(params.id, reviewId);
    if (!removed) return NextResponse.json({ error: "Review not found." }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    if (missingRoomMediaSchema(error as { code?: string; message?: string })) return schemaResponse();
    return NextResponse.json({ error: "Could not delete that review." }, { status: 400 });
  }
}
