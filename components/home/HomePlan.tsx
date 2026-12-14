import Image from "next/image";
import { photos } from "./photos";
import { GoldButton } from "./ui";

export default function HomePlan() {
  return (
    <section className="grid bg-logo lg:grid-cols-2">
      <div className="flex items-center px-6 py-16 sm:px-12 lg:px-16">
        <div className="mx-auto max-w-[32.5rem] text-center">
          <p className="font-script text-6xl leading-none text-secondary">Reserve</p>
          <h2 className="mt-1 font-display text-4xl font-light uppercase leading-none text-[#111] sm:text-5xl">
            Your stay at Le Mach
          </h2>
          <p className="mt-5 font-dosis text-lg leading-8 text-[#3a3a3a] sm:text-xl sm:leading-9">
            Write or call the hotel, or book a room directly. We are on the B69 Highway in
            Kilifi County.
          </p>
          <ul className="mt-6 space-y-2 font-dosis text-lg text-[#222]">
            <li>
              <a href="tel:+254721929446" className="hover:text-primary">
                +254 721 929446
              </a>
            </li>
            <li>
              <a href="mailto:lemachstudioapartments@gmail.com" className="hover:text-primary">
                lemachstudioapartments@gmail.com
              </a>
            </li>
            <li>B69 Highway, Kilifi County</li>
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <GoldButton href="/booking">Book Now</GoldButton>
            <GoldButton href="/contact" className="bg-white hover:bg-primary">
              Contact
            </GoldButton>
          </div>
        </div>
      </div>
      <div className="relative min-h-[320px]">
        <Image
          src={photos.gardens}
          alt="Le Mach Hotel building and gardens in Kilifi County"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
