import Link from "next/link";
import Image from "next/image";
import { SITE_LOGO_URL } from "@/lib/site";

const explore = [
  { href: "/about", label: "About us" },
  { href: "/rooms", label: "Rooms" },
  { href: "/menu", label: "Menu" },
  { href: "/bar-restaurant", label: "Bar & restaurant" },
  { href: "/meetings-events", label: "Meetings & events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
  { href: "/cookies", label: "Cookie policy" },
];

export default function Footer() {
  return (
    <footer className="bg-secondary-dark text-stone-900">
      <div className="h-1.5 bg-primary" />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src={SITE_LOGO_URL}
            alt="Le Mach Hotel & Conferences"
            width={220}
            height={105}
            className="h-16 w-auto object-contain object-left"
          />
          <p className="mt-4 max-w-xs font-dosis text-[15px] leading-7">
            Rooms, dining, meetings, and a pool, just off the B69 Highway in Kilifi County.
          </p>
        </div>

        <div>
          <h2 className="font-dosis text-sm font-semibold uppercase tracking-[0.18em] text-primary-dark">
            Info &amp; contact
          </h2>
          <ul className="mt-4 space-y-2 font-dosis text-[15px]">
            <li>B69 Highway, Kilifi County</li>
            <li>
              <a href="mailto:lemachstudioapartments@gmail.com" className="break-all hover:text-primary">
                lemachstudioapartments@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+254721929446" className="hover:text-primary">
                +254 721 929446
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-dosis text-sm font-semibold uppercase tracking-[0.18em] text-primary-dark">
            Explore
          </h2>
          <ul className="mt-4 space-y-2 font-dosis text-[15px]">
            {explore.slice(0, 5).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-dosis text-sm font-semibold uppercase tracking-[0.18em] text-primary-dark">
            Plan your stay
          </h2>
          <ul className="mt-4 space-y-2 font-dosis text-[15px]">
            {explore.slice(5).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/booking" className="font-semibold text-primary-dark hover:text-primary">
                Book now
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary/20 px-6 py-5 text-center font-dosis text-sm">
        © {new Date().getFullYear()} Le Mach Hotel &amp; Accommodations. All rights reserved.
      </div>
    </footer>
  );
}
