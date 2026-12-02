import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

export const metadata = discoveryMetadata({
  title: "Contact a Kilifi Hotel",
  description:
    "Contact Lemach Hotel in Kilifi County for a stay, a table, or a meeting. The hotel is on the B69 Highway, on the Kenya coast.",
  path: "/contact",
  keywords: keywords(discoveryKeywords.brand, discoveryKeywords.stays, ["Lemach Hotel phone", "Lemach Hotel address", "B69 Highway Kilifi"]),
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
