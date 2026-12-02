import { BedDouble, Trees, UtensilsCrossed, Waves } from "lucide-react";
import { SectionTitle } from "./ui";

const marks = [
  { icon: Trees, label: "Gardens" },
  { icon: Waves, label: "Swimming pool" },
  { icon: UtensilsCrossed, label: "Restaurant & bar" },
  { icon: BedDouble, label: "Rooms since 2010" },
];

export default function HomeHighlights() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <SectionTitle title="2010 in Kilifi" />
        <p className="mx-auto -mt-2 max-w-[32.5rem] font-dosis text-lg leading-8 text-[#3a3a3a] sm:text-xl">
          Le Mach has grown from a family-run stay into a Kilifi address for rooms, dining,
          and gatherings. Guests come for the gardens, the pool, a well-set table, and a
          team that still knows your name.
        </p>
        <ul className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {marks.map((mark) => (
            <li key={mark.label} className="flex flex-col items-center gap-3">
              <span className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-secondary text-primary shadow-[0_0_0_6px_rgba(255,205,0,0.18)]">
                <mark.icon className="h-9 w-9" strokeWidth={1.25} />
              </span>
              <span className="font-dosis text-sm uppercase tracking-[0.14em] text-[#222]">{mark.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
