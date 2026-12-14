"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import StarRating from "@/components/StarRating";
import { parseGuestReview, type PublicRoomReview } from "@/lib/room-reviews";

function formatDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" });
}

export default function RoomReviews({
  roomId,
  reviews,
  average,
  loading,
  onPosted,
}: {
  roomId: string;
  reviews: PublicRoomReview[] | null;
  average: number | null;
  loading: boolean;
  onPosted: () => void;
}) {
  const [guestName, setGuestName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [thanks, setThanks] = useState(false);
  const [sending, setSending] = useState(false);
  const count = reviews?.length ?? 0;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setThanks(false);
    const parsed = parseGuestReview({ guestName, rating, comment, website });
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }
    if (parsed.honeypot) {
      setThanks(true);
      setError(null);
      return;
    }

    setSending(true);
    setError(null);
    try {
      const response = await fetch(`/api/public/rooms/${encodeURIComponent(roomId)}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: parsed.guestName,
          rating: parsed.rating,
          comment: parsed.comment,
          website,
        }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Could not post your review.");
      setGuestName("");
      setRating(0);
      setComment("");
      setThanks(true);
      onPosted();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not post your review.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="guest-reviews" className="scroll-mt-28 rounded-lg border border-gray-200 bg-white p-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-sans text-2xl font-bold text-gray-800">Guest reviews</h2>
        {!loading && count > 0 && average != null && (
          <p className="inline-flex items-center gap-2 text-sm text-gray-600">
            <StarRating value={average} />
            <span>
              {average.toFixed(1)} from {count} {count === 1 ? "review" : "reviews"}
            </span>
          </p>
        )}
      </div>

      <form onSubmit={(event) => void submit(event)} className="relative space-y-4 border-b border-gray-100 pb-6">
        <p className="text-sm text-gray-600">Stayed with us? Rate this room and leave a comment.</p>
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
          <label>
            Website
            <input
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </label>
        </div>
        <div>
          <label htmlFor="review-name" className="mb-1 block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            id="review-name"
            value={guestName}
            onChange={(event) => setGuestName(event.target.value)}
            maxLength={80}
            autoComplete="name"
            className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-primary"
          />
        </div>
        <div>
          <p className="mb-1 text-sm font-medium text-gray-700">Rating</p>
          <div className="flex gap-1" role="group" aria-label="Star rating">
            {Array.from({ length: 5 }, (_, index) => {
              const value = index + 1;
              const filled = value <= rating;
              return (
                <button
                  key={value}
                  type="button"
                  aria-label={`Rate ${value} out of 5`}
                  aria-pressed={rating === value}
                  onClick={() => setRating(value)}
                  className="rounded p-1 hover:bg-amber-50"
                >
                  <Star className={`h-7 w-7 ${filled ? "fill-secondary text-secondary-dark" : "text-[#D9D1C7]"}`} />
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <label htmlFor="review-comment" className="mb-1 block text-sm font-medium text-gray-700">
            Comment
          </label>
          <textarea
            id="review-comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            rows={4}
            maxLength={1000}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-primary"
          />
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        {thanks && <p className="text-sm text-green-800">Thank you. Your review is on this room.</p>}
        <button
          type="submit"
          disabled={sending}
          className="rounded-lg bg-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
        >
          {sending ? "Posting…" : "Post review"}
        </button>
      </form>

      <div className="mt-6 space-y-5">
        {loading && <p className="text-sm text-gray-500">Loading reviews…</p>}
        {!loading && count === 0 && (
          <p className="text-sm text-gray-500">No reviews yet. Be the first to share how this room felt.</p>
        )}
        {reviews?.map((review) => (
          <article key={review.id} className="border-b border-gray-100 pb-5 last:border-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-gray-800">{review.guestName}</p>
              <div className="flex items-center gap-2">
                <StarRating value={review.rating} />
                <span className="sr-only">{review.rating} out of 5 stars</span>
                {formatDate(review.createdAt) && (
                  <time dateTime={review.createdAt} className="text-xs text-gray-500">
                    {formatDate(review.createdAt)}
                  </time>
                )}
              </div>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-gray-600">{review.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
