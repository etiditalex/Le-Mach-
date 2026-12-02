"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SectionTitle } from "./ui";

const quotes = [
  {
    id: "abdullahi",
    author: "Abdullahi",
    place: "Somalia",
    text: "We had an amazing two-night stay as a couple, and everything was just perfect. From the warm welcome at check-in to the beautiful room, every detail exceeded our expectations.",
  },
  {
    id: "ryan",
    author: "Ryan T",
    place: "Nairobi, Kenya",
    text: "I had a fantastic stay at Le Mach Hotel in Kilifi. The rooms and facilities are well kept, and the staff was friendly and helpful throughout my stay.",
  },
  {
    id: "sarah",
    author: "Sarah M",
    place: "Mombasa, Kenya",
    text: "From the moment I arrived, the staff greeted me with warm hospitality and made me feel right at home. The stay truly exceeded my expectations.",
  },
];

export default function HomeTestimonials() {
  const [index, setIndex] = useState(0);
  const quote = quotes[index];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % quotes.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  function step(direction: number) {
    setIndex((current) => (current + direction + quotes.length) % quotes.length);
  }

  return (
    <section className="bg-[#faf7f2] px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionTitle title="Testimonials" />
        <div className="relative px-10 text-center sm:px-16">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => step(-1)}
            className="absolute left-0 top-8 text-stone-700 hover:text-primary"
          >
            <ChevronLeft className="h-8 w-8" strokeWidth={1.25} />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => step(1)}
            className="absolute right-0 top-8 text-stone-700 hover:text-primary"
          >
            <ChevronRight className="h-8 w-8" strokeWidth={1.25} />
          </button>

          <div className="flex justify-center gap-1 text-secondary" aria-hidden>
            {Array.from({ length: 5 }).map((_, star) => (
              <Star key={star} className="h-4 w-4 fill-secondary text-secondary" />
            ))}
          </div>
          <blockquote className="mt-6 font-display text-2xl font-light italic leading-snug text-[#222] sm:text-[1.85rem]">
            “{quote.text}”
          </blockquote>
          <p className="mt-6 font-dosis text-sm uppercase tracking-[0.2em] text-primary">
            {quote.author}
            <span className="text-stone-500"> · {quote.place}</span>
          </p>
        </div>
        <div className="mt-8 text-center">
          <Link href="/reviews" className="font-dosis text-sm uppercase tracking-[0.16em] text-[#111] underline decoration-secondary underline-offset-4 hover:text-primary">
            Read more reviews
          </Link>
        </div>
      </div>
    </section>
  );
}
