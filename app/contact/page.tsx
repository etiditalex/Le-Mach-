"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail } from "lucide-react";

const cld = (src: string, transform: string) =>
  src.replace("/image/upload/", `/image/upload/${transform}/`);

const heroImage = cld(
  "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773839989/LEMACHGARDENS330of562_j5zdhm.jpg",
  "f_auto,q_auto,w_2200"
);
const archImage = cld(
  "https://res.cloudinary.com/dyfnobo9r/image/upload/v1773406693/LEMACHGARDENS136of562_u52vrl.jpg",
  "f_auto,q_auto,w_1200"
);

const mapsUrl = "https://maps.app.goo.gl/DJ5xViaKukbF5uHd8";

const faqs = [
  {
    question: "What are your check-in and check-out times?",
    answer:
      "Check-in time is 2:00 PM and check-out time is 11:00 AM. Early check-in and late check-out may be available upon request, subject to availability.",
  },
  {
    question: "Do you offer airport transfers?",
    answer:
      "Yes, we offer airport transfer services. Please contact us in advance to arrange transportation from Mombasa International Airport or other locations.",
  },
  {
    question: "Is parking available?",
    answer: "Yes, we provide free parking for all our guests. The parking area is secure and well-lit.",
  },
  {
    question: "Do you accept pets?",
    answer:
      "Please contact us directly to discuss pet accommodation. We may be able to accommodate pets with prior arrangement.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash, major credit cards (Visa, Mastercard), mobile money (M-Pesa), and bank transfers.",
  },
  {
    question: "Do you have WiFi?",
    answer: "Yes, we provide complimentary high-speed WiFi throughout the hotel for all our guests.",
  },
];

const fieldClass =
  "w-full border-0 border-b border-[#FFF9E6]/45 bg-transparent px-0 py-3 text-base text-[#FFF9E6] outline-none placeholder:text-[#FFF9E6]/55 focus:border-secondary";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <main className="bg-logo text-primary-dark">
      <Header variant="overlay" />

      <section className="relative flex min-h-[78vh] items-end overflow-hidden">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-primary-dark/45" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-logo" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-36 sm:px-10 sm:pb-20">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.42em] text-secondary">Kilifi</p>
          <h1 className="font-serif text-5xl font-normal leading-none text-[#FFF9E6] sm:text-7xl md:text-8xl">
            Contact Us
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:gap-14 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-primary">Our location</p>
          <h2 className="font-serif text-4xl font-normal leading-tight text-primary sm:text-5xl">Where to Find Us</h2>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-primary-dark/85">
            Lemach Hotel and Accommodations is just off the B69 Highway in Kilifi County. The drive from Mombasa and Malindi is straightforward, and Mombasa International Airport is about an hour and a half away.
          </p>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-primary-dark/85">
            Regular matatu services run from the main towns in the region. Free parking is on site for guests.
          </p>
          <ul className="mt-8 space-y-4 text-[0.98rem] text-primary-dark">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span>
                B69 Highway
                <br />
                Kilifi County, Kenya
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span className="space-y-1">
                <a href="tel:+254790998880" className="block hover:text-primary">
                  0790 998880
                </a>
                <a href="tel:+254721929446" className="block hover:text-primary">
                  +254 721 929446
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <a href="mailto:lemachstudioapartments@gmail.com" className="break-all hover:text-primary">
                lemachstudioapartments@gmail.com
              </a>
            </li>
          </ul>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center bg-primary px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary-dark"
          >
            View in Google Maps
          </a>
        </div>
        <div
          className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden"
          style={{ borderRadius: "999px 999px 0 0" }}
        >
          <Image
            src={archImage}
            alt="The grounds at Lemach Hotel"
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-primary text-[#FFF9E6]">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-24 lg:py-28">
        <div>
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-secondary">Get in touch</p>
          <h2 className="font-serif text-4xl font-normal leading-tight text-[#FFF9E6] sm:text-5xl">Contact Us</h2>
          <div className="mt-8 space-y-5 text-[1.02rem] leading-relaxed text-[#FFF9E6]/90">
            <p>
              Reserve by email:{" "}
              <a href="mailto:lemachstudioapartments@gmail.com" className="break-all text-[#FFF9E6] underline decoration-secondary underline-offset-4">
                lemachstudioapartments@gmail.com
              </a>
            </p>
            <p>
              Tel:{" "}
              <a href="tel:+254790998880" className="text-secondary hover:text-[#FFF9E6]">
                0790 998880
              </a>
              {" · "}
              <a href="tel:+254721929446" className="text-secondary hover:text-[#FFF9E6]">
                +254 721 929446
              </a>
            </p>
            <p>
              Opening hours:
              <br />
              Front desk: 24 hours
              <br />
              Check-in: 2:00 PM
              <br />
              Check-out: 11:00 AM
            </p>
          </div>
          <Link
            href="/booking"
            className="mt-8 inline-flex items-center bg-secondary px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:bg-secondary-dark"
          >
            Online reservation
          </Link>
        </div>

        <div>
          {isSubmitted ? (
            <p className="font-serif text-2xl leading-snug text-[#FFF9E6]">
              Thank you. Your message has been sent, and we will reply shortly.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-label="Your name"
                  className={fieldClass}
                />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your e-mail"
                  aria-label="Your e-mail"
                  className={fieldClass}
                />
              </div>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                aria-label="Subject"
                className={fieldClass}
              />
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message (optional)"
                aria-label="Your message"
                className={`${fieldClass} resize-none`}
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center bg-secondary px-8 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:bg-secondary-dark disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Submit"}
              </button>
            </form>
          )}
        </div>
        </div>
      </section>

      <section className="w-full">
        <iframe
          src="https://www.google.com/maps?q=B69+Highway,+Kilifi+County,+Kenya&output=embed"
          title="Lemach Hotel on B69 Highway, Kilifi County, Kenya"
          className="h-[420px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-24">
        <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-primary">Questions</p>
        <h2 className="font-serif text-4xl font-normal text-primary sm:text-5xl">Before you write</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="border-t border-primary/25 pt-5">
              <h3 className="font-serif text-xl text-primary">{faq.question}</h3>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-primary-dark/80">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
