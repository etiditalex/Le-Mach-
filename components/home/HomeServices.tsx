import Image from "next/image";
import Link from "next/link";
import { photos } from "./photos";
import { SectionTitle } from "./ui";

const services = [
  {
    label: "Pool",
    href: "/gallery",
    image: photos.pool,
    alt: "Swimming pool at Le Mach Hotel",
  },
  {
    label: "Restaurant",
    href: "/menu",
    image: photos.food,
    alt: "A plate from the Le Mach restaurant",
  },
  {
    label: "Meetings",
    href: "/meetings-events",
    image: photos.boardroom,
    alt: "Conference room at Le Mach Hotel",
  },
  {
    label: "Gardens",
    href: "/gallery",
    image: photos.gardensWalk,
    alt: "Gardens at Le Mach Hotel",
  },
];

export default function HomeServices() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Services" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.label}
              href={service.href}
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/20" />
              <span className="absolute inset-x-0 bottom-6 text-center font-display text-3xl font-medium uppercase tracking-wide text-white sm:text-4xl">
                {service.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
