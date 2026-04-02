const items = [
  "BIOPHILIC DESIGN", "GLOBAL CRAFT KITCHEN", "THE ALCHEMIST'S BAR",
  "30-YEAR PRESERVED TREES", "LOTUS CHANDELIERS", "JP NAGAR BENGALURU", "AMARE PATISSERIE",
];

const Marquee = () => (
  <div className="relative overflow-hidden border-y border-amber/[0.15] bg-warm-deep/65 py-5">
    <div className="marquee-track flex whitespace-nowrap">
      {[...items, ...items, ...items, ...items].map((item, i) => (
        <span key={i} className="font-display italic text-[20px] text-cream-warm tracking-wide mx-4">
          <span className="text-amber text-[26px] mx-3">◈</span>
          {item}
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
