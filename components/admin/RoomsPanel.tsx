"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Pencil, Trash2, Loader2 } from "lucide-react";

type Room = {
  id: string;
  name: string;
  description: string;
  price_per_night: number;
  image: string;
};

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

export default function RoomsPanel() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const emptyForm = {
    id: "",
    name: "",
    description: "",
    price_per_night: "",
  };
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const clearFile = useCallback(() => {
    setImageFile(null);
    setPreviewUrl((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev);
      return null;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:")) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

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

  useEffect(() => {
    void load();
  }, [load]);

  const startEdit = (r: Room) => {
    clearFile();
    setEditingId(r.id);
    setForm({
      id: r.id,
      name: r.name,
      description: r.description ?? "",
      price_per_night: String(r.price_per_night),
    });
    setPreviewUrl(r.image);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    clearFile();
    setPreviewUrl(null);
  };

  const onPickFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    clearFile();
    setImageFile(f);
    setPreviewUrl(URL.createObjectURL(f));
  };

  const save = async () => {
    setSaving(true);
    setErr(null);
    try {
      let imageUrl: string;

      if (imageFile) {
        imageUrl = await uploadRoomImage(imageFile);
      } else if (editingId && previewUrl && !previewUrl.startsWith("blob:")) {
        imageUrl = previewUrl;
      } else {
        throw new Error("Choose an image from your device");
      }

      if (editingId) {
        const payload: Record<string, unknown> = {
          name: form.name,
          description: form.description,
          price_per_night: Number(form.price_per_night),
        };
        if (imageFile) payload.image = imageUrl;

        const res = await fetch(`/api/admin/rooms/${encodeURIComponent(editingId)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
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
            image: imageUrl,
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

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <p className="text-[16px] font-normal leading-5 tracking-normal text-gray-500">
        Manage room types, rates, images, and descriptions. Images are uploaded from your device to Supabase Storage.
      </p>

      {err && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[16px] font-normal text-red-800">{err}</div>
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-[20px] font-bold tracking-normal text-gray-900">{editingId ? "Edit room" : "Add room"}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {!editingId && (
            <div>
              <label className="mb-1 block text-[15px] font-normal tracking-normal text-gray-600">Id (url slug)</label>
              <input
                value={form.id}
                onChange={(e) => setForm({ ...form, id: e.target.value })}
                placeholder="e.g. deluxe — auto from name if empty"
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
            <label className="mb-1 block text-[15px] font-normal tracking-normal text-gray-600">Image (from device)</label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={onPickFile}
              className="w-full text-gray-600 file:mr-3 file:rounded-lg file:border file:border-gray-300 file:bg-white file:px-3 file:py-1.5"
            />
            {editingId && !imageFile && (
              <p className="mt-1 text-[15px] font-normal tracking-normal text-gray-500">
                Leave unchanged to keep the current photo, or pick a new file to replace it.
              </p>
            )}
          </div>
          {previewUrl && (
            <div className="md:col-span-2 flex items-start gap-4">
              <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 shrink-0">
                <Image src={previewUrl} alt="Preview" fill className="object-cover" unoptimized />
              </div>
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
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving || !form.name.trim()}
            onClick={() => void save()}
            className="inline-flex items-center gap-2 rounded-lg bg-primary-dark px-4 py-2 text-white hover:bg-primary disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            {editingId ? "Save changes" : "Create room"}
          </button>
          {(editingId || form.name) && (
            <button type="button" onClick={cancelEdit} className="rounded-lg border px-4 py-2">
              Cancel
            </button>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-[15px] font-normal tracking-normal">
            <thead className="bg-[#fff3c9] text-left text-[13px] font-medium tracking-normal text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">Room</th>
                <th className="px-4 py-3 font-medium">Id</th>
                <th className="px-4 py-3 font-medium">Price / night</th>
                <th className="w-24 px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rooms.map((r) => (
                <tr key={r.id} className={editingId === r.id ? "bg-amber-50/50" : ""}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-md overflow-hidden bg-gray-100 shrink-0">
                        <Image src={r.image} alt="" fill className="object-cover" unoptimized />
                      </div>
                      <span className="text-[15px] font-medium tracking-normal text-gray-900">{r.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[15px] font-normal">{r.id}</td>
                  <td className="px-4 py-3 tabular-nums">KSh {r.price_per_night.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => startEdit(r)}
                        className="p-2 rounded-lg hover:bg-gray-100 text-primary"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void remove(r.id)}
                        className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
