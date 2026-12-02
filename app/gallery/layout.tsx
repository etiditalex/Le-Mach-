import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

export const metadata = discoveryMetadata({
  title: "Kilifi Hotel Photos",
  description:
    "Photos of Lemach Hotel in Kilifi County: rooms, gardens, the swimming pool, and the restaurant on the Kenya coast.",
  path: "/gallery",
  keywords: keywords(discoveryKeywords.brand, discoveryKeywords.stays, discoveryKeywords.rooms, ["Lemach Hotel photos"]),
});

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
