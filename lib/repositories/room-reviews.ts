import type { PublicRoomReview } from "@/lib/room-reviews";
import { getServiceSupabase } from "@/lib/supabase/service";

type ReviewRow = {
  id: string;
  guest_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

function toReview(row: ReviewRow): PublicRoomReview {
  return {
    id: row.id,
    guestName: row.guest_name,
    rating: row.rating,
    comment: row.comment,
    createdAt: row.created_at,
  };
}

export async function fetchRoomReviews(roomId: string): Promise<PublicRoomReview[]> {
  const sb = getServiceSupabase();
  const { data, error } = await sb
    .from("room_reviews")
    .select("id, guest_name, rating, comment, created_at")
    .eq("room_id", roomId)
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) throw error;
  return ((data ?? []) as ReviewRow[]).map(toReview);
}

export async function insertRoomReview(input: {
  roomId: string;
  guestName: string;
  rating: number;
  comment: string;
}): Promise<PublicRoomReview> {
  const sb = getServiceSupabase();
  const { data, error } = await sb
    .from("room_reviews")
    .insert({
      room_id: input.roomId,
      guest_name: input.guestName,
      rating: input.rating,
      comment: input.comment,
    })
    .select("id, guest_name, rating, comment, created_at")
    .single();
  if (error) throw error;
  return toReview(data as ReviewRow);
}

export async function deleteRoomReview(roomId: string, reviewId: string): Promise<boolean> {
  const sb = getServiceSupabase();
  const { data, error } = await sb
    .from("room_reviews")
    .delete()
    .eq("id", reviewId)
    .eq("room_id", roomId)
    .select("id");
  if (error) throw error;
  return ((data ?? []) as { id: string }[]).length > 0;
}
