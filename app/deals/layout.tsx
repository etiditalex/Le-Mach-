import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

export const metadata = discoveryMetadata({
  title: "Kilifi Hotel Rates & Stays",
  description:
    "Room rates at Lemach Hotel in Kilifi. Standard from KSh 4,500, deluxe from KSh 8,000, and the family suite with breakfast at KSh 10,000.",
  path: "/deals",
  keywords: keywords(discoveryKeywords.brand, discoveryKeywords.stays, discoveryKeywords.rooms, ["Kilifi hotel rates", "Kilifi hotel deals"]),
});

export default function DealsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
