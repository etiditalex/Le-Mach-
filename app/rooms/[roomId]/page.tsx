"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Bed, Users, Wifi, Wind, Tv, Coffee, Droplet, ArrowLeft, Check, MapPin, Clock } from "lucide-react";
import Link from "next/link";
import RoomGallery from "@/components/RoomGallery";
import RoomReviews from "@/components/RoomReviews";
import StarRating from "@/components/StarRating";
import { useRoomReviews } from "@/hooks/useRoomReviews";
import type { RoomRecord } from "@/lib/hotel-types";
import { publicRoomImageUrls } from "@/lib/room-images";

/** Extra copy for the original room pages. Photos come from the saved gallery. */
const rooms = {
  standard: {
    id: "standard",
    name: "Standard Room",
    price: 4500,
    description: "Perfect for solo travelers or couples, our standard rooms offer comfort and convenience with modern amenities.",
    longDescription: "Our Standard Rooms are thoughtfully designed to provide a comfortable and relaxing stay. Each room features a plush king-size bed, modern furnishings, and all the essential amenities you need for a pleasant stay. The room includes a private bathroom with hot water, complimentary WiFi, and a cozy atmosphere perfect for unwinding after a day of exploring Kilifi County.",
    features: [
      { icon: Bed, text: "1 King Bed", description: "Comfortable king-size bed with premium linens" },
      { icon: Users, text: "2 Guests", description: "Accommodates up to 2 guests comfortably" },
      { icon: Droplet, text: "Private Bathroom", description: "En-suite bathroom with hot water and modern fixtures" },
      { icon: Wifi, text: "Free WiFi", description: "High-speed internet access" },
      { icon: Tv, text: "Smart TV", description: "Entertainment with streaming services" },
      { icon: Wind, text: "Air Conditioning", description: "Climate control for your comfort" },
    ],
    size: "25 sqm",
    view: "Garden View",
  },
  deluxe: {
    id: "deluxe",
    name: "Deluxe Room",
    price: 8000,
    description: "Ideal for small families or groups, our 2-bedroom Deluxe Room offers extra space and comfort (without bed & breakfast).",
    longDescription:
      "Enjoy more space in our 2-bedroom Deluxe Room—perfect for families and small groups. This option is offered without bed & breakfast, while still providing the comfort and amenities you need for a relaxing stay in Kilifi County.",
    features: [
      { icon: Bed, text: "2 Bedrooms", description: "Two separate bedrooms for added comfort" },
      { icon: Users, text: "4 Guests", description: "Accommodates up to 4 guests" },
      { icon: Droplet, text: "En-suite Bathroom", description: "Private bathroom with modern fixtures" },
      { icon: Wifi, text: "Free WiFi", description: "High-speed internet access" },
      { icon: Tv, text: "Smart TV", description: "Entertainment with streaming services" },
      { icon: Wind, text: "Garden View", description: "Relaxing views of the gardens" },
    ],
    size: "45 sqm",
    view: "Garden View",
  },
  family: {
    id: "family",
    name: "Family Suite",
    price: 10000,
    description: "Perfect for families, our spacious suite includes bed & breakfast and plenty of room to relax.",
    longDescription: "Our Family Suite is designed with families in mind, offering ample space and comfort for everyone. The suite features two separate bedrooms, a spacious living area, and all the amenities needed for a comfortable family stay. The separate living room provides space for relaxation and family time.",
    features: [
      { icon: Bed, text: "2 Bedrooms", description: "Two separate bedrooms with comfortable beds" },
      { icon: Users, text: "4 Guests", description: "Accommodates up to 4 guests" },
      { icon: Tv, text: "Living Room", description: "Spacious living area for relaxation" },
      { icon: Tv, text: "Smart TV", description: "Entertainment for the whole family" },
      { icon: Coffee, text: "Kitchenette", description: "Basic kitchen facilities" },
      { icon: Droplet, text: "2 Bathrooms", description: "Two en-suite bathrooms" },
    ],
    size: "60 sqm",
    view: "Garden & Pool View",
  },
};

