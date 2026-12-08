"use client";

import PaymentPanel from "@/components/PaymentPanel";

export default function BookingPayment({ id, receiptUrl }: { id: string; receiptUrl: string }) {
  return <PaymentPanel target="booking" entityId={id} onPaid={() => window.location.replace(receiptUrl)} />;
}
