import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

export const metadata = discoveryMetadata({
  title: "Meetings & Conferences in Kilifi",
  description:
    "Host a meeting or celebration at Lemach Hotel in Kilifi County, on the Kenya coast. The conference hall holds up to 100 guests, with a boardroom and catering.",
  path: "/meetings-events",
  keywords: keywords(discoveryKeywords.brand, discoveryKeywords.meetings, discoveryKeywords.coast, discoveryKeywords.stays),
});

export default function MeetingsEventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
