import RevealSection from "./RevealSection";
import dish1 from "@/assets/thescene-dish.jpg";
import dish2 from "@/assets/thescene-dish2.webp";
import drink1 from "@/assets/thescene-drink2.jpg";
import drink2 from "@/assets/thescene-drink-flute.jpg";

const rows = [
  {
    img: dish1, tag: "SIGNATURE MAINS", h1: "KARACHI", h1b: "LAMB CHOPS", badge: "CHEF'S SIGNATURE", cta: "EXPLORE MAINS",
    body: "The King of Sindh. Slow-roasted lamb, charred at the bone, served in a hammered copper karahi with ginger julienne and house green chutney. Bengaluru's most ordered main course.",
  },
  {
    img: dish2, tag: "GLOBAL CRAFT KITCHEN", h1: "CRYSTAL VEG", h1b: "DIM SUM", badge: "HOUSE FAVOURITE", cta: "SEE FULL MENU",
    body: "Handcrafted crystal dim sum, steamed to translucent perfection on banana leaf. Three dipping sauces. Global and generous — the kitchen's most-photographed plate.",
  },
  {
    img: drink1, tag: "THE ALCHEMIST'S BAR", h1: "LIQUID", h1b: "DRAMA", badge: "MOST ORDERED", cta: "VIEW COCKTAIL MENU",
    body: "Touching's Cocktail. Clear Scenario. Highest Hoovu. Every glass at The Scene is botanical, seasonal, and built for the specific warmth of this light.",
  },
  {
    img: drink2, tag: "EVENING SIGNATURE", h1: "THE SCENE", h1b: "AT TWILIGHT", badge: "EVENING SPECIAL", cta: "RESERVE FOR TONIGHT",
    body: "As the city blurs beyond the glass and the lotus lights come on overhead, a single flute arrives — botanical, pale, assembled precisely for this moment.",
    fill: true,
  },
];

const DishShowcase = () => (
  <section id="mixology" className="relative">
    <div className="absolute inset-0 diamond-grid opacity-[0.04]" />

    <div className="relative max-w-[1400px] mx-auto px-6 py-28 lg:py-40">
      <RevealSection>
        <p className="text-scene-label text-amber mb-6">◈ KITCHEN & BAR</p>
        <h2 className="font-display font-light text-h1 text-cream leading-[1.05]">CRAFTED AT</h2>
        <h2 className="font-display italic text-h1 text-amber leading-[1.05]">THE SOURCE</h2>
      </RevealSection>

      <div className="mt-16 space-y-0">
        {rows.map((row, i) => {
          const imgLeft = i % 2 === 0;
          return (
            <RevealSection key={i}>
              <div className={`grid lg:grid-cols-2 min-h-[580px] ${i % 2 === 0 ? "bg-warm-mid" : "bg-warm-soft"}`}>
                <div className={`overflow-hidden ${imgLeft ? "" : "lg:order-2"}`}>
                  <img
                    src={row.img}
                    alt={row.h1}
                    className="w-full h-full min-h-[400px] object-cover hover:scale-[1.05] hover:brightness-[1.06] transition-all duration-750"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 lg:p-16">
                  <p className="text-scene-label text-amber mb-4">◈ {row.tag}</p>
                  <h3 className="font-display font-light text-[clamp(32px,4.5vw,58px)] text-cream leading-[1.1]">{row.h1}</h3>
                  <h3 className="font-display italic text-[clamp(32px,4.5vw,58px)] text-amber leading-[1.1]">{row.h1b}</h3>
                  <p className="font-body font-light text-scene-body text-cream-warm leading-[2.1] mt-6 max-w-[460px]">{row.body}</p>
                  <div className="flex flex-wrap items-center gap-4 mt-8">
                    <span className="text-scene-label text-amber bg-amber/10 px-4 py-1.5">◈ {row.badge}</span>
                    <button
                      onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
                      className={`shimmer-amber text-scene-label px-6 py-3 border transition-all duration-500 ${
                        row.fill
                          ? "bg-amber-grad text-warm-deep border-transparent font-semibold"
                          : "text-amber border-amber/40 hover:border-amber"
                      }`}
                    >
                      {row.cta}
                    </button>
                  </div>
                </div>
              </div>
            </RevealSection>
          );
        })}
      </div>
    </div>
  </section>
);

export default DishShowcase;
