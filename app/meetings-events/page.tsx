import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

const whatsApp = (text: string) =>
  `https://wa.me/254721929446?text=${encodeURIComponent(text)}`;

const cld = (src: string, transform: string) =>
  src.replace("/image/upload/", `/image/upload/${transform}/`);

const heroImage = cld(
  "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773841224/Boardroom_2_ybp800.jpg",
  "f_auto,q_auto,w_2200"
);
const featureImage = cld(
  "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773841224/Boardroom_1_hfa8v2.jpg",
  "f_auto,q_auto,w_1600"
);
const sideImage = cld(
  "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773406091/LEMACHGARDENS190of562_sdatzg.jpg",
  "f_auto,q_auto,w_1400"
);

const rooms = [
  {
    id: "conference",
    when: "100",
    note: "Guests",
    name: "Conference Hall",
    description:
      "A spacious hall for corporate meetings, seminars, and presentations. Projector and screen, sound system, video conferencing, and high-speed WiFi. 150 square metres.",
  },
  {
    id: "boardroom",
    when: "20",
    note: "Guests",
    name: "Boardroom",
    description:
      "An executive room for board discussions and smaller gatherings. Large display, WiFi, and refreshments included. 40 square metres.",
  },
  {
    id: "meeting",
    when: "30",
    note: "Guests",
    name: "Meeting Room",
    description:
      "A flexible room for team meetings, training, and workshops. Projector, coffee break service, WiFi, and catering. 60 square metres.",
  },
];

const details = [
  { term: "AV", detail: "Projectors and screens in the hall, boardroom, and meeting room." },
  { term: "WiFi", detail: "High-speed WiFi for presentations and guest devices." },
  { term: "Sound", detail: "Sound system and video conferencing, with on-site support." },
  { term: "Kitchen", detail: "In-house menus for coffee breaks, working lunches, and full meals." },
  { term: "Service", detail: "Coffee, tea, and refreshments served through the event." },
  { term: "Planning", detail: "A coordinator to help plan the day and see it through." },
  { term: "Half day", detail: "KSh 15,000 · 4 hours, basic AV, a coffee break, and WiFi." },
  { term: "Full day", detail: "KSh 25,000 · 8 hours, full AV, coffee breaks and lunch, WiFi, and a coordinator." },
  { term: "Premium", detail: "Custom quote · exclusive access, premium AV, full catering, and a dedicated team." },
];

const gallery = [
  {
    src: cld(
      "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773841223/Boardroom_5_lf2hqj.jpg",
      "f_auto,q_auto,w_1200"
    ),
    title: "The boardroom",
  },
  {
    src: cld(
      "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773841223/Boardroom_6_bx9clk.jpg",
      "f_auto,q_auto,w_1200"
    ),
    title: "The meeting room",
  },
  {
    src: cld(
      "https://res.cloudinary.com/dyfnobo9r/image/upload/v1756012069/images_11_zaumgq.jpg",
      "f_auto,q_auto,w_1200"
    ),
    title: "The grounds",
  },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-primary">{children}</p>
  );
}

