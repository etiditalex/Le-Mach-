import { getServiceSupabase } from "@/lib/supabase/service";

export async function loadBookingAlerts<T extends { kind: string; entity_id: string }>(rows: T[]) {
  const isBooking = (row: T) => row.kind === "booking_created" || row.kind === "booking_paid";
  const ids = [...new Set(rows.filter(isBooking).map(row => row.entity_id).filter(Boolean))];
  const details = new Map<string, [string, string][]>();
  if (ids.length) {
    const { data, error } = await getServiceSupabase().from("bookings")
      .select("id,first_name,last_name,email,phone,room_name,check_in,check_out,guests,nights,price_per_night,total_kes,special_requests,created_at,status,payment_provider,paid_at,mpesa,last_error")
      .in("id", ids);
    if (error) throw new Error(error.message);
    const kes = (n: number) => "KSh " + Number(n).toLocaleString("en-KE");
    const time = (s: string) => new Date(s).toLocaleString("en-KE", { timeZone: "Africa/Nairobi" });
    for (const b of data ?? []) {
      const fields: [string, string][] = [
        ["Guest", [b.first_name, b.last_name].join(" ")], ["Phone", b.phone], ["Email", b.email],
        ["Room", b.room_name], ["Check-in", b.check_in], ["Check-out", b.check_out],
        ["Guests", String(b.guests)], ["Nights", String(b.nights)],
        ["Nightly rate", kes(b.price_per_night)], ["Total", kes(b.total_kes)],
        ["Special requests", b.special_requests || "None"], ["Booking reference", b.id],
        ["Booked (EAT)", time(b.created_at)], ["Payment status", b.status.replace(/_/g, " ")],
        ["Payment method", b.payment_provider === "mpesa" ? "M-Pesa" : b.payment_provider],
        ["Paid (EAT)", b.paid_at && time(b.paid_at)], ["M-Pesa receipt", b.mpesa?.receiptNumber],
        ["Payment phone", b.mpesa?.phone], ["Checkout request ID", b.mpesa?.checkoutRequestId],
        ["Merchant request ID", b.mpesa?.merchantRequestId], ["Payment error", b.last_error],
      ];
      details.set(b.id, fields.filter(([, value]) => Boolean(value)));
    }
  }
  return rows.map(row => ({ ...row, bookingDetails: isBooking(row) ? details.get(row.entity_id) : undefined }));
}
