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

  return (
    <main>
      <Header />
      <div className="pt-24 pb-12 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Rooms
            </Link>
          </motion.div>

          {/* Room Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="mb-4 font-sans text-4xl font-bold leading-tight text-primary sm:text-5xl">{room.name}</h1>
            <div className="mb-4 flex items-baseline gap-2">
              <span className="text-sm text-gray-500">From</span>
              <span className="text-4xl font-bold text-primary">
                KSh {room.price.toLocaleString()}
              </span>
              <span className="text-gray-500">per night</span>
            </div>
            {!guestReviews.loading && guestReviews.count > 0 && guestReviews.average != null ? (
              <a href="#guest-reviews" className="mb-4 inline-flex items-center gap-2 text-gray-700">
                <StarRating value={guestReviews.average} />
                <span>
                  {guestReviews.average.toFixed(1)} · {guestReviews.count}{" "}
                  {guestReviews.count === 1 ? "review" : "reviews"}
                </span>
              </a>
            ) : !guestReviews.loading ? (
              <a href="#guest-reviews" className="mb-4 inline-block text-sm text-gray-500">
                No reviews yet
              </a>
            ) : null}
            <p className="text-xl text-gray-600">{room.description}</p>
            <Link
              href={`/booking?room=${room.id}`}
              className="mt-6 inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Book this room
            </Link>
          </motion.div>

          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <RoomGallery name={room.name} images={room.images} />
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="order-2 space-y-8 lg:order-1 lg:col-span-2">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h2 className="text-2xl font-sans font-bold text-gray-800 mb-4">About This Room</h2>
                <p className="text-gray-600 leading-relaxed">{room.longDescription}</p>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h2 className="text-2xl font-sans font-bold text-gray-800 mb-6">Room Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {room.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <feature.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">{feature.text}</h3>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Room Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h2 className="text-2xl font-sans font-bold text-gray-800 mb-6">Room Details</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Room Size</p>
                    <p className="text-lg font-semibold text-gray-800">{room.size}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">View</p>
                    <p className="text-lg font-semibold text-gray-800">{room.view}</p>
                  </div>
                </div>
              </motion.div>

              <RoomReviews
                roomId={room.id}
                reviews={guestReviews.reviews}
                average={guestReviews.average}
                loading={guestReviews.loading}
                onPosted={() => void guestReviews.reload()}
              />
            </div>

            {/* Booking Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="order-1 lg:order-2 lg:col-span-1"
            >
              <div id="book" className="sticky top-24 scroll-mt-28 rounded-lg bg-white p-6 shadow-md">
                <h2 className="text-2xl font-sans font-bold text-primary mb-6">Book This Room</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-sm">B69 Highway, Kilifi County</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-sm">Check-in: 2:00 PM | Check-out: 11:00 AM</span>
                  </div>
                </div>

                <div className="border-t border-b py-4 mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Price per night</span>
                    <span className="text-2xl font-bold text-primary">
                      KSh {room.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                <Link
                  href={`/booking?room=${room.id}`}
                  className="w-full bg-logo text-primary px-6 py-4 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all shadow-md text-center block"
                >
                  Book Now
                </Link>

                <div className="mt-6 space-y-3">
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Free cancellation up to 24 hours before check-in</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Best price guarantee</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Instant confirmation</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

