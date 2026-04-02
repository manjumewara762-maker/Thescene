import { useEffect, useState } from "react";
import ceilingImg from "@/assets/thescene-ambience5.jpeg";
import logo from "@/assets/thescene-logo.jpeg";
import LotusSVG from "./LotusSVG";

const Hero = () => {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 300);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BG Image */}
      <div className="absolute inset-0">
        <img
          src={ceilingImg}
          alt="The Scene ceiling"
          className={`w-full h-full object-cover object-[center_top] transition-opacity duration-[1500ms] ${entered ? "opacity-100 ken-burns" : "opacity-0 scale-[1.12]"}`}
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-warm-deep/35 via-warm-deep/15 via-[25%] via-warm-deep/55 via-[65%] to-warm-deep/[0.94]" />

      {/* Amber pool */}
      <div
        className={`absolute inset-0 amber-pulse`}
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 5%, rgba(232,160,48,0.18) 0%, transparent 60%)",
        }}
      />

      {/* Diamond grid */}
      <div className="absolute inset-0 diamond-grid opacity-[0.04]" />

      {/* Lotus floaters */}
      <LotusSVG size={300} className="lotus-float absolute top-[80px] left-[10%]" />
      <LotusSVG size={200} className="lotus-float absolute top-[150px] right-[15%]" />
      <LotusSVG size={250} className="lotus-float absolute top-[250px] left-[50%]" />

      {/* Content */}
      <div className="relative z-10 text-center flex flex-col items-center px-4">
        {/* Draw-on lotus */}
        <div className={`transition-opacity duration-1000 ${entered ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: "1.2s" }}>
          <LotusSVG size={180} draw className="mx-auto" />
        </div>

        {/* Logo */}
        <img
          src={logo}
          alt="The Scene"
          className={`w-[clamp(260px,38vw,460px)] mt-4 transition-all duration-1000 ${entered ? "opacity-100 scale-100" : "opacity-0 scale-[0.94]"}`}
          style={{ transitionDelay: "1.8s" }}
        />

        {/* Taglines */}
        <div className="mt-8 space-y-1">
          <p
            className={`font-display font-light italic text-[clamp(36px,5.5vw,68px)] text-cream transition-all duration-[1100ms] ${entered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[45px]"}`}
            style={{ transitionDelay: "2.2s" }}
          >
            Where Nature
          </p>
          <p
            className={`font-display font-light italic text-[clamp(36px,5.5vw,68px)] text-cream transition-all duration-[1100ms] ${entered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[45px]"}`}
            style={{ transitionDelay: "2.4s" }}
          >
            Meets Craft
          </p>
        </div>

        {/* Subtitle */}
        <p
          className={`text-scene-label text-cream/55 mt-6 transition-all duration-[1100ms] ${entered ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: "2.5s" }}
        >
          ◈ CRAFT KITCHEN & BAR &nbsp;·&nbsp; JP NAGAR &nbsp;·&nbsp; BENGALURU
        </p>

        {/* Amber line */}
        <div
          className={`h-[1px] bg-amber mt-8 transition-all duration-[800ms] ${entered ? "w-20 opacity-100" : "w-0 opacity-0"}`}
          style={{ transitionDelay: "2.5s" }}
        />

        {/* CTAs */}
        <div
          className={`flex flex-wrap gap-4 mt-8 justify-center transition-all duration-[1100ms] ${entered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[20px]"}`}
          style={{ transitionDelay: "2.6s" }}
        >
          <button
            onClick={() => scrollTo("reserve")}
            className="shimmer-amber text-scene-label text-cream border border-amber/40 px-8 py-3 hover:border-amber hover:shadow-[0_0_22px_rgba(232,160,48,0.4)] transition-all duration-500"
          >
            RESERVE YOUR TABLE
          </button>
          <button
            onClick={() => scrollTo("spaces")}
            className="text-scene-label text-cream-dim border border-cream/20 px-8 py-3 hover:border-amber/60 hover:text-cream transition-all duration-500"
          >
            EXPLORE THE SPACE
          </button>
        </div>

        {/* Scroll hint */}
        <p
          className={`text-scene-label-wide text-cream-muted mt-16 transition-all duration-[1100ms] ${entered ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: "2.8s" }}
        >
          ↓ STEP INTO THE CANOPY
        </p>
      </div>
    </section>
  );
};

export default Hero;
