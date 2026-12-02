import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

export const metadata = discoveryMetadata({
  title: "Hotel Rooms & Stays in Kilifi",
  description:
    "Hotel rooms and stays in Kilifi at Lemach Hotel, on the Kenya coast. Standard from KSh 4,500, a two-bedroom deluxe, and a family suite with breakfast.",
  path: "/rooms",
  keywords: keywords(discoveryKeywords.brand, discoveryKeywords.stays, discoveryKeywords.rooms, discoveryKeywords.coast),
});

export default function RoomsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
