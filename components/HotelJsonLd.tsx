import { coreDiscoveryKeywords } from "@/lib/discovery";
import { getSiteUrl, SITE_OG_IMAGE_URL } from "@/lib/site";

const PLACE_ID = "ChIJZxS0YlndPxgR7J9i7YQwT_g";

/**
 * Hotel, stay, and service facts for Google Search, Google Business Profile,
 * answer engines, and generative engines. JSON-LD only, so it is not shown
 * on the page.
 */
export default function HotelJsonLd() {
  const siteUrl = getSiteUrl();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Lemach Hotel Kilifi")}&query_place_id=${PLACE_ID}`;
  const hotelId = `${siteUrl}/#hotel`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Lemach Hotel Kilifi",
        alternateName: ["Lemach Hotel & Accommodations", "Le Mach Hotel"],
        description:
          "Hotels and stays in Kilifi County, on the Kenya coast. Lemach Hotel has rooms, dining, meetings, gardens, and a pool just off the B69 Highway.",
        inLanguage: "en-KE",
        keywords: coreDiscoveryKeywords.join(", "),
        publisher: { "@id": hotelId },
      },
      {
        "@type": ["Hotel", "LodgingBusiness"],
        "@id": hotelId,
        name: "Lemach Hotel",
        alternateName: [
          "Lemach Hotel Kilifi",
          "Le Mach Hotel",
          "Lemach Hotel & Accommodations",
          "Le Mach Hotel & Accommodations",
        ],
        description:
          "Lemach Hotel is a place to stay in Kilifi County, Kenya, on the Kenya coast between Mombasa and Malindi. Rooms, a restaurant and bar, conference space, gardens, and a swimming pool, just off the B69 Highway.",
        url: siteUrl,
        image: SITE_OG_IMAGE_URL,
        logo: SITE_OG_IMAGE_URL,
        telephone: "+254721929446",
        email: "lemachstudioapartments@gmail.com",
        foundingDate: "2010",
        checkinTime: "14:00",
        checkoutTime: "11:00",
        currenciesAccepted: "KES",
        paymentAccepted: "M-Pesa",
        priceRange: "KES 4500-10000",
        keywords: coreDiscoveryKeywords.join(", "),
        hasMap: mapsUrl,
        sameAs: [mapsUrl],
        identifier: {
          "@type": "PropertyValue",
          name: "Google Place ID",
          value: PLACE_ID,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "B69 Highway",
          addressLocality: "Kilifi",
          addressRegion: "Kilifi County",
          addressCountry: "KE",
        },
        areaServed: [
          { "@type": "City", name: "Kilifi" },
          { "@type": "AdministrativeArea", name: "Kilifi County" },
          { "@type": "AdministrativeArea", name: "Kenya Coast" },
        ],
        containedInPlace: {
          "@type": "City",
          name: "Kilifi",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Kilifi County",
            containedInPlace: {
              "@type": "Country",
              name: "Kenya",
            },
          },
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+254721929446",
            email: "lemachstudioapartments@gmail.com",
            contactType: "reservations",
            areaServed: "KE",
            availableLanguage: ["English", "Swahili"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+254790998880",
            contactType: "customer service",
            areaServed: "KE",
            availableLanguage: ["English", "Swahili"],
          },
        ],
        amenityFeature: [
          "Free WiFi",
          "Air conditioning",
          "Private bathroom",
          "Swimming pool",
          "Restaurant",
          "Bar",
          "Conference rooms",
          "Gardens",
        ].map((name) => ({
          "@type": "LocationFeatureSpecification",
          name,
          value: true,
        })),
        makesOffer: [
          offer(siteUrl, "Standard Room", "4500", "/rooms/standard", "King bed for 2 guests. From KSh 4,500 a night."),
          offer(
            siteUrl,
            "Deluxe Room",
            "8000",
            "/rooms/deluxe",
            "Two bedrooms for 4 guests. From KSh 8,000 a night. Breakfast is not included."
          ),
          offer(
            siteUrl,
            "Family Suite",
            "10000",
            "/rooms/family",
            "Two bedrooms with breakfast included. KSh 10,000 a night."
          ),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Stays and services at Lemach Hotel Kilifi",
          itemListElement: [
            catalogItem(siteUrl, "Hotel stays in Kilifi", "/rooms", "Standard, deluxe, and family rooms in Kilifi County."),
            catalogItem(siteUrl, "Restaurant and bar", "/bar-restaurant", "Local and international dining and a bar at the hotel."),
            catalogItem(
              siteUrl,
              "Meetings and events",
              "/meetings-events",
              "Conference hall for up to 100 guests, a boardroom, and a meeting room."
            ),
          ],
        },
        potentialAction: {
          "@type": "ReserveAction",
          name: "Book a stay at Lemach Hotel in Kilifi",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/booking`,
            actionPlatform: [
              "http://schema.org/DesktopWebPlatform",
              "http://schema.org/MobileWebPlatform",
            ],
          },
        },
      },
      {
        "@type": "Restaurant",
        "@id": `${siteUrl}/#restaurant`,
        name: "Lemach Hotel Restaurant and Bar",
        url: `${siteUrl}/bar-restaurant`,
        image: SITE_OG_IMAGE_URL,
        servesCuisine: ["Kenyan", "International"],
        parentOrganization: { "@id": hotelId },
        address: {
          "@type": "PostalAddress",
          streetAddress: "B69 Highway",
          addressLocality: "Kilifi",
          addressRegion: "Kilifi County",
          addressCountry: "KE",
        },
        hasMenu: `${siteUrl}/menu`,
      },
      {
        "@type": "EventVenue",
        "@id": `${siteUrl}/#events`,
        name: "Lemach Hotel Meetings and Events",
        url: `${siteUrl}/meetings-events`,
        maximumAttendeeCapacity: 100,
        containedInPlace: { "@id": hotelId },
        address: {
          "@type": "PostalAddress",
          streetAddress: "B69 Highway",
          addressLocality: "Kilifi",
          addressRegion: "Kilifi County",
          addressCountry: "KE",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function offer(siteUrl: string, name: string, price: string, path: string, description: string) {
  return {
    "@type": "Offer",
    name,
    description,
    price,
    priceCurrency: "KES",
    url: `${siteUrl}${path}`,
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: "KES",
      unitText: "night",
    },
    itemOffered: {
      "@type": "HotelRoom",
      name,
      description,
    },
  };
}

function catalogItem(siteUrl: string, name: string, path: string, description: string) {
  return {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name,
      description,
      url: `${siteUrl}${path}`,
      provider: { "@id": `${siteUrl}/#hotel` },
      areaServed: ["Kilifi", "Kilifi County", "Kenya Coast"],
    },
  };
}
