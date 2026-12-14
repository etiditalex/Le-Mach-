"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart, type MenuItem } from "@/context/CartContext";
import { fallbackBarBrands } from "@/data/barCatalog";
import { menuItems as defaultMenuItems } from "@/data/menuItems";
import type { BarBrandRecord } from "@/lib/hotel-types";
import { applyMenuPrices } from "./priceList";

const HERO_IMAGE =
  "https://res.cloudinary.com/dyfnobo9r/image/upload/f_auto,q_auto,w_2000/v1790422520/lemach_food_landscape_1-150kb_k9vmzh.jpg";

const FOOD_SECTIONS: { key: string; label: string }[] = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "dinner", label: "Dinner" },
  { key: "desserts", label: "Desserts" },
  { key: "beverages", label: "Beverages" },
];

const BAR_SECTIONS: { key: string; label: string }[] = [
  { key: "beers", label: "Beers" },
  { key: "cans", label: "Cans" },
  { key: "wines", label: "Wine" },
  { key: "whiskey", label: "Whiskey" },
  { key: "shots", label: "Shots" },
  { key: "tequila", label: "Tequila" },
  { key: "gin", label: "Gin" },
  { key: "rum-spirits", label: "Rum & Spirits" },
  { key: "creams-liqueurs", label: "Creams & Liqueurs" },
  { key: "vodka", label: "Vodka" },
];

function formatMenuPrice(price: number) {
  return `${price.toLocaleString("en-KE")}/-`;
}

function brandToMenuItem(brand: BarBrandRecord): MenuItem {
  return {
    id: brand.id,
    name: brand.name,
    description: brand.description ?? "",
    price: Number(brand.price) || 0,
    image: brand.imageUrl,
    category: (brand.category || "wines").toLowerCase(),
  };
}

