"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ShoppingCart, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import CartDrawer from "./CartDrawer";
import { SITE_LOGO_URL } from "@/lib/site";

export default function Header({ variant = "solid" }: { variant?: "solid" | "overlay" }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const onImage = variant === "overlay" && !scrolled && !isMenuOpen;

  useEffect(() => {
    if (variant !== "overlay") return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  const linkTone = onImage
    ? "text-white hover:text-secondary"
    : "text-gray-700 hover:text-primary";

  const navLinks = [
    { href: "/", label: "Home" },
    {
      href: "/rooms",
      label: "Accommodation",
      submenu: [{ href: "/gallery", label: "Gallery" }],
    },
    { href: "/deals", label: "Deals" },
    {
      href: "#",
      label: "Culinary",
      submenu: [
        { href: "/menu", label: "Menu" },
        { href: "/bar-restaurant", label: "Bar & Restaurant" },
      ],
    },
    { href: "/meetings-events", label: "Meetings & Events" },
    { href: "/signage", label: "Digital Signage" },
    {
      href: "/about",
      label: "About Us",
      submenu: [{ href: "/reviews", label: "Testimonials/Reviews" }],
    },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          onImage ? "bg-transparent shadow-none" : "bg-white/95 backdrop-blur-md shadow-md"
        }`}
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <div className="h-12 w-auto sm:h-16">
                <Image
                  src={SITE_LOGO_URL}
                  alt="Le Mach Hotel & Conferences"
                  width={320}
                  height={153}
                  className="h-full w-auto max-h-16 object-contain object-left"
                  priority
                  sizes="(max-width: 1024px) 220px, 320px"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <div key={link.label} className="relative group">
                  {link.submenu ? (
                    <>
                      {link.href !== "#" ? (
                        <Link
                          href={link.href}
                          className={`${linkTone} font-medium flex items-center gap-1`}
                        >
                          {link.label}
                          <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className={`${linkTone} font-medium flex items-center gap-1 cursor-pointer`}
                        >
                          {link.label}
                          <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                        </button>
                      )}
                      <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100]">
                        <div className="min-w-48 w-max bg-white rounded-lg shadow-xl border border-gray-200">
                          <div className="py-1">
                            {link.submenu.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                className="block px-4 py-2.5 text-gray-700 hover:bg-primary/10 hover:text-primary transition-colors first:rounded-t-lg last:rounded-b-lg"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className={`${linkTone} font-medium`}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => setIsCartOpen(true)}
                className={`relative p-2 transition-colors ${onImage ? "text-white hover:text-secondary" : "text-gray-700 hover:text-primary"}`}
              >
                <ShoppingCart className="w-6 h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              <Link
                href="/booking"
                className="hidden rounded-sm bg-secondary px-5 py-2 font-dosis text-[15px] font-medium text-stone-900 transition-colors hover:bg-primary hover:text-white md:block"
              >
                Book Now
              </Link>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`lg:hidden p-2 ${onImage ? "text-white" : "text-gray-700"}`}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t bg-white"
            >
              <div className="container mx-auto space-y-2 px-4 py-4 pb-8">
                {navLinks.map((link) => (
                  <div key={link.label}>
                    {link.submenu ? (
                      <div className="space-y-2">
                        {link.href !== "#" ? (
                          <Link
                            href={link.href}
                            className="block py-2 font-medium text-gray-700 hover:text-primary"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {link.label}
                          </Link>
                        ) : (
                          <div className="font-medium text-gray-700">{link.label}</div>
                        )}
                        {link.submenu.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block pl-4 py-2 text-gray-600 hover:text-primary"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        className="block py-2 text-gray-700 hover:text-primary font-medium"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    )}
                  </div>
                ))}
                <Link
                  href="/booking"
                  className="mt-4 block rounded-sm bg-secondary px-6 py-2.5 text-center font-dosis text-[15px] font-medium text-stone-900 transition-colors hover:bg-primary hover:text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Book Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

