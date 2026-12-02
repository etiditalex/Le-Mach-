"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { GoogleReviews } from "@/lib/google-reviews";
import { SectionTitle } from "./ui";

type Slide = {
  id: string;
  author: string;
  detail: string;
  text: string;
  rating: number;
};

const published: Slide[] = [
  {
    id: "abdullahi",
    author: "Abdullahi",
    detail: "Somalia",
    rating: 5,
    text: "We had an amazing two-night stay as a couple, and everything was just perfect! From the warm welcome at check-in to the beautiful room, every detail exceeded our expectations.",
  },
  {
    id: "ryan",
    author: "Ryan T",
    detail: "Nairobi, Kenya",
    rating: 5,
    text: "I had a fantastic stay at Le Mach Hotel in Kilifi! The hotel's location is amazing, and everything from the rooms to the facilities is so well-kept. The staff was incredibly friendly and helpful throughout my stay.",
  },
  {
    id: "sarah",
    author: "Sarah M",
    detail: "Mombasa, Kenya",
    rating: 5,
    text: "I had the pleasure of staying at Le Mach Hotel & Accommodations, and it truly exceeded all my expectations. From the moment I arrived, the staff greeted me with warm hospitality, making me feel right at home.",
  },
];

function slidesFrom(data: GoogleReviews | null): Slide[] {
  if (!data || data.reviews.length === 0) return published;
  return data.reviews.map((review) => ({
    id: review.id,
    author: review.author,
    detail: review.relativeTime,
    text: review.text,
    rating: review.rating,
  }));
}

export default function HomeTestimonials({ data }: { data: GoogleReviews | null }) {
  const slides = slidesFrom(data);
  const [index, setIndex] = useState(0);
  const slide = slides[index] ?? slides[0];
  const ratingLabel = data?.rating != null ? data.rating.toFixed(1).replace(/\.0$/, "") : null;
  const canStep = slides.length > 1;

  useEffect(() => {
    if (!canStep) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [canStep, slides.length]);

  function step(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <section className="bg-[#faf7f2] px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionTitle title="Testimonials" />
        {ratingLabel ? (
          <p className="-mt-4 mb-8 text-center font-dosis text-base text-[#5A5A5A] sm:text-lg">
            <span className="font-semibold text-primary-dark">{ratingLabel}</span>
            {" out of 5"}
            {data?.reviewCount ? ` from ${data.reviewCount} Google reviews` : " on Google"}
          </p>
        ) : null}

        <div className="relative px-10 text-center sm:px-16">
          {canStep ? (
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => step(-1)}
              className="absolute left-0 top-8 text-stone-700 hover:text-primary"
            >
              <ChevronLeft className="h-8 w-8" strokeWidth={1.25} />
            </button>
          ) : null}
          {canStep ? (
            <button
              type="button"
              aria-label="Next review"
              onClick={() => step(1)}
              className="absolute right-0 top-8 text-stone-700 hover:text-primary"
            >
              <ChevronRight className="h-8 w-8" strokeWidth={1.25} />
            </button>
          ) : null}

          <div className="flex justify-center gap-1" aria-label={`${slide.rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, star) => (
              <Star
                key={star}
                className={`h-4 w-4 ${star < slide.rating ? "fill-secondary text-secondary" : "text-[#D9D1C7]"}`}
                aria-hidden
              />
            ))}
          </div>
          <blockquote className="mt-6 line-clamp-8 font-display text-2xl font-light italic leading-snug text-[#222] sm:text-[1.85rem]">
            “{slide.text}”
          </blockquote>
          <p className="mt-6 font-dosis text-sm uppercase tracking-[0.2em] text-primary">
            {slide.author}
            {slide.detail ? <span className="text-stone-500"> · {slide.detail}</span> : null}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4">
          <Link
            href="/reviews"
            className="font-dosis text-sm uppercase tracking-[0.16em] text-[#111] underline decoration-secondary underline-offset-4 hover:text-primary"
          >
            Read more reviews
          </Link>
          {data ? (
            <Image
              src="https://maps.gstatic.com/mapfiles/api-3/images/powered-by-google-on-white3.png"
              alt="Powered by Google"
              width={144}
              height={18}
              className="h-[18px] w-auto"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
