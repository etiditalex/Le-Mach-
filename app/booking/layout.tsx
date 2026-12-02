import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

export const metadata = discoveryMetadata({
  title: "Book a Hotel Stay in Kilifi",
  description:
    "Book a hotel stay in Kilifi at Lemach Hotel. Standard, deluxe, and family rooms on the Kenya coast, just off the B69 Highway in Kilifi County.",
  path: "/booking",
  keywords: keywords(discoveryKeywords.brand, discoveryKeywords.stays, discoveryKeywords.coast, ["book hotel Kilifi", "reserve a stay in Kilifi"]),
});

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