function titleCaseCategory(key: string) {
  return key
    .split(/[-\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function groupSections(items: MenuItem[], order: { key: string; label: string }[]) {
  const known = new Set(order.map((section) => section.key));
  const sections = order
    .map((section) => ({
      ...section,
      items: items.filter((item) => item.category.toLowerCase() === section.key),
    }))
    .filter((section) => section.items.length > 0);

  const extras = new Map<string, MenuItem[]>();
  for (const item of items) {
    const key = item.category.toLowerCase();
    if (known.has(key)) continue;
    const list = extras.get(key) ?? [];
    list.push(item);
    extras.set(key, list);
  }
  for (const [key, list] of extras) {
    sections.push({ key, label: titleCaseCategory(key), items: list });
  }
  return sections;
}

function MenuRow({ item, onAdd }: { item: MenuItem; onAdd: (item: MenuItem) => void }) {
  const [added, setAdded] = useState(false);

  return (
    <article className="mb-[30px]">
      <div className="flex items-end">
        <h3 className="max-w-[46%] shrink pr-2 font-serif text-lg font-semibold uppercase leading-tight text-primary sm:max-w-[62%] sm:pr-[15px] sm:text-[22px] md:max-w-[74%] md:text-[24px]">
          {item.name}
        </h3>
        <span aria-hidden className="mb-[0.4rem] min-w-[1rem] flex-1 border-b border-primary/30" />
        <p className="pl-2 font-sans text-base leading-none text-primary-dark whitespace-nowrap sm:pl-[15px] sm:text-[18px] md:text-[20px]">
          <span className="sr-only">Price </span>
          {formatMenuPrice(item.price)}
          <span className="sr-only"> Kenyan shillings</span>
        </p>
        <button
          type="button"
          onClick={() => {
            onAdd(item);
            setAdded(true);
            window.setTimeout(() => setAdded(false), 1400);
          }}
          className="mb-0.5 ml-2 shrink-0 rounded-full bg-secondary px-3 py-2 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:bg-primary hover:text-white sm:ml-3 sm:tracking-[0.16em]"
        >
          {added ? "Added" : "Add"}
        </button>
      </div>
    </article>
  );
}

function MenuSection({
  id,
  label,
  items,
  tone,
  onAdd,
}: {
  id: string;
  label: string;
  items: MenuItem[];
  tone: "food" | "bar";
  onAdd: (item: MenuItem) => void;
}) {
  const toneClass =
    tone === "bar"
      ? "border-secondary text-primary"
      : "border-primary text-primary";

  return (
    <section id={id} className="scroll-mt-28" aria-labelledby={`${id}-heading`}>
      <div className="mb-10 pt-4 text-center">
        <h2 id={`${id}-heading`}>
          <span
            className={`inline-block border-b-2 pb-1 font-sans text-[22px] font-semibold uppercase tracking-[1.2px] md:text-[24px] ${toneClass}`}
          >
            {label}
          </span>
        </h2>
      </div>
      {items.map((item) => (
        <MenuRow key={item.id} item={item} onAdd={onAdd} />
      ))}
    </section>
  );
}

export default function MenuPage() {
  const { addToCart } = useCart();
  const [food, setFood] = useState<MenuItem[]>(defaultMenuItems);
  const [drinks, setDrinks] = useState<MenuItem[]>(() => fallbackBarBrands.map(brandToMenuItem));
  const [liveFood, setLiveFood] = useState(false);
  const [liveDrinks, setLiveDrinks] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [menuRes, barRes] = await Promise.all([
          fetch("/api/public/menu", { cache: "no-store" }),
          fetch("/api/public/bar-brands", { cache: "no-store" }),
        ]);

        if (!cancelled && menuRes.ok) {
          const data = (await menuRes.json()) as { items?: MenuItem[] };
          if (data.items?.length) {
            setFood(data.items);
            setLiveFood(true);
          }
        }

        if (!cancelled && barRes.ok) {
          const data = (await barRes.json()) as { brands?: BarBrandRecord[] };
          if (data.brands?.length) {
            setDrinks(data.brands.map(brandToMenuItem));
            setLiveDrinks(true);
          }
        }
      } catch {
        /* keep the bundled restaurant and bar lists */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const menu = useMemo(
    () => applyMenuPrices(food, drinks, HERO_IMAGE, { liveFood, liveDrinks }),
    [food, drinks, liveFood, liveDrinks]
  );
  const foodSections = groupSections(menu.food, FOOD_SECTIONS);
  const barSections = groupSections(menu.drinks, BAR_SECTIONS);

  return (
    <main className="bg-logo text-primary-dark">
      <Header variant="overlay" />

      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
          role="img"
          aria-label="A plated meal at Le Mach Hotel"
        />
        <div className="absolute inset-0 bg-primary/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-primary-dark/25 to-logo" />

        <div className="relative z-10 mx-auto w-full max-w-[1100px] px-2 pt-20 text-center">
          <h1 className="font-serif text-[2.6rem] font-semibold uppercase leading-none text-white sm:text-[4.5rem] md:text-[80px]">
            Our Menu
          </h1>
          <p className="mx-auto mt-5 max-w-[920px] text-center font-sans text-base font-normal uppercase leading-relaxed text-white sm:text-[22px] md:text-[26px]">
            <span className="menu-ruled">
              Food from the restaurant and every drink from the bar, with prices in Kenyan shillings
            </span>
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1140px] px-5 pb-24 pt-8 md:px-8">
        {foodSections.map((section) => (
          <MenuSection
            key={section.key}
            id={`food-${section.key}`}
            label={section.label}
            items={section.items}
            tone="food"
            onAdd={addToCart}
          />
        ))}

        {barSections.map((section) => (
          <MenuSection
            key={`bar-${section.key}`}
            id={`bar-${section.key}`}
            label={section.label}
            items={section.items}
            tone="bar"
            onAdd={addToCart}
          />
        ))}
      </div>

      <Footer />
    </main>
  );
}