const MAPS_URL = "https://maps.app.goo.gl/DJ5xViaKukbF5uHd8";
const MAP_EMBED = "https://www.google.com/maps?q=B69+Highway,+Kilifi+County,+Kenya&output=embed";

function scoreLabel(average: number) {
  if (average >= 4.5) return "Exceptional";
  if (average >= 4) return "Very good";
  if (average >= 3.5) return "Good";
  if (average >= 3) return "Pleasant";
  return "Fair";
}

const fallbackFeatures = [
  { icon: Bed, text: "Comfortable bedding", description: "Quality linens for a restful stay" },
  { icon: Users, text: "Spacious layout", description: "Roomy accommodation for your group" },
  { icon: Wifi, text: "Free WiFi", description: "Stay connected throughout your visit" },
  { icon: Droplet, text: "Private bathroom", description: "Modern en-suite facilities" },
];

export default function RoomDetailPage() {
  const params = useParams();
  const roomId = params.roomId as string;
  const legacy = rooms[roomId as keyof typeof rooms];
  const [apiRoom, setApiRoom] = useState<RoomRecord | null | undefined>(undefined);
  const guestReviews = useRoomReviews(roomId);

  useEffect(() => {
    let cancelled = false;
    setApiRoom(undefined);
    fetch("/api/public/rooms")
      .then(async (r) => {
        const data = (await r.json()) as { rooms?: RoomRecord[] };
        if (!r.ok) return null;
        return (data.rooms ?? []).find((x) => x.id === roomId) ?? null;
      })
      .then((found) => {
        if (!cancelled) setApiRoom(found);
      })
      .catch(() => {
        if (!cancelled) setApiRoom(null);
      });
    return () => {
      cancelled = true;
    };
  }, [roomId]);

  const room = useMemo(() => {
    if (apiRoom === undefined) return null;
    if (!apiRoom && !legacy) return null;
    const fromAdmin = (apiRoom?.description ?? "").trim();
    const summary = fromAdmin || legacy?.description || "";
    const about = fromAdmin.length >= 80 ? fromAdmin : legacy?.longDescription || summary;
    return {
      id: apiRoom?.id ?? legacy!.id,
      name: apiRoom?.name ?? legacy!.name,
      price: apiRoom?.pricePerNight ?? legacy!.price,
      description: summary,
      longDescription: about,
      features: legacy?.features ?? fallbackFeatures,
      images: publicRoomImageUrls(apiRoom ?? { id: roomId }),
      size: legacy?.size ?? "—",
      view: legacy?.view ?? "—",
    };
  }, [apiRoom, legacy, roomId]);

  if (apiRoom === undefined) {
    return (
      <main>
        <Header />
        <div className="pt-24 pb-12 min-h-screen flex items-center justify-center bg-gray-50">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
        <Footer />
      </main>
    );
  }

  if (!room) {
    return (
      <main>
        <Header />
        <div className="pt-24 pb-12 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Room Not Found</h1>
            <Link href="/rooms" className="text-primary hover:underline">
              Back to Rooms
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const latestReview = guestReviews.reviews?.[0];
  const quote = latestReview?.comment?.trim() ?? "";
  const shortQuote = quote.length > 140 ? `${quote.slice(0, 137).trimEnd()}…` : quote;

  return (
    <main className="bg-white">
      <Header />
      <div className="min-h-screen bg-white pb-16 pt-24">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
            <Link href="/rooms" className="inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-primary">
              <ArrowLeft className="h-4 w-4" />
              Back to Rooms
            </Link>
            <h1 className="mt-3 font-sans text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">{room.name}</h1>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-600">
              <MapPin className="h-4 w-4 text-primary" />
              Le Mach Hotel · B69 Highway, Kilifi County
            </p>
          </motion.div>

          <div className="grid items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px]">
            <RoomGallery name={room.name} images={room.images} />
            <div className="flex h-full flex-col gap-3">
              <section className="rounded-lg border border-gray-200 bg-white p-4">
                {!guestReviews.loading && guestReviews.count > 0 && guestReviews.average != null ? (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-sans text-lg font-bold text-gray-900">{scoreLabel(guestReviews.average)}</p>
                        <a href="#guest-reviews" className="text-sm text-gray-500 hover:text-primary">
                          {guestReviews.count} {guestReviews.count === 1 ? "review" : "reviews"}
                        </a>
                      </div>
                      <p className="rounded-md bg-primary px-2 py-1 text-lg font-bold leading-none text-white">
                        {guestReviews.average.toFixed(1)}
                      </p>
                    </div>
                    {shortQuote && (
                      <a href="#guest-reviews" className="mt-4 block border-t border-gray-100 pt-4">
                        <p className="text-sm font-semibold leading-relaxed text-gray-800">“{shortQuote}”</p>
                        <p className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-logo text-sm font-semibold text-primary">
                            {latestReview?.guestName.slice(0, 1).toUpperCase()}
                          </span>
                          {latestReview?.guestName}
                        </p>
                      </a>
                    )}
                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm">
                      <span className="text-gray-700">Guests</span>
                      <span className="font-semibold text-gray-900">{guestReviews.average.toFixed(1)}</span>
                    </div>
                  </>
                ) : (
                  <div>
                    <p className="font-sans text-lg font-bold text-gray-900">Guest reviews</p>
                    <p className="mt-1 text-sm text-gray-500">
                      {guestReviews.loading ? "Loading reviews…" : "No reviews yet"}
                    </p>
                    <a href="#guest-reviews" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                      Write a review
                    </a>
                  </div>
                )}
              </section>

              <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-lg border border-gray-200">
                <iframe
                  src={MAP_EMBED}
                  title="Le Mach Hotel on the B69 Highway, Kilifi County"
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-primary-dark"
                >
                  Show on map
                </a>
              </div>
            </div>
          </div>

          <section className="mt-10">
            <h2 className="mb-4 font-sans text-2xl font-bold text-gray-900">Room highlights</h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {room.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3">
                  <feature.icon className="h-6 w-6 shrink-0 text-primary" aria-hidden />
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900">{feature.text}</p>
                    <p className="text-sm text-gray-500">{feature.description}</p>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3">
                <MapPin className="h-6 w-6 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="font-semibold text-gray-900">{room.view}</p>
                  <p className="text-sm text-gray-500">{room.size}</p>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px]">
            <div className="order-2 space-y-10 lg:order-1">
              <section>
                <h2 className="mb-4 font-sans text-2xl font-bold text-gray-900">About this room</h2>
                <div className="space-y-4 text-[15px] leading-7 text-gray-700">
                  <p>
                    <span className="font-bold text-gray-900">The room: </span>
                    {room.longDescription}
                  </p>
                  <p>
                    <span className="font-bold text-gray-900">What is included: </span>
                    {room.features.map((feature) => feature.text).join(", ")}. {room.description}
                  </p>
                  <p>
                    <span className="font-bold text-gray-900">Kilifi: </span>
                    Le Mach Hotel is just off the B69 Highway in Kilifi County. Check-in is from 2:00 PM and check-out is by 11:00 AM.
                  </p>
                </div>
              </section>

              <RoomReviews
                roomId={room.id}
                reviews={guestReviews.reviews}
                average={guestReviews.average}
                loading={guestReviews.loading}
                onPosted={() => void guestReviews.reload()}
              />
            </div>

            <aside className="order-1 lg:order-2">
              <div id="book" className="scroll-mt-28 rounded-lg border border-gray-200 bg-logo/40 p-5 lg:sticky lg:top-24">
                <h2 className="font-sans text-xl font-bold text-gray-900">
                  KSh {room.price.toLocaleString()}
                  <span className="ml-1 text-base font-normal text-gray-600">a night</span>
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>B69 Highway, Kilifi County. About an hour and a half from Mombasa.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>Check-in from 2:00 PM. Check-out by 11:00 AM.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>Free cancellation up to 24 hours before check-in.</span>
                  </li>
                </ul>
                <Link
                  href={`/booking?room=${room.id}`}
                  className="mt-5 block rounded-lg border-2 border-primary bg-white px-4 py-3 text-center font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  Book this room
                </Link>
                {!guestReviews.loading && guestReviews.average != null && (
                  <p className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                    <StarRating value={guestReviews.average} />
                    <span>{guestReviews.average.toFixed(1)} from guests</span>
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

