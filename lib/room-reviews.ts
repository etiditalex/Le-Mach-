export type PublicRoomReview = {
  id: string;
  guestName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type ParsedGuestReview =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; guestName: string; rating: number; comment: string }
  | { ok: false; error: string };

function cleanName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value.replace(/[\u0000-\u001F\u007F]/g, "").replace(/\s+/g, " ").trim();
  if (name.length < 2 || name.length > 80) return null;
  return name;
}

function cleanComment(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const comment = value
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (comment.length < 4 || comment.length > 1000) return null;
  return comment;
}

export function parseGuestReview(body: unknown): ParsedGuestReview {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Enter your name, a rating, and a comment." };
  }
  const record = body as { guestName?: unknown; rating?: unknown; comment?: unknown; website?: unknown };
  if (typeof record.website === "string" && record.website.trim()) {
    return { ok: true, honeypot: true };
  }

  const guestName = cleanName(record.guestName);
  if (!guestName) return { ok: false, error: "Add your name (2–80 characters)." };

  const rating = Number(record.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { ok: false, error: "Choose a star rating from 1 to 5." };
  }

  const comment = cleanComment(record.comment);
  if (!comment) return { ok: false, error: "Write a short comment about your stay (at least 4 characters)." };

  return { ok: true, honeypot: false, guestName, rating, comment };
}

export function reviewAverage(ratings: number[]): number | null {
  if (!ratings.length) return null;
  const total = ratings.reduce((sum, rating) => sum + rating, 0);
  return Math.round((total / ratings.length) * 10) / 10;
}
