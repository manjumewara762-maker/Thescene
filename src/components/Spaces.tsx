import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import RevealSection from "./RevealSection";
import ambience4 from "@/assets/thescene-ambience4.jpg";
import ambience3 from "@/assets/thescene-ambience3.jpeg";
import ambience5 from "@/assets/thescene-ambience5.jpeg";

const tabs = [
  {
    label: "THE ALFRESCO CANOPY",
    tag: "OPEN AIR",
    h1: "DINE UNDER",
    h1b: "THE TREES.",
    body: "Lotus chandeliers bloom in the amber above. Thirty-year-old trees rise through the canopy. The most beautiful ceiling in Bengaluru dining — and it's open to the sky.",
    img: ambience4,
  },
  {
    label: "THE PODS",
    tag: "PRIVATE DINING",
    h1: "YOUR OWN",
    h1b: "WORLD WITHIN.",
    body: "Translucent cylindrical pods glow warm from within. Semi-private, intimate, surrounded by foliage. The forest gives you your own room without asking you to leave it.",
    img: ambience3,
  },
  {
    label: "THE NIGHT SCENE",
    tag: "AFTER DARK",
    h1: "WHEN THE LOTUS",
    h1b: "LIGHTS RISE.",
    body: "As the sun drops, the lotus chandeliers intensify. The diamond ceiling glows warmer. The DJ sets begin. The same forest — a completely different show.",
    img: ambience5,
  },
];

const Spaces = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="spaces" className="relative py-28 lg:py-40 bg-warm-deep overflow-hidden">
      <div className="absolute inset-0 diamond-grid opacity-[0.04]" />

      <div className="relative max-w-[1400px] mx-auto px-6">
        <RevealSection>
          <p className="text-scene-label text-amber mb-6">◈ OUR SPACES</p>
          <h2 className="font-display font-light text-h1 text-cream leading-[1.05]">THREE WORLDS</h2>
          <h2 className="font-display italic text-h1 text-amber leading-[1.05]">INSIDE ONE CANOPY</h2>
        </RevealSection>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mt-12 overflow-x-auto">
          {tabs.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-scene-label px-6 py-3 border-b-2 transition-all duration-300 whitespace-nowrap ${
                i === active ? "text-amber border-amber glow-amber-text" : "text-cream-muted border-transparent hover:text-cream"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-2 gap-12 mt-12 items-center"
          >
            <div className="overflow-hidden h-[500px]">
              <img
                src={tabs[active].img}
                alt={tabs[active].label}
                className="w-full h-full object-cover hover:scale-[1.04] hover:brightness-[1.06] transition-all duration-700"
              />
            </div>
            <div>
              <p className="text-scene-label text-amber mb-4">◈ {tabs[active].tag}</p>
              <h3 className="font-display font-light text-[clamp(36px,5vw,70px)] text-cream leading-[1.1]">{tabs[active].h1}</h3>
              <h3 className="font-display italic text-[clamp(36px,5vw,70px)] text-amber leading-[1.1]">{tabs[active].h1b}</h3>
              <p className="font-body font-light text-scene-body text-cream-warm leading-[2.1] mt-8 max-w-[480px]">
                {tabs[active].body}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Spaces;
