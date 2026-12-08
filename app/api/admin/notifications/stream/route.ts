import { loadBookingAlerts } from "@/lib/repositories/booking-alerts";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-auth";
import { getServiceSupabase } from "@/lib/supabase/service";

export const runtime = "nodejs";

type Snapshot = {
  unread: number;
  notifications: unknown[];
  serverTime: string;
};

async function fetchSnapshot(detailed: boolean): Promise<Snapshot> {
  const sb = getServiceSupabase();
  const [unreadRes, listRes] = await Promise.all([
    sb.from("admin_notifications").select("id", { count: "exact", head: true }).eq("read", false),
    sb
      .from("admin_notifications")
      .select("id, kind, title, body, read, created_at, entity_id")
      .order("created_at", { ascending: false })
      .limit(detailed ? 200 : 50),
  ]);

  if (unreadRes.error) throw new Error(unreadRes.error.message);
  if (listRes.error) throw new Error(listRes.error.message);

  return {
    unread: unreadRes.count ?? 0,
    notifications: detailed ? await loadBookingAlerts(listRes.data ?? []) : listRes.data ?? [],
    serverTime: new Date().toISOString(),
  };
}

export async function GET(req: Request) {
  const auth = await requireAdminApi();
  if (auth instanceof NextResponse) return auth;

  const encoder = new TextEncoder();
  const detailed = new URL(req.url).searchParams.get("details") === "booking";
  let lastJson = "";
  let closed = false;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const safeEnqueue = (chunk: Uint8Array) => {
        if (closed) return;
        try {
          controller.enqueue(chunk);
        } catch {
          closed = true;
        }
      };

      const send = (event: string, data: unknown) => {
        if (closed) return;
        const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
        safeEnqueue(encoder.encode(payload));
      };

      try {
        const snap = await fetchSnapshot(detailed);
        lastJson = JSON.stringify(snap);
        send("snapshot", snap);
      } catch (e) {
        send("error", { error: e instanceof Error ? e.message : "Failed to load notifications" });
      }

      const intervalMs = 1500;
      const t = setInterval(() => {
        void (async () => {
          if (closed) return;
          try {
            const snap = await fetchSnapshot(detailed);
            if (closed) return;
            const json = JSON.stringify(snap);
            if (json !== lastJson) {
              lastJson = json;
              send("snapshot", snap);
            } else {
              safeEnqueue(encoder.encode(`: ping\n\n`));
            }
          } catch (e) {
            if (closed) return;
            send("error", { error: e instanceof Error ? e.message : "Stream error" });
          }
        })();
      }, intervalMs);

      req.signal.addEventListener("abort", () => {
        closed = true;
        clearInterval(t);
        try {
          controller.close();
        } catch {
          // ignore
        }
      });

      setTimeout(() => {
        closed = true;
        clearInterval(t);
        try {
          controller.close();
        } catch {
          // ignore
        }
      }, 10 * 60 * 1000);
    },
    cancel() {
      closed = true;
    },
  });

  return new NextResponse(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}

