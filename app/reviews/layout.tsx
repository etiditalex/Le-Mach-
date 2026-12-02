import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

export const metadata = discoveryMetadata({
  title: "Lemach Hotel Reviews",
  description:
    "Google reviews of Lemach Hotel, a stay in Kilifi County on the Kenya coast, just off the B69 Highway.",
  path: "/reviews",
  keywords: keywords(discoveryKeywords.brand, discoveryKeywords.stays, ["Lemach Hotel reviews", "Kilifi hotel reviews"]),
});

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
