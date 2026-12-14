"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePublicRooms } from "@/hooks/usePublicRooms";
import { isStarterRoomPhoto } from "@/lib/room-images";
import { photos } from "./photos";
import { GoldButton } from "./ui";

export default function HomeHero() {
  const rooms = usePublicRooms();
  const deluxeCover = rooms?.find((room) => room.id === "deluxe")?.images[0]?.src;
  const roomImage =
    deluxeCover && !isStarterRoomPhoto(deluxeCover, "deluxe") ? deluxeCover : photos.deluxeAlt;
  const slides = useMemo(
    () => [
      {
        image: photos.gardens,
        kicker: "Kilifi welcomes you",
        script: "Stay with us",
      },
      {
        image: photos.pool,
        kicker: "Stay a while",
        script: "Gardens and pool",
      },
      {
        image: photos.food,
        kicker: "Dine at Le Mach",
        script: "A table in Kilifi",
      },
      {
        image: roomImage,
        kicker: "Your room",
        script: "Comfort each night",
      },
      {
        image: photos.boardroom,
        kicker: "Meet and celebrate",
        script: "Space for the day",
      },
    ],
    [roomImage]
  );
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [playing, slides.length]);

  const slide = slides[index];

  function step(direction: number) {
    setPlaying(false);
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <section aria-label="Le Mach Hotel" className="relative mt-20 h-[68svh] min-h-[380px] overflow-hidden bg-stone-900 text-white sm:mt-24 sm:h-[72svh] sm:min-h-[460px]">
      {slides.map((item, slideIndex) => (
        <div
          key={`${item.script}-${slideIndex}`}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
            slideIndex === index ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${item.image})` }}
          aria-hidden={slideIndex !== index}
        />
      ))}
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-12 text-center sm:px-20">
        <p className="font-dosis text-sm font-medium uppercase tracking-[0.14em] sm:text-3xl sm:tracking-[0.22em] lg:text-[2.35rem]">
          {slide.kicker}
        </p>
        <p className="mt-1 font-script text-[2.35rem] leading-none text-white sm:text-7xl lg:text-[6.5rem]">
          {slide.script}
        </p>
        <GoldButton href="/booking" className="mt-6">
          Book Now
        </GoldButton>
      </div>

      <button
        type="button"
        aria-label="Previous photo"
        onClick={() => step(-1)}
        className="absolute bottom-16 left-1 z-10 p-2 text-white/90 hover:text-secondary sm:bottom-auto sm:left-5 sm:top-1/2 sm:-translate-y-1/2"
      >
        <ChevronLeft className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.25} />
      </button>
      <button
        type="button"
        aria-label="Next photo"
        onClick={() => step(1)}
        className="absolute bottom-16 right-1 z-10 p-2 text-white/90 hover:text-secondary sm:bottom-auto sm:right-5 sm:top-1/2 sm:-translate-y-1/2"
      >
        <ChevronRight className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.25} />
      </button>

      <div className="absolute bottom-6 left-0 right-0 z-10 flex justify-center gap-2.5">
        {slides.map((item, slideIndex) => (
          <button
            key={item.kicker}
            type="button"
            aria-label={`Go to slide ${slideIndex + 1}`}
            aria-current={slideIndex === index ? "true" : undefined}
            onClick={() => {
              setPlaying(false);
              setIndex(slideIndex);
            }}
            className={`h-2.5 w-2.5 rounded-full ${
              slideIndex === index ? "bg-secondary" : "bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
