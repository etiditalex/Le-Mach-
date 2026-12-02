import { getSiteUrl } from "@/lib/site";

const faqs = [
  {
    question: "Where is Le Mach Hotel?",
    answer:
      "Le Mach Hotel is just off the B69 Highway in Kilifi County, Kenya. The drive from Mombasa and Malindi is straightforward, and Mombasa International Airport is about an hour and a half away.",
  },
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Check-in is from 2:00 PM, and check-out is before 11:00 AM. Early check-in and late check-out may be available on request, subject to the house and any extra charge.",
  },
  {
    question: "What is included in the rooms?",
    answer:
      "Every room has free WiFi, air conditioning, a private bathroom with hot water, and a smart TV. The family suite includes breakfast. The deluxe room is offered without bed and breakfast.",
  },
  {
    question: "Can I host a meeting or celebration?",
    answer:
      "Yes. The hotel has boardrooms for conferences and corporate meetings, and space for birthdays and family gatherings. The team can help with planning and catering.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "Free cancellation is available up to 24 hours before check-in. Cancellations inside 24 hours may be charged. Your booking confirmation carries the exact terms.",
  },
];

/** FAQ answers for search and answer engines. JSON-LD only, matching the homepage questions. */
export default function FaqJsonLd() {
  const siteUrl = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    url: siteUrl,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#hotel` },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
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
