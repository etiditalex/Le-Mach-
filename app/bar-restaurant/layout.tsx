import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

export const metadata = discoveryMetadata({
  title: "Restaurant & Bar in Kilifi",
  description:
    "Restaurant and bar at Lemach Hotel in Kilifi, on the Kenya coast. Local and international plates, with beers, wine, and spirits.",
  path: "/bar-restaurant",
  keywords: keywords(discoveryKeywords.brand, discoveryKeywords.dining, discoveryKeywords.coast),
});

export default function BarRestaurantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
