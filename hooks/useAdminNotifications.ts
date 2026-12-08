"use client";

import { useSyncExternalStore } from "react";
import type { NotificationSummary } from "@/lib/repositories/admin-overview";

type LiveState = { unread?: number; notifications?: NotificationSummary[]; error?: string };
const empty: LiveState = {};
let state = empty;
let stream: EventSource | null = null;
const listeners = new Set<() => void>();

function publish(next: LiveState) {
  state = next;
  listeners.forEach(notify => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (!stream) {
    stream = new EventSource("/api/admin/notifications/stream");
    stream.addEventListener("snapshot", event => {
      try {
        const data = JSON.parse(event.data);
        if (typeof data.unread === "number" && Array.isArray(data.notifications)) {
          publish({ unread: data.unread, notifications: data.notifications });
        }
      } catch { /* Wait for the next complete snapshot. */ }
    });
    stream.onerror = () => publish({ ...state, error: "Realtime connection lost. Retrying." });
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      stream?.close();
      stream = null;
      state = empty;
    }
  };
}

export function useAdminNotifications() {
  return useSyncExternalStore(subscribe, () => state, () => empty);
}
