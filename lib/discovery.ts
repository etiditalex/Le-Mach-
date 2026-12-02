import type { Metadata } from "next";
import { SITE_OG_IMAGE_URL } from "@/lib/site";

/**
 * Search phrases for Google, answer engines, and generative engines.
 * Used only in metadata and JSON-LD, never rendered on the page.
 */
export const discoveryKeywords = {
  brand: [
    "Lemach Hotel",
    "Le Mach Hotel",
    "Lemach Hotel Kilifi",
    "Lemach Hotel & Accommodations",
    "Le Mach Hotel & Accommodations",
  ],
  stays: [
    "hotels in Kilifi",
    "hotel in Kilifi",
    "stays in Kilifi",
    "Kilifi stays",
    "where to stay in Kilifi",
    "accommodation in Kilifi",
    "Kilifi accommodation",
    "Kilifi County hotel",
    "hotel in Kilifi County",
  ],
  coast: [
    "coastal Kenya hotel",
    "Kenya coast stay",
    "Kenya coast hotel",
    "hotel on the Kenya coast",
    "hotels on the Kenyan coast",
    "hotel between Mombasa and Malindi",
    "stay on the Kenya coast",
  ],
  rooms: [
    "Kilifi hotel rooms",
    "family hotel Kilifi",
    "family suite Kilifi",
    "hotel with pool in Kilifi",
  ],
  dining: [
    "restaurant in Kilifi",
    "hotel restaurant Kilifi",
    "bar in Kilifi",
  ],
  meetings: [
    "conference hotel Kilifi",
    "meetings in Kilifi",
    "event venue Kilifi County",
    "conference hall Kilifi",
  ],
} as const;

export const coreDiscoveryKeywords = unique([
  ...discoveryKeywords.brand,
  ...discoveryKeywords.stays,
  ...discoveryKeywords.coast,
  ...discoveryKeywords.rooms,
  ...discoveryKeywords.dining,
  ...discoveryKeywords.meetings,
  "hotel off B69 Highway Kilifi",
]);

export function keywords(...groups: readonly (readonly string[])[]): string[] {
  return unique(groups.flat());
}

export function discoveryMetadata({
  title,
  description,
  path,
  keywords: pageKeywords,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: pageKeywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: "en_KE",
      type: "website",
      siteName: "Lemach Hotel Kilifi",
      images: [
        {
          url: SITE_OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: "Lemach Hotel in Kilifi County, Kenya",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_OG_IMAGE_URL],
    },
    other: {
      "geo.region": "KE-14",
      "geo.placename": "Kilifi, Kilifi County, Kenya",
    },
  };
}

function unique(values: readonly string[]): string[] {
  return [...new Set(values)];
}
