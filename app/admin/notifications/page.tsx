import Link from "next/link";
import { getServiceSupabase } from "@/lib/supabase/service";
import RefreshNotifications from "../NotificationsRealtimeClient";

export const dynamic = "force-dynamic";
const pageSize = 25;

export default async function AdminNotificationsPage({ searchParams }: { searchParams: { page?: string } }) {
  const requested = Number(searchParams.page);
  const page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1;
  const start = (page - 1) * pageSize;
  const sb = getServiceSupabase();
  const [bookings, alerts, unread] = await Promise.all([
    sb.from("bookings").select("id,first_name,last_name,room_name,check_in,check_out,status,total_kes", { count: "exact" })
      .order("created_at", { ascending: false }).order("id", { ascending: false }).range(start, start + pageSize - 1),
    sb.from("admin_notifications").select("id,title,body,created_at,read").in("kind", ["food_created", "food_paid"])
      .order("created_at", { ascending: false }).limit(200),
    sb.from("admin_notifications").select("id", { head: true, count: "exact" }).eq("read", false),
  ]);
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <RefreshNotifications />
      <header><h1 className="text-2xl font-semibold">Bookings</h1>
        <p className="text-sm text-gray-600">{bookings.count ?? 0} bookings · {unread.count ?? 0} unread notifications</p>
      </header>
      {(bookings.error || alerts.error || unread.error) && <p role="alert">Some records could not be loaded. Retrying automatically.</p>}
      <ul className="divide-y rounded-lg border bg-white">
        {bookings.data?.map(b => (
          <li key={b.id}>
            <Link prefetch={false} href={`/admin/notifications/bookings/${encodeURIComponent(b.id)}?page=${page}`}
              className="grid gap-1 px-4 py-3 text-sm hover:bg-amber-50 focus-visible:outline sm:grid-cols-[2fr_2fr_1fr_auto] sm:items-center sm:gap-4">
              <span><strong className="block">{b.first_name} {b.last_name}</strong>{b.room_name}</span>
              <span>{b.check_in} → {b.check_out}</span>
              <span className="capitalize">{b.status.replace(/_/g, " ")}</span>
              <span>KSh {Number(b.total_kes).toLocaleString("en-KE")} ›</span>
            </Link>
          </li>
        ))}
      </ul>
      {!bookings.error && !bookings.data?.length && <p>No bookings on this page.</p>}
      <nav aria-label="Booking pages" className="flex gap-5 text-sm">
        {page > 1 && <Link href={`?page=${page - 1}`}>Previous</Link>}
        {page * pageSize < (bookings.count ?? 0) && <Link href={`?page=${page + 1}`}>Next</Link>}
      </nav>
      {!!alerts.data?.length && <section><h2 className="mb-2 text-lg font-semibold">Food order notifications</h2>
        <ul className="divide-y rounded-lg border bg-white">{alerts.data.map(a => (
          <li key={a.id} className="p-3 text-sm"><strong>{a.title}</strong> · {new Date(a.created_at).toLocaleString("en-KE", { timeZone: "Africa/Nairobi" })}{!a.read && " · Unread"}<p>{a.body}</p></li>
        ))}</ul>
      </section>}
    </div>
  );
}
