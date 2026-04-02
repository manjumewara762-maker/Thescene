import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import RevealSection from "./RevealSection";

const kitchen = [
  { name: "Karachi Lamb Chops", desc: "The King of Sindh, copper karahi", price: "₹ 895" },
  { name: "Crystal Veg Dim Sum", desc: "Handcrafted, three dipping sauces", price: "₹ 645" },
  { name: "Salmon Cream Cheese Sushi", desc: "Fresh salmon, cream, wasabi oil", price: "₹ 795" },
  { name: "Highest Hoovu Salad", desc: "Seasonal garden vegetables", price: "₹ 545" },
  { name: "Hell Fire Wings", desc: "Chilli-glazed, smoked", price: "₹ 595" },
];

const bar = [
  { name: "Touching's Cocktail", desc: "Smoked tequila, pickled fig", price: "₹ 745" },
  { name: "Clear Scenario", desc: "Clarified gin, elderflower", price: "₹ 695" },
  { name: "Highest Hoovu", desc: "Botanical seasonal, egg white", price: "₹ 695" },
  { name: "Garden Sour", desc: "Foraged herbs, citrus", price: "₹ 645" },
  { name: "The Scene Negroni", desc: "House-aged 14 days", price: "₹ 795" },
];

const patisserie = [
  { name: "Mango Tres Leches", desc: "Artisanal three-milk sponge", price: "₹ 395" },
  { name: "Chocolate Forest Cake", desc: "Dark chocolate, berry compote", price: "₹ 425" },
  { name: "Garden Panna Cotta", desc: "Seasonal herb, crystallised", price: "₹ 365" },
];

const categories = [
  { label: "KITCHEN", items: kitchen },
  { label: "ALCHEMIST'S BAR", items: bar },
  { label: "AMARE PATISSERIE", items: patisserie },
];

const MenuSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="menu" className="relative py-28 lg:py-40 bg-warm-deep overflow-hidden">
      <div className="absolute inset-0 diamond-grid opacity-[0.05]" />
      <div
        className="absolute inset-0 amber-pulse"
        style={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(232,160,48,0.06) 0%, transparent 60%)" }}
      />

      <div className="relative max-w-[900px] mx-auto px-6">
        <RevealSection>
          <p className="text-scene-label text-amber mb-6">◈ THE MENU</p>
          <h2 className="font-display font-light text-h1 text-cream leading-[1.05]">GLOBAL CRAFT</h2>
          <h2 className="font-display italic text-h1 text-amber leading-[1.05]">KITCHEN & BAR</h2>
        </RevealSection>

        <div className="flex gap-2 mt-12 overflow-x-auto">
          {categories.map((c, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-scene-label px-6 py-3 transition-all duration-300 whitespace-nowrap ${
                i === active ? "bg-amber text-warm-deep" : "text-cream-dim hover:text-amber border-b border-transparent hover:border-amber"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-10 space-y-0"
          >
            {categories[active].items.map((item, i) => (
              <div
                key={i}
                className="flex items-baseline justify-between py-5 border-b border-cream/[0.08] group hover:border-amber/20 transition-all duration-300"
              >
                <div>
                  <p className="font-display font-medium text-[28px] text-cream group-hover:text-amber transition-colors duration-300">{item.name}</p>
                  <p className="font-body font-light text-[13px] text-cream-dim mt-1">{item.desc}</p>
                </div>
                <p className="font-mono text-[12px] text-amber tracking-[2px] opacity-40 group-hover:opacity-100 transition-opacity duration-300 ml-4 shrink-0">
                  {item.price}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MenuSection;
