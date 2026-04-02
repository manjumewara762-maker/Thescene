import { motion } from "framer-motion";
import RevealSection from "./RevealSection";
import ambience3 from "@/assets/thescene-ambience3.jpeg";
import ambience4 from "@/assets/thescene-ambience4.jpg";
import ambience5 from "@/assets/thescene-ambience5.jpeg";

const stats = [
  { num: "30+", label: "Year-Old Trees" },
  { num: "20ft", label: "Lotus Chandeliers" },
  { num: "3", label: "Signature Spaces" },
  { num: "◈", label: "SNA Design" },
];

const TheStory = () => (
  <section id="the-story" className="relative py-28 lg:py-40 overflow-hidden">
    <div className="absolute inset-0 diamond-grid opacity-[0.05]" />
    <div
      className="absolute inset-0"
      style={{ background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(232,160,48,0.08) 0%, transparent 60%)" }}
    />

    <div className="relative max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
      {/* Left text */}
      <div>
        <RevealSection>
          <p className="text-scene-label text-amber mb-6">◈ THE STORY</p>
        </RevealSection>

        <RevealSection delay={0.1}>
          <h2 className="font-display font-light text-h1 text-cream leading-[1.05]">
            A DRAMATIC
          </h2>
        </RevealSection>
        <RevealSection delay={0.2}>
          <h2 className="font-display font-bold italic text-h1 text-amber leading-[1.05]">
            ESCAPE
          </h2>
        </RevealSection>
        <RevealSection delay={0.3}>
          <h2 className="font-display font-light text-h1 text-cream leading-[1.05]">
            IN BENGALURU
          </h2>
        </RevealSection>

        <RevealSection delay={0.4}>
          <p className="font-body font-light text-scene-body text-cream-warm leading-[2.1] mt-10 max-w-[520px]">
            Designed by SNA Design, The Scene is a biophilic sanctuary built
            around 30-year-old preserved trees that refused to be moved.
            Beneath dramatic 20-foot cane lotus chandeliers and a coffered
            diamond ceiling glowing with amber warmth, we've created an
            ecosystem where raw industrial architecture meets the serenity
            of a living forest. By day, a sun-drenched garden café.
            By night, a high-octane neon-lit lounge.
            This is not a restaurant. It is a transition.
          </p>
        </RevealSection>

        {/* Stats */}
        <RevealSection delay={0.5}>
          <div className="grid grid-cols-2 gap-4 mt-12">
            {stats.map((s) => (
              <div
                key={s.label}
                className="border-l-2 border-amber bg-amber/[0.04] px-5 py-4 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(232,160,48,0.2)] transition-all duration-500"
              >
                <p className="font-display font-bold text-[46px] text-amber leading-none">{s.num}</p>
                <p className="text-scene-label text-cream-muted mt-2" style={{ letterSpacing: "4px" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>

      {/* Right images */}
      <div className="grid grid-rows-[260px_1fr] gap-4">
        <RevealSection>
          <div className="overflow-hidden h-full">
            <img src={ambience4} alt="The Scene aerial" className="w-full h-full object-cover hover:scale-[1.04] hover:brightness-[1.06] transition-all duration-700" />
          </div>
        </RevealSection>
        <div className="grid grid-cols-2 gap-4">
          <RevealSection delay={0.15}>
            <div className="overflow-hidden h-[220px]">
              <img src={ambience3} alt="Lotus chandeliers" className="w-full h-full object-cover hover:scale-[1.04] hover:brightness-[1.06] transition-all duration-700" />
            </div>
          </RevealSection>
          <RevealSection delay={0.25}>
            <div className="overflow-hidden h-[220px]">
              <img src={ambience5} alt="Diamond ceiling" className="w-full h-full object-cover hover:scale-[1.04] hover:brightness-[1.06] transition-all duration-700" />
            </div>
          </RevealSection>
        </div>
      </div>
    </div>
  </section>
);

export default TheStory;
