"use client";

import { useCallback, useEffect, useState } from "react";
import type { PublicRoomReview } from "@/lib/room-reviews";

export function useRoomReviews(roomId: string) {
  const [reviews, setReviews] = useState<PublicRoomReview[] | null>(null);
  const [average, setAverage] = useState<number | null>(null);

  const reload = useCallback(async () => {
    try {
      const response = await fetch(`/api/public/rooms/${encodeURIComponent(roomId)}/reviews`, {
        cache: "no-store",
      });
      const data = (await response.json()) as {
        reviews?: PublicRoomReview[];
        average?: number | null;
        error?: string;
      };
      if (!response.ok) throw new Error(data.error || "Could not load reviews");
      setReviews(data.reviews ?? []);
      setAverage(typeof data.average === "number" ? data.average : null);
    } catch {
      setReviews([]);
      setAverage(null);
    }
  }, [roomId]);

  useEffect(() => {
    setReviews(null);
    setAverage(null);
    void reload();
  }, [reload]);

  return {
    reviews,
    average,
    count: reviews?.length ?? 0,
    loading: reviews === null,
    reload,
  };
}
