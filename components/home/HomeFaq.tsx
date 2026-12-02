"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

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

export default function HomeFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl text-left">
        <h2 className="font-display text-[1.65rem] font-medium leading-tight text-[#111] sm:text-3xl">
          Frequently asked questions
        </h2>
        <div className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
          {faqs.map((faq, index) => {
            const expanded = open === index;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-xl text-[#111] sm:text-2xl">{faq.question}</span>
                  {expanded ? (
                    <Minus className="h-5 w-5 shrink-0 text-secondary" />
                  ) : (
                    <Plus className="h-5 w-5 shrink-0 text-secondary" />
                  )}
                </button>
                {expanded ? (
                  <p className="pb-5 font-dosis text-[17px] leading-8 text-[#333] sm:text-lg">
                    {faq.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
