import Link from "next/link";
import { notFound } from "next/navigation";
import { getBookingById } from "@/lib/repositories/bookings";
import RefreshNotifications from "../../../NotificationsRealtimeClient";

export const dynamic = "force-dynamic";

export default async function BookingDetails({ params, searchParams }: { params: { id: string }; searchParams: { page?: string } }) {
  const b = await getBookingById(params.id);
  if (!b) notFound();
  const time = (s: string) => new Date(s).toLocaleString("en-KE", { timeZone: "Africa/Nairobi" });
  const money = (n: number) => "KSh " + n.toLocaleString("en-KE");
  const groups = [
    { title: "Guest and stay", fields: [
    ["Booking reference", b.id], ["Booked (EAT)", time(b.createdAt)],
    ["Email", b.email], ["Phone", b.phone], ["Room", b.roomName], ["Check-in", b.checkIn],
    ["Check-out", b.checkOut], ["Guests", b.guests], ["Nights", b.nights],

    ["Special requests", b.specialRequests || "None"],
    ] },
    { title: "Payment information", fields: [
    ["Nightly rate", money(b.pricePerNight)], ["Total", money(b.totalKes)], ["Payment status", b.status.replace(/_/g, " ")],
    ["Payment method", b.paymentProvider === "mpesa" ? "M-Pesa" : b.paymentProvider],
    ["Paid (EAT)", b.paidAt && time(b.paidAt)], ["M-Pesa receipt", b.mpesa?.receiptNumber],
    ["Payment phone", b.mpesa?.phone], ["Checkout request ID", b.mpesa?.checkoutRequestId],
    ["Merchant request ID", b.mpesa?.merchantRequestId], ["Payment error", b.lastError],
    ] },
  ] as const;
  return <section className="mx-auto max-w-3xl space-y-5">
    <RefreshNotifications />
    <Link className="text-sm underline" href={{ pathname: "/admin/notifications", query: { page: searchParams.page || "1" } }}>← Back to bookings</Link>
    <h1 className="text-2xl font-semibold">Booking for {b.firstName} {b.lastName}</h1>
    {groups.map(({ title, fields }) => (
    <section key={title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <h2 className="bg-[#fff3c9] px-5 py-3 text-[20px] font-bold">{title}</h2>
      <dl className="grid gap-5 p-5 sm:grid-cols-2">
      {fields.map(([label, value]) => value != null && value !== "" && (
        <div key={label}><dt className="text-sm text-gray-500">{label}</dt>
          <dd className="whitespace-pre-wrap break-words text-sm">{value}</dd></div>
      ))}
      </dl>
    </section>
    ))}
  </section>;
}
