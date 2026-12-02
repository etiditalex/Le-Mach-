import Image from "next/image";
import { photos } from "./photos";

export default function HomeWelcome() {
  return (
    <section className="bg-white px-4 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[34rem] text-center">
        <h2 className="font-display text-[2.4rem] font-light uppercase leading-[0.95] tracking-[-0.02em] text-[#111] sm:text-5xl lg:text-[3.7rem]">
          Discover Kilifi&apos;s
          <br />
          quiet charm
        </h2>
        <div className="mx-auto mt-8 max-w-[32.5rem] space-y-4 font-dosis text-lg leading-8 text-[#3a3a3a] sm:text-xl sm:leading-9">
          <p>
            Founded in 2010 just off the B69 Highway, Le Mach Hotel &amp; Accommodations
            welcomes guests to Kilifi County with gardens, comfortable rooms, and genuine
            Kenyan hospitality.
          </p>
          <p>
            A restaurant and bar, conference rooms, and a swimming pool sit together on the
            grounds. Come for a quiet night, a family stay, a meeting, or a celebration.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-5xl">
        <div className="relative aspect-[16/8] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.12)]">
          <Image
            src={photos.gardens}
            alt="Le Mach Hotel gardens and courtyard in Kilifi County"
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
