import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

export const metadata = discoveryMetadata({
  title: "Restaurant Menu in Kilifi",
  description:
    "Food and drinks menu at Lemach Hotel in Kilifi County. Dine in or order from the hotel restaurant and bar on the Kenya coast.",
  path: "/menu",
  keywords: keywords(discoveryKeywords.brand, discoveryKeywords.dining, ["Lemach Hotel menu", "food in Kilifi"]),
});

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
