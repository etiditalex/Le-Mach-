import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cld = (src: string, transform: string) =>
  src.replace("/image/upload/", `/image/upload/${transform}/`);

const heroImage = cld(
  "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773841224/Boardroom_2_ybp800.jpg",
  "f_auto,q_auto,w_2200"
);
const archImage = cld(
  "https://res.cloudinary.com/dyfnobo9r/image/upload/v1756012069/images_11_zaumgq.jpg",
  "f_auto,q_auto,w_1400"
);
const groundsImage = cld(
  "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773406693/LEMACHGARDENS136of562_u52vrl.jpg",
  "f_auto,q_auto,w_1800"
);

export default function AboutPage() {
  return (
    <main className="bg-logo text-primary-dark">
      <Header variant="overlay" />

      <section className="relative flex h-[28rem] items-end overflow-hidden sm:h-[540px]">
        <Image src={heroImage} alt="" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative z-10 w-full px-6 pb-16 text-center sm:pb-[11.25rem]">
          <h1 className="font-serif text-[clamp(2.35rem,10vw,5rem)] font-semibold uppercase leading-[0.95] text-[#FFF9E6] lg:text-[80px]">
            About the Hotel
          </h1>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1105px] px-6 py-16 sm:px-10 lg:px-0 lg:pb-10 lg:pt-[9.7rem]">
        <div className="grid items-start gap-14 lg:grid-cols-[460px_460px] lg:justify-between">
          <div className="mx-auto w-full max-w-[460px] lg:mx-0">
            <div
              className="relative aspect-[460/614] overflow-hidden"
              style={{ borderRadius: "320px 320px 0 0" }}
            >
              <Image
                src={archImage}
                alt="The grounds at Lemach Hotel"
                fill
                sizes="460px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="mx-auto w-full max-w-[460px] text-center lg:mx-0 lg:text-left">
            <h2 className="font-serif text-[clamp(2.75rem,5vw,4.625rem)] font-semibold leading-none text-primary lg:text-[74px]">
              Our Story
            </h2>
            <div className="mt-8 space-y-5 text-[18px] leading-[1.66]">
              <p>
                Founded with a vision to provide exceptional hospitality in the heart of Kilifi County, Lemach Hotel and Accommodations has been serving guests since 2010. Located just off the scenic B69 highway, our establishment has become a landmark destination for both business and leisure travelers.
              </p>
              <p>
                What started as a small family-run establishment has grown into a premier hotel offering world-class amenities while maintaining the warm, authentic Kenyan hospitality that our guests have come to love.
              </p>
              <p>
                Our commitment to excellence and attention to detail has earned us a reputation as one of the finest hotels in the region, attracting guests from across Kenya and around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1105px] px-6 pb-24 pt-6 text-center sm:px-10 lg:px-0">
        <p className="relative inline-block text-[13px] font-semibold uppercase tracking-[0.05em] text-secondary before:absolute before:right-[calc(100%+12px)] before:top-1/2 before:h-px before:w-8 before:-translate-y-1/2 before:bg-secondary after:absolute after:left-[calc(100%+12px)] after:top-1/2 after:h-px after:w-8 after:-translate-y-1/2 after:bg-secondary sm:before:right-[calc(100%+25px)] sm:before:w-[70px] sm:after:left-[calc(100%+25px)] sm:after:w-[70px]">
          Kilifi
        </p>
        <h2 className="mt-2.5 font-serif text-[clamp(2.6rem,5vw,4.125rem)] font-semibold leading-none text-primary lg:text-[66px]">
          The grounds
        </h2>
        <Link href="/gallery" className="group mx-auto mt-5 block w-full max-w-[900px]">
          <span className="relative block aspect-[900/506] overflow-hidden">
            <Image
              src={groundsImage}
              alt="Gardens at Lemach Hotel"
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
            <span className="absolute left-1/2 top-1/2 flex h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black/20 text-[28px] leading-none text-white">
              ►
            </span>
          </span>
          <span className="mt-4 block text-[18px] leading-none text-primary-dark">See the gallery</span>
        </Link>
      </section>

      <Footer />
    </main>
  );
}
