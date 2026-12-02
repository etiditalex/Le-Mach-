import FaqJsonLd from "@/components/FaqJsonLd";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getGoogleReviews } from "@/lib/google-reviews";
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
import { discoveryKeywords, discoveryMetadata, keywords } from "@/lib/discovery";

const homeTitle = "Hotels & Stays in Kilifi | Lemach Hotel, Kenya Coast";
const homeDescription =
  "Looking for hotels and stays in Kilifi? Lemach Hotel is in Kilifi County on the Kenya coast, with rooms, a pool, dining, and meetings off the B69 Highway.";

export const metadata: Metadata = discoveryMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  absoluteTitle: true,
  keywords: keywords(
    discoveryKeywords.brand,
    discoveryKeywords.stays,
    discoveryKeywords.coast,
    discoveryKeywords.rooms
  ),
});

export default async function Home() {
  const reviews = await getGoogleReviews();

  return (
    <main className="w-full min-w-0 overflow-x-hidden bg-white">
      <FaqJsonLd />
      <Header />
      <HomeHero />
      <HomeWelcome />
      <HomeOffers />
      <HomeRooms />
      <HomeServices />
      <HomeTestimonials data={reviews} />
      <HomeHighlights />
      <HomeStories />
      <HomeFaq />
      <HomePlan />
      <Footer />
    </main>
  );
}
