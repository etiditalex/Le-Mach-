"use client";

import { useState, useEffect } from "react";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Link from "next/link";

const slides = [
  { id: 1, image: "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773406693/LEMACHGARDENS136of562_u52vrl.jpg" },
  { id: 2, image: "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773406693/LEMACHGARDENS167of562_jtecbr.jpg" },
  { id: 3, image: "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773406091/LEMACHGARDENS190of562_sdatzg.jpg" },
  { id: 4, image: "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773405758/LEMACHGARDENS272of562_oerxub.jpg" },
  { id: 5, image: "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773406693/LEMACHGARDENS12of562_ddnbmc.jpg" },
  { id: 6, image: "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773406340/LEMACHGARDENS99of562_d80jsm.jpg" },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setCurrentSlide(i => (i + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [playing]);

  function step(direction: number) {
    setPlaying(false);
    setCurrentSlide(i => (i + direction + slides.length) % slides.length);
  }

  return (
    <section aria-label="Le Mach Hotel" className="relative isolate mt-16 grid min-h-[76svh] place-items-center overflow-hidden bg-stone-800 text-center text-white md:min-h-[82svh]">
      <div key={currentSlide} className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: "url(" + slides[currentSlide].image.replace("/upload/", "/upload/f_auto,q_auto,w_1920/") + ")" }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/20 via-black/45 to-black/55" />
      <div className="px-6 py-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[.35em]">Kilifi County, Kenya</p>
        <h1 className="font-serif text-6xl font-normal leading-[.96] sm:text-8xl lg:text-9xl">Le Mach Hotels<br /><em className="font-normal">&amp; Apartments</em></h1>
        <Link href="/booking" className="mt-9 inline-block bg-secondary px-9 py-4 text-xs font-bold uppercase tracking-[.18em] text-stone-900 hover:bg-secondary-light">Book your stay</Link>
      </div>
      <div className="absolute bottom-7 flex items-center gap-3">
        <button className="p-2" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft /></button>
        <span className="text-xs tabular-nums tracking-widest">{currentSlide + 1} / {slides.length}</span>
        <button className="p-2" aria-label="Next photo" onClick={() => step(1)}><ChevronRight /></button>
        <button className="border-l border-white/50 px-3 py-2" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
      </div>
    </section>
  );
}
