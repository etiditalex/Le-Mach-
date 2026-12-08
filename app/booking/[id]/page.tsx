import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getBookingById } from "@/lib/repositories/bookings";
import BookingPayment from "./BookingPayment";

export const dynamic = "force-dynamic";
export const metadata = { title: "Your booking", robots: { index: false, follow: false }, referrer: "no-referrer" as const };

export default async function BookingConfirmation({ params, searchParams }: {
  params: { id: string }; searchParams: { key?: string; pay?: string };
}) {
  if (!searchParams.key) notFound();
  const booking = await getBookingById(params.id);
  if (!booking || booking.receiptKey !== searchParams.key) notFound();
  const query = new URLSearchParams({ key: booking.receiptKey });
  const url = `/booking/${booking.id}?${query}`;
  const receiptUrl = `/receipt/booking/${booking.id}?${query}`;
  if (booking.status === "paid") redirect(receiptUrl);
  const cancelled = booking.status === "cancelled";
  const paying = !cancelled && (searchParams.pay === "1" || booking.status === "processing_mpesa");

  return <main><Header />
    <section className="mx-auto max-w-xl space-y-5 px-5 pb-16 pt-28">
      <h1 className="text-3xl font-bold text-primary">{cancelled ? "Booking cancelled" : "Booking submitted"}</h1>
      <p>{booking.roomName} · {booking.checkIn} to {booking.checkOut}</p>
      <p className="break-all">Booking reference <strong>{booking.id}</strong></p>
      {!cancelled && <>
        <p>Balance due <strong>KSh {booking.totalKes.toLocaleString("en-KE")}</strong></p>
        {paying ? <BookingPayment id={booking.id} receiptUrl={receiptUrl} /> : <>
          <p>Your booking is saved. Bookmark this private page to return and pay for the same booking later.</p>
          <Link href={url + "&pay=1"} className="inline-block rounded-lg bg-primary px-5 py-3 font-semibold text-white">Pay with M-Pesa</Link>
        </>}
      </>}
      <p><Link href="/" className="underline">Return to hotel homepage</Link></p>
    </section>
    <Footer />
  </main>;
}
