"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Loader2, Pencil, Trash2, X } from "lucide-react";
import StarRating from "@/components/StarRating";
import { editableRoomImageUrls, isStarterRoomPhoto, MAX_ROOM_IMAGES, publicRoomImageUrls } from "@/lib/room-images";
import type { PublicRoomReview } from "@/lib/room-reviews";

type Room = {
  id: string;
  name: string;
  description: string;
  price_per_night: number;
  image: string;
  images?: unknown;
  images_managed?: boolean | null;
};

type DraftPhoto = {
  key: string;
  url: string;
  file?: File;
};

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_BYTES = 5 * 1024 * 1024;

async function uploadRoomImage(file: File): Promise<string> {
  const fd = new FormData();
  fd.set("file", file);
  const res = await fetch("/api/admin/rooms/upload", {
    method: "POST",
    body: fd,
  });
  const data = (await res.json()) as { url?: string; error?: string };
  if (!res.ok || !data.url) throw new Error(data.error || "Upload failed");
  return data.url;
}

function releaseDrafts(photos: DraftPhoto[]) {
  for (const photo of photos) {
    if (photo.file && photo.url.startsWith("blob:")) URL.revokeObjectURL(photo.url);
  }
}

export default function RoomsPanel() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [photos, setPhotos] = useState<DraftPhoto[]>([]);
  const [guestReviews, setGuestReviews] = useState<PublicRoomReview[]>([]);
  const [reviewsNote, setReviewsNote] = useState<string | null>(null);
  const photosRef = useRef<DraftPhoto[]>([]);
  photosRef.current = photos;

  const emptyForm = {
    id: "",
    name: "",
    description: "",
    price_per_night: "",
  };
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    return () => releaseDrafts(photosRef.current);
  }, []);

  const replacePhotos = useCallback((next: DraftPhoto[]) => {
    releaseDrafts(photosRef.current);
    setPhotos(next);
  }, []);

  const load = useCallback(async () => {
    setErr(null);
    const res = await fetch("/api/admin/rooms");
    const data = (await res.json()) as { rooms?: Room[]; error?: string };
    if (!res.ok) {
      setErr(data.error || "Failed to load");
      setRooms([]);
    } else {
      setRooms(data.rooms ?? []);
    }
    setLoading(false);
  }, []);

  const loadReviews = useCallback(async (roomId: string) => {
    setReviewsNote(null);
    setGuestReviews([]);
    const res = await fetch(`/api/admin/rooms/${encodeURIComponent(roomId)}/reviews`);
    const data = (await res.json()) as { reviews?: PublicRoomReview[]; error?: string };
    if (!res.ok) {
      setReviewsNote(data.error || "Could not load guest reviews.");
      return;
    }
    setGuestReviews(data.reviews ?? []);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const startEdit = (r: Room) => {
    setEditingId(r.id);
    setForm({
      id: r.id,
      name: r.name,
      description: r.description ?? "",
      price_per_night: String(r.price_per_night),
    });
    const urls = editableRoomImageUrls({
      id: r.id,
      image: r.image,
      images: r.images,
      imagesManaged: r.images_managed === true,
    });
    replacePhotos(urls.map((url) => ({ key: crypto.randomUUID(), url })));
    void loadReviews(r.id);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    replacePhotos([]);
    setGuestReviews([]);
    setReviewsNote(null);
  };

  const onPickFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!picked.length) return;

    const accepted: File[] = [];
    const rejected: string[] = [];
    for (const file of picked) {
      if (!ALLOWED.has(file.type)) {
        rejected.push(`${file.name} is not a JPEG, PNG, WebP, or GIF`);
        continue;
      }
      if (file.size > MAX_BYTES) {
        rejected.push(`${file.name} is over 5 MB`);
        continue;
      }
      accepted.push(file);
    }

    const roomLeft = MAX_ROOM_IMAGES - photos.length;
    const nextFiles = accepted.slice(0, Math.max(0, roomLeft));
    const skipped = accepted.length - nextFiles.length;
    if (rejected.length || skipped > 0) {
      const notes = [...rejected];
      if (skipped > 0 || roomLeft < accepted.length) {
        notes.push(`A room can have at most ${MAX_ROOM_IMAGES} photos.`);
      }
      setErr(notes.join(" "));
    } else {
      setErr(null);
    }
    if (!nextFiles.length) return;
    setPhotos([
      ...photos,
      ...nextFiles.map((file) => ({
        key: crypto.randomUUID(),
        url: URL.createObjectURL(file),
        file,
      })),
    ]);
  };

  const removePhoto = (key: string) => {
    const target = photos.find((photo) => photo.key === key);
    if (target?.file) URL.revokeObjectURL(target.url);
    setPhotos(photos.filter((photo) => photo.key !== key));
  };

  const movePhoto = (key: string, direction: -1 | 1) => {
    setPhotos((current) => {
      const index = current.findIndex((photo) => photo.key === key);
      const next = index + direction;
      if (index < 0 || next < 0 || next >= current.length) return current;
      const copy = [...current];
      const [item] = copy.splice(index, 1);
      copy.splice(next, 0, item);
      return copy;
    });
  };

  const makeCover = (key: string) => {
    setPhotos((current) => {
      const index = current.findIndex((photo) => photo.key === key);
      if (index <= 0) return current;
      const copy = [...current];
      const [item] = copy.splice(index, 1);
      copy.unshift(item);
      return copy;
    });
  };

  const save = async () => {
    setSaving(true);
    setErr(null);
    try {
      if (!photos.length) throw new Error("Add at least one photo.");
      if (photos.length > MAX_ROOM_IMAGES) {
        throw new Error(`A room can have at most ${MAX_ROOM_IMAGES} photos.`);
      }

      const images = await Promise.all(
        photos.map(async (photo) => (photo.file ? uploadRoomImage(photo.file) : photo.url))
      );

      if (editingId) {
        const uploads = images.filter((url) => !isStarterRoomPhoto(url, editingId));
        const res = await fetch(`/api/admin/rooms/${encodeURIComponent(editingId)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            description: form.description,
            price_per_night: Number(form.price_per_night),
            ...(uploads.length ? { images: uploads } : {}),
          }),
        });
        const data = (await res.json()) as { error?: string };
        if (!res.ok) throw new Error(data.error || "Save failed");
      } else {
        const res = await fetch("/api/admin/rooms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: form.id.trim() || undefined,
            name: form.name,
            description: form.description,
            price_per_night: Number(form.price_per_night),
            images,
          }),
        });
        const data = (await res.json()) as { error?: string };
        if (!res.ok) throw new Error(data.error || "Create failed");
      }
      cancelEdit();
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Error");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm(`Delete room "${id}"? Bookings referencing it will block this.`)) return;
    setErr(null);
    const res = await fetch(`/api/admin/rooms/${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setErr(data.error || "Delete failed");
      return;
    }
    if (editingId === id) cancelEdit();
    await load();
  };

  const removeReview = async (reviewId: string) => {
    if (!editingId) return;
    if (!confirm("Remove this guest review?")) return;
    setReviewsNote(null);
    const res = await fetch(
      `/api/admin/rooms/${encodeURIComponent(editingId)}/reviews?reviewId=${encodeURIComponent(reviewId)}`,
      { method: "DELETE" }
    );
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setReviewsNote(data.error || "Could not delete that review.");
      return;
    }
    setGuestReviews((current) => current.filter((review) => review.id !== reviewId));
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <p className="text-[16px] font-normal leading-5 tracking-normal text-gray-500">
        Add up to {MAX_ROOM_IMAGES} photos for each room, including standard, studio, and family. Saving replaces the
        original photos on the public room lists and room page. Use Set as cover on any photo, then save.
      </p>

      {err && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[16px] font-normal text-red-800">{err}</div>
      )}

      <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-[20px] font-bold tracking-normal text-gray-900">{editingId ? "Edit room" : "Add room"}</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {!editingId && (
            <div>
              <label className="mb-1 block text-[15px] font-normal tracking-normal text-gray-600">Id (url slug)</label>
              <input
                value={form.id}
                onChange={(e) => setForm({ ...form, id: e.target.value })}
                placeholder="e.g. studio — auto from name if empty"
                className="w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 focus:bg-white focus:outline-primary-dark"
              />
            </div>
          )}
          {editingId && (
            <div>
              <label className="mb-1 block text-[15px] font-normal tracking-normal text-gray-600">Id</label>
              <input value={form.id} disabled className="w-full rounded-lg border bg-gray-50 px-3 py-2" />
            </div>
          )}
          <div>
            <label className="mb-1 block text-[15px] font-normal tracking-normal text-gray-600">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 focus:bg-white focus:outline-primary-dark"
            />
          </div>
          <div>
            <label className="mb-1 block text-[15px] font-normal tracking-normal text-gray-600">Price / night (KSh)</label>
            <input
              type="number"
              min={0}
              value={form.price_per_night}
              onChange={(e) => setForm({ ...form, price_per_night: e.target.value })}
              className="w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 focus:bg-white focus:outline-primary-dark"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="room-photos" className="mb-1 block text-[15px] font-normal tracking-normal text-gray-600">
              Photos ({photos.length}/{MAX_ROOM_IMAGES})
            </label>
            <input
              id="room-photos"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/gif"
              disabled={photos.length >= MAX_ROOM_IMAGES}
              onChange={onPickFiles}
              className="w-full text-gray-600 file:mr-3 file:rounded-lg file:border file:border-gray-300 file:bg-white file:px-3 file:py-1.5 disabled:opacity-50"
            />
            <p className="mt-1 text-[15px] font-normal tracking-normal text-gray-500">
              Add several at once. Set as cover puts that photo first on the public room page. Remove any you do not
              want guests to see.
            </p>
          </div>
          {photos.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:col-span-2 lg:grid-cols-5">
              {photos.map((photo, index) => (
                <div key={photo.key} className="space-y-1">
                  <div className="relative aspect-square overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                    <Image src={photo.url} alt="" fill className="object-cover" unoptimized />
                    {index === 0 && (
                      <span className="absolute left-1 top-1 rounded bg-white/95 px-1.5 py-0.5 text-[11px] font-semibold text-gray-800">
                        Cover
                      </span>
                    )}
                    <button
                      type="button"
                      aria-label={`Remove photo ${index + 1}`}
                      onClick={() => removePhoto(photo.key)}
                      className="absolute right-1 top-1 rounded-full bg-white p-1 text-gray-700 shadow hover:text-red-600"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <button
                      type="button"
                      aria-label="Move photo earlier"
                      disabled={index === 0}
                      onClick={() => movePhoto(photo.key, -1)}
                      className="rounded p-1 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    {index === 0 ? (
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">Cover</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => makeCover(photo.key)}
                        className="rounded px-1 py-0.5 text-[11px] font-semibold text-primary hover:bg-logo"
                      >
                        Set as cover
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label="Move photo later"
                      disabled={index === photos.length - 1}
                      onClick={() => movePhoto(photo.key, 1)}
                      className="rounded p-1 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="md:col-span-2">
            <label className="mb-1 block text-[15px] font-normal tracking-normal text-gray-600">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}
              className="w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 focus:bg-white focus:outline-primary-dark"
            />
          </div>
          {editingId && (
            <div className="space-y-3 md:col-span-2">
              <h3 className="text-[16px] font-semibold text-gray-900">Guest comments</h3>
              {reviewsNote && <p className="text-sm text-red-700">{reviewsNote}</p>}
              {guestReviews.length === 0 && !reviewsNote && (
                <p className="text-sm text-gray-500">No guest comments on this room yet.</p>
              )}
              {guestReviews.map((review) => (
                <div key={review.id} className="flex items-start justify-between gap-3 rounded-lg border border-gray-100 px-3 py-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">{review.guestName}</span>
                      <StarRating value={review.rating} />
                    </div>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-gray-600">{review.comment}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void removeReview(review.id)}
                    className="shrink-0 rounded-lg p-2 text-red-600 hover:bg-red-50"
                    aria-label={`Delete review from ${review.guestName}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving || !form.name.trim() || photos.length === 0}
            onClick={() => void save()}
            className="inline-flex items-center gap-2 rounded-lg bg-primary-dark px-4 py-2 text-white hover:bg-primary disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {editingId ? "Save changes" : "Create room"}
          </button>
          {(editingId || form.name || photos.length > 0) && (
            <button type="button" onClick={cancelEdit} className="rounded-lg border px-4 py-2">
              Cancel
            </button>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-[15px] font-normal tracking-normal">
            <thead className="bg-[#fff3c9] text-left text-[13px] font-medium tracking-normal text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">Room</th>
                <th className="px-4 py-3 font-medium">Id</th>
                <th className="px-4 py-3 font-medium">Photos</th>
                <th className="px-4 py-3 font-medium">Price / night</th>
                <th className="w-24 px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rooms.map((r) => {
                const guestPhotos = publicRoomImageUrls({
                  id: r.id,
                  image: r.image,
                  images: r.images,
                  imagesManaged: r.images_managed === true,
                });
                const count = guestPhotos.length;
                const thumb = guestPhotos[0] || r.image;
                return (
                  <tr key={r.id} className={editingId === r.id ? "bg-amber-50/50" : ""}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-gray-100">
                          <Image src={thumb} alt="" fill className="object-cover" unoptimized />
                        </div>
                        <span className="text-[15px] font-medium tracking-normal text-gray-900">{r.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-[15px] font-normal">{r.id}</td>
                    <td className="px-4 py-3 tabular-nums">{count}</td>
                    <td className="px-4 py-3 tabular-nums">KSh {r.price_per_night.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => startEdit(r)}
                          className="rounded-lg p-2 text-primary hover:bg-gray-100"
                          aria-label={`Edit ${r.name}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void remove(r.id)}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          aria-label={`Delete ${r.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
