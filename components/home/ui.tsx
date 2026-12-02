"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function SectionTitle({
  title,
  light = false,
}: {
  title: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-8 max-w-4xl px-4 text-center sm:mb-10">
      <h2
        className={`font-display text-[2.35rem] font-light uppercase leading-[0.95] tracking-[-0.02em] sm:text-5xl lg:text-[3.65rem] ${
          light ? "text-white" : "text-[#111]"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

export function GoldButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-sm bg-secondary px-6 py-2.5 font-dosis text-[17px] font-medium text-stone-900 transition-colors hover:bg-primary hover:text-white ${className}`}
    >
      {children}
    </Link>
  );
}

export function SnapCarousel({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const scroller = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(":scope > *");
    const distance = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={`Previous ${label}`}
        onClick={() => move(-1)}
        className="absolute left-1 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center text-3xl text-stone-700 transition-colors hover:text-primary sm:flex lg:-left-2"
      >
        <ChevronLeft className="h-9 w-9" strokeWidth={1.25} />
      </button>
      <div
        ref={scroller}
        className="scrollbar-none flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-2 sm:px-12"
      >
        {children}
      </div>
      <button
        type="button"
        aria-label={`Next ${label}`}
        onClick={() => move(1)}
        className="absolute right-1 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center text-3xl text-stone-700 transition-colors hover:text-primary sm:flex lg:-right-2"
      >
        <ChevronRight className="h-9 w-9" strokeWidth={1.25} />
      </button>
    </div>
  );
}
