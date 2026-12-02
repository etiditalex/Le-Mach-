import Link from "next/link";

const stories = [
  {
    title: "A day on the grounds",
    paragraphs: [
      <>
        Whether you are here for a quiet night, a family stay, or a few days in Kilifi County,
        Le Mach gives you gardens, a swimming pool, and room to slow down. Walk the grounds,
        sit by the water, or look through the{" "}
        <Link href="/gallery" className="font-medium text-primary hover:text-primary-dark">
          gallery
        </Link>
        .
      </>,
      <>
        The restaurant serves local and international plates from breakfast through dinner, and
        the bar pours beers, wine, and spirits, indoors and on the patio. See what is on the{" "}
        <Link href="/menu" className="font-medium text-primary hover:text-primary-dark">
          menu
        </Link>
        .
      </>,
    ],
  },
  {
    title: "Celebrations and gatherings",
    paragraphs: [
      <>
        Le Mach is a Kilifi address for the days that matter. Birthdays, family gatherings, and
        small celebrations can be held on the grounds, with the team on hand for the space and
        for catering when you need it.
      </>,
      <>
        Planning a meeting or a working day away from the office? The boardrooms are set for
        conferences and corporate sessions, just off the B69 Highway.{" "}
        <Link href="/meetings-events" className="font-medium text-primary hover:text-primary-dark">
          Plan an event
        </Link>
        .
      </>,
    ],
  },
  {
    title: "A family hotel since 2010",
    paragraphs: [
      <>
        Le Mach has welcomed guests in Kilifi County since 2010. The house is still run with
        the same care: comfortable rooms, gardens that are looked after, and a team that knows
        the place. Read more{" "}
        <Link href="/about" className="font-medium text-primary hover:text-primary-dark">
          about the hotel
        </Link>
        .
      </>,
    ],
  },
  {
    title: "Your room in Kilifi",
    paragraphs: [
      <>
        Choose a standard room, a two-bedroom deluxe, or the family suite with breakfast.
        Check in from 2:00 PM. Mombasa is about an hour and a half away, and the B69 Highway
        is just outside.{" "}
        <Link href="/booking" className="font-medium text-primary hover:text-primary-dark">
          Book your stay
        </Link>
        .
      </>,
      <>
        For a question, a group booking, or a special request, write or call the hotel through
        the{" "}
        <Link href="/contact" className="font-medium text-primary hover:text-primary-dark">
          contact page
        </Link>
        .
      </>,
    ],
  },
];

export default function HomeStories() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl space-y-12 text-left">
        {stories.map((story) => (
          <article key={story.title}>
            <h2 className="font-display text-[1.65rem] font-medium leading-tight text-[#111] sm:text-3xl">
              {story.title}
            </h2>
            <div className="mt-4 space-y-4 font-dosis text-[17px] leading-8 text-[#333] sm:text-lg sm:leading-8">
              {story.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
