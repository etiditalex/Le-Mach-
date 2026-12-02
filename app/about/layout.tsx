import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

export const metadata = discoveryMetadata({
  title: "About Lemach Hotel in Kilifi",
  description:
    "Lemach Hotel has welcomed guests in Kilifi County since 2010. A stay on the Kenya coast, just off the B69 Highway, between Mombasa and Malindi.",
  path: "/about",
  keywords: keywords(discoveryKeywords.brand, discoveryKeywords.stays, discoveryKeywords.coast),
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
