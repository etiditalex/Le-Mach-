import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomeHero from "@/components/home/HomeHero";
import HomeWelcome from "@/components/home/HomeWelcome";
import HomeOffers from "@/components/home/HomeOffers";
import HomeRooms from "@/components/home/HomeRooms";
import HomeServices from "@/components/home/HomeServices";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import HomeHighlights from "@/components/home/HomeHighlights";
import HomeStories from "@/components/home/HomeStories";
import HomeFaq from "@/components/home/HomeFaq";
import HomePlan from "@/components/home/HomePlan";

export const metadata: Metadata = {
  title: {
    absolute: "Lemach Hotel Kilifi | Hotel in Kilifi County, Kenya",
  },
  description:
    "Stay at Lemach Hotel in Kilifi, Kenya. Rooms, a restaurant and bar, meetings, gardens, and a pool, just off the B69 Highway in Kilifi County.",
  keywords: [
    "Lemach Hotel Kilifi",
    "hotel in Kilifi",
    "Kilifi hotel",
    "where to stay in Kilifi",
    "accommodation in Kilifi County",
    "Lemach Hotel",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Lemach Hotel Kilifi | Hotel in Kilifi County, Kenya",
    description:
      "Stay at Lemach Hotel in Kilifi, Kenya. Rooms, dining, meetings, gardens, and a pool, just off the B69 Highway.",
    url: "/",
  },
};

export default function Home() {
  return (
    <main className="w-full min-w-0 overflow-x-hidden bg-white">
      <Header />
      <HomeHero />
      <HomeWelcome />
      <HomeOffers />
      <HomeRooms />
      <HomeServices />
      <HomeTestimonials />
      <HomeHighlights />
      <HomeStories />
      <HomeFaq />
      <HomePlan />
      <Footer />
    </main>
  );
}
