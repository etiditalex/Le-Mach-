import type { MenuItem } from "@/context/CartContext";

// Restaurant price sheet, grouped for the menu page's existing sections.
const prices: [string, number, string][] = [
  ["Kienyeji Chicken (Full)",1800,"dinner"],
  ["Kienyeji Chicken (1/2)",1000,"dinner"],
  ["Broiler Chicken (Full)",1200,"dinner"],
  ["Broiler Chicken (1/2)",600,"dinner"],
  ["Chicken Wings",400,"dinner"],
  ["Beef (1 kg)",1400,"dinner"],
  ["Beef (1/2 kg)",700,"dinner"],
  ["Mbuzi (1 kg)",1500,"dinner"],
  ["Mbuzi (1/2 kg)",800,"dinner"],
  ["Pork (1 kg)",1400,"dinner"],
  ["Pork (1/2 kg)",700,"dinner"],
  ["Pork Ribs (1 kg)",1800,"dinner"],
  ["Pork Ribs (1/2 kg)",900,"dinner"],
  ["Mchicha",150,"lunch"],
  ["Spinach",200,"lunch"],
  ["Creamed Spinach",250,"lunch"],
  ["Cabbage",100,"lunch"],
  ["Chips",200,"lunch"],
  ["Chips Masala",250,"lunch"],
  ["Roasted Potatoes",200,"lunch"],
  ["Mashed Potatoes",200,"lunch"],
  ["Mashed Potatoes with Cream",250,"lunch"],
  ["Sautéed Potatoes",250,"lunch"],
  ["Plantain",250,"lunch"],
  ["Pilau",800,"lunch"],
  ["Kienyeji Platter (1 kg)",2400,"dinner"],
  ["Kienyeji Platter (1/2 kg)",1200,"dinner"],
  ["Broiler Platter (1 kg)",1600,"dinner"],
  ["Broiler Platter (1/2 kg)",900,"dinner"],
  ["Mbuzi Platter (1 kg)",1800,"dinner"],
  ["Mbuzi Platter (1/2 kg)",1000,"dinner"],
  ["Beef Platter (1 kg)",1700,"dinner"],
  ["Beef Platter (1/2 kg)",900,"dinner"],
  ["Pork Platter (1 kg)",1700,"dinner"],
  ["Pork Platter (1/2 kg)",900,"dinner"],
  ["Bone Soup",350,"lunch"],
  ["Passion Juice",200,"beverages"],
  ["Pineapple Juice",200,"beverages"],
  ["Melon & Beetroot Juice",200,"beverages"],
  ["Pineapple Mint Juice",250,"beverages"],
  ["Tamarind Juice",200,"beverages"],
  ["Soda",100,"beverages"],
  ["Water (1 Litre)",150,"beverages"],
  ["Water (500 ml)",100,"beverages"],
  ["Tonic",150,"beverages"],
  ["Lime",250,"beverages"],
  ["Lemonade",100,"beverages"],
  ["Red Bull",300,"beverages"],
  ["Lemach Water (1 Litre)",100,"beverages"],
  ["Predator",200,"beverages"],
  ["Del Monte",400,"beverages"],
  ["White Tea",200,"beverages"],
  ["Black Tea",100,"beverages"],
  ["White Coffee",250,"beverages"],
  ["Black Coffee",150,"beverages"],
  ["Lemon Tea",150,"beverages"],
  ["Hot Dawa",100,"beverages"],
  ["Samosa",50,"breakfast"],
  ["Mandazi",40,"breakfast"],
  ["Sausage",50,"breakfast"],
  ["Chapati",50,"breakfast"],
  ["Boiled Egg",50,"breakfast"],
  ["Pancake",50,"breakfast"],
  ["Fried Egg",100,"breakfast"],
  ["Toast Bread",60,"breakfast"],
  ["French Omelette",200,"breakfast"],
  ["Sima (Ugali)",100,"lunch"],
  ["Rice",150,"lunch"],
  ["Mataha",150,"lunch"],
  ["Kachumbari",150,"lunch"],
  ["Tilapia",750,"dinner"],
  ["Tafi",450,"dinner"],
];

function dishKey(name: string) {
  return name.normalize("NFKD").toLowerCase()
    .replace(/pilau rice/g, "pilau")
    .replace(/½/g, "1/2")
    .replace(/[^a-z0-9]/g, "");
}

export function applyMenuPrices(
  food: MenuItem[],
  drinks: MenuItem[],
  image: string,
  options?: { liveFood?: boolean; liveDrinks?: boolean }
) {
  const rates = new Map(prices.map(([name, price]) => [dishKey(name), price]));
  const listed = new Set<string>();
  function update(item: MenuItem, keepSaved: boolean) {
    const key = dishKey(item.name);
    listed.add(key);
    if (keepSaved) return item;
    const price = rates.get(key);
    return price === undefined ? item : { ...item, price };
  }
  const updatedFood = food.map((item) => update(item, Boolean(options?.liveFood)));
  const updatedDrinks = drinks.map((item) => update(item, Boolean(options?.liveDrinks)));
  if (!options?.liveFood) {
    for (const [name, price, category] of prices) {
      const key = dishKey(name);
      if (!listed.has(key)) {
        updatedFood.push({ id: `menu-sheet-${key}`, name, price, category, description: "", image });
      }
    }
  }
  return { food: updatedFood, drinks: updatedDrinks };
}
