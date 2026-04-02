import { useRef, useState } from "react";
import RevealSection from "./RevealSection";
import LotusSVG from "./LotusSVG";

const reels = ["/videos/reel-1.mp4", "/videos/reel-2.mp4", "/videos/reel-3.mp4", "/videos/reel-4.mp4", "/videos/reel-5.mp4", "/videos/reel-6.mp4"];

const ReelCard = ({ src }: { src: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative w-[280px] h-[500px] rounded-[10px] overflow-hidden shrink-0 transition-all duration-500 cursor-pointer ${hovered ? "shadow-[0_0_0_1px_#E8A030,0_0_20px_rgba(232,160,48,0.25),0_0_50px_rgba(232,160,48,0.08)] scale-[1.03]" : ""
        }`}
      onMouseEnter={() => { setHovered(true); ref.current?.pause(); }}
      onMouseLeave={() => { setHovered(false); ref.current?.play(); }}
      onClick={() => { if (ref.current?.paused) ref.current.play(); else ref.current?.pause(); }}
    >
      <video ref={ref} src={src} autoPlay muted loop playsInline className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-warm-deep via-transparent to-transparent opacity-70" />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-cream/60 text-lg">◈</div>
    </div>
  );
};

const ReelsSection = () => (
  <section className="relative py-28 lg:py-40 bg-warm-deep overflow-hidden">
    <LotusSVG size={280} className="lotus-float absolute top-20 left-[5%]" />
    <LotusSVG size={200} className="lotus-float absolute bottom-20 right-[10%]" />

    <div className="relative max-w-[1400px] mx-auto px-6">
      <RevealSection>
        <p className="text-scene-label text-amber mb-6">◈ @THESCENEBLR</p>
        <h2 className="font-display font-light text-h1 text-cream leading-[1.05]">THE SCENE</h2>
        <h2 className="font-display italic text-h1 text-amber leading-[1.05]">IN MOTION</h2>
      </RevealSection>

      <RevealSection delay={0.2}>
        <a
          href="https://instagram.com/thesceneblr"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 pod-glass px-8 py-3.5 rounded-full mt-10 text-scene-label text-amber hover:shadow-[0_0_20px_rgba(232,160,48,0.3)] hover:scale-[1.02] transition-all duration-300"
        >
          🌿 FOLLOW US ON INSTAGRAM &nbsp;|&nbsp; @thesceneblr
        </a>
      </RevealSection>

      <div className="flex gap-6 mt-12 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none">
        {reels.map((r, i) => (
          <RevealSection key={i} delay={i * 0.15}>
            <ReelCard src={r} />
          </RevealSection>
        ))}
      </div>
    </div>
  </section>
);

export default ReelsSection;