export default function MeetingsEventsPage() {
  return (
    <main className="bg-[#F7F3EC] text-[#2B2724]">
      <Header variant="overlay" />

      <section className="relative overflow-hidden text-[#F4ECE1]">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_40%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,8,8,0.82) 0%, rgba(18,10,10,0.72) 40%, rgba(18,10,10,0.76) 62%, rgba(12,8,8,0.9) 100%)",
            }}
          />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-5 pb-14 pt-32 sm:px-10 sm:pb-20 sm:pt-36">
          <span aria-hidden className="mb-[1.6rem] block h-[5px] w-[72px] border-y border-secondary" />
          <p className="mb-[1.2rem] text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-secondary">
            Meetings &amp; Events
          </p>
          <h1 className="max-w-[19ch] font-serif text-[clamp(2.7rem,6.2vw,5.2rem)] font-normal leading-[1.02] tracking-[0.005em] text-[#F4ECE1]">
            Conferences and celebrations
          </h1>
          <p className="mt-[1.7rem] max-w-[46ch] text-[clamp(1rem,1.6vw,1.15rem)] font-light leading-[1.7] text-[#F4ECE1]">
            A conference hall for up to 100 guests, a boardroom, and a meeting room, in Kilifi County just off the B69 Highway.
          </p>
        </div>
      </section>

      <section className="bg-[#efe9dd]">
        <div className="mx-auto grid max-w-6xl items-stretch lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
            <Eyebrow>The hall</Eyebrow>
            <h2 className="max-w-[16ch] font-serif text-[2.4rem] font-normal leading-[1.08] text-primary-dark sm:text-5xl">
              Conference Hall
            </h2>
            <p className="mt-6 max-w-[36ch] font-serif text-[1.35rem] leading-[1.45] text-[#2B2724] sm:text-[1.5rem]">
              The large room, set for seminars, presentations, and celebrations.
            </p>
            <p className="mt-5 max-w-[48ch] font-serif text-[1.12rem] leading-[1.7] text-[#2B2724]">
              Lemach has three event spaces just off the B69 Highway. The conference hall holds up to 100 guests, with a projector and screen, a sound system, video conferencing, and high-speed WiFi. Catering runs from a coffee break to a full meal, and a coordinator can plan the day.
            </p>
            <p className="mt-4 font-serif text-[1.05rem] leading-relaxed text-[#2B2724]/80">
              150 square metres. Guest numbers are the maximum for the room.
            </p>
            <div className="mt-9 flex max-w-md flex-col gap-3">
              <a
                href={whatsApp("Hello, I would like to host an event at Le Mach Hotel.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center bg-primary px-8 py-[1.05rem] text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary-dark"
              >
                Book on WhatsApp
              </a>
              <a
                href="#rooms"
                className="inline-flex w-full items-center justify-center border border-primary px-8 py-[1.05rem] text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:bg-primary hover:text-white"
              >
                See the rooms
              </a>
            </div>
          </div>
          <div className="relative mx-6 mb-16 aspect-[4/3] overflow-hidden sm:mx-10 lg:m-0 lg:aspect-auto lg:min-h-[520px]">
            <Image
              src={featureImage}
              alt="Conference seating at Lemach Hotel"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="rooms" className="scroll-mt-28 px-6 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>The rooms</Eyebrow>
          <h2 className="max-w-[16ch] font-serif text-[2.4rem] font-normal leading-[1.08] text-primary-dark sm:text-[2.7rem]">
            A room for every meeting
          </h2>
          <div className="mt-8">
            {rooms.map((room) => (
              <article
                key={room.id}
                className="grid grid-cols-1 gap-3 border-t border-[#2B2724]/20 py-7 last:border-b sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8 sm:py-8"
              >
                <p className="font-serif text-[1.7rem] leading-none text-primary-dark">
                  {room.when}
                  <small className="mt-2 block font-sans text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-primary">
                    {room.note}
                  </small>
                </p>
                <div>
                  <h3 className="font-serif text-[1.7rem] font-normal leading-tight text-primary-dark">{room.name}</h3>
                  <p className="mt-3 max-w-[60ch] font-serif text-[1.05rem] leading-[1.65] text-[#2B2724]">
                    {room.description}
                  </p>
                  <p className="mt-3">
                    <a
                      href={whatsApp(`Hello, I would like to book the ${room.name} at Le Mach Hotel.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-serif text-[1.05rem] text-primary underline decoration-primary/40 underline-offset-[5px] hover:text-primary-dark"
                    >
                      Book this room
                    </a>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#efe9dd] px-6 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>Included</Eyebrow>
              <h2 className="max-w-[16ch] font-serif text-[2.4rem] font-normal leading-[1.08] text-primary-dark sm:text-[2.7rem]">
                What comes with the day
              </h2>
              <p className="mt-6 max-w-[38ch] font-serif text-[1.35rem] leading-[1.45] text-[#2B2724] sm:text-[1.5rem]">
                Equipment, food, and someone to see the day through.
              </p>
              <dl className="mt-8 border-t border-[#2B2724]/25">
                {details.map((row) => (
                  <div
                    key={row.term}
                    className="grid grid-cols-1 gap-1 border-b border-[#2B2724]/25 py-4 sm:grid-cols-[9.5rem_1fr] sm:items-baseline sm:gap-6"
                  >
                    <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-primary">{row.term}</dt>
                    <dd className="m-0 font-serif text-[1.08rem] leading-snug text-[#2B2724]">{row.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[480px]">
              <Image
                src={sideImage}
                alt="Outdoor seating in the Lemach gardens"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {gallery.map((photo) => (
              <figure key={photo.title} className="relative m-0 aspect-[3/2] overflow-hidden">
                <Image src={photo.src} alt={photo.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <figcaption className="absolute bottom-4 left-5 font-serif text-[1.35rem] leading-tight text-[#F7F3EC]">
                  {photo.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[66ch] text-center">
          <Eyebrow>Hosting</Eyebrow>
          <h2 className="font-serif text-[2.4rem] font-normal leading-tight text-primary-dark sm:text-[2.7rem]">
            Host it here
          </h2>
          <p className="mx-auto mt-5 max-w-[34ch] font-serif text-[1.35rem] leading-[1.5] text-[#2B2724] sm:text-[1.5rem]">
            Tell us the date, the numbers, and the kind of day you want. We reply with a plan and a quote.
          </p>
          <a
            href={whatsApp("Hello, I would like to host an event at Le Mach Hotel.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center justify-center bg-primary px-8 py-[1.05rem] text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary-dark"
          >
            Book on WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
