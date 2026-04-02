import { useState } from "react";
import RevealSection from "./RevealSection";
import LotusSVG from "./LotusSVG";

const Reserve = () => {
  const [form, setForm] = useState({ name: "", date: "", guests: "", occasion: "" });

  return (
    <section id="reserve" className="relative py-28 lg:py-40 overflow-hidden">
      <div className="absolute inset-0 diamond-grid opacity-[0.04]" />
      <div
        className="absolute inset-0 amber-pulse"
        style={{ background: "radial-gradient(ellipse 40% 40% at 50% 50%, rgba(232,160,48,0.1) 0%, transparent 60%)" }}
      />
      <LotusSVG size={220} className="lotus-float absolute top-10 left-1/2 -translate-x-1/2" />

      <div className="relative max-w-[900px] mx-auto px-6">
        <RevealSection>
          <p className="text-scene-label text-amber mb-6">◈ RESERVE</p>
          <h2 className="font-display font-light text-h1 text-cream leading-[1.05]">SAVE YOUR SEAT</h2>
          <h2 className="font-display italic text-h1 text-amber leading-[1.05]">IN THE CANOPY</h2>
        </RevealSection>

        <RevealSection delay={0.2}>
          <div className="flex flex-wrap gap-4 mt-12">
            <a href="https://www.zomato.com" target="_blank" rel="noopener noreferrer" className="shimmer-amber bg-amber-grad text-warm-deep text-scene-label px-8 py-3 font-semibold transition-all duration-500">
              BOOK VIA ZOMATO
            </a>
            <a href="https://www.eazydiner.com" target="_blank" rel="noopener noreferrer" className="shimmer-amber text-scene-label text-amber border border-amber/40 px-8 py-3 hover:border-amber hover:shadow-[0_0_22px_rgba(232,160,48,0.4)] transition-all duration-500">
              BOOK VIA EAZYDINER
            </a>
          </div>
        </RevealSection>

        <RevealSection delay={0.3}>
          <div className="mt-8 space-y-2">
            <a href="tel:+919148421666" className="block font-body text-[18px] text-cream hover:text-amber transition-colors">📞 +91 91484 21666 / 91484 21777</a>
            <p className="text-scene-label text-amber" style={{ letterSpacing: "3px" }}>💬 WhatsApp Concierge</p>
            <p className="text-scene-label text-cream-muted">🚗 Valet Parking Available</p>
          </div>
        </RevealSection>

        {/* Policy strip */}
        <RevealSection delay={0.35}>
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            {[
              { title: "DRESS CODE", body: "Smart Casual after 7 PM. Dress to Impress." },
              { title: "EVENING POLICY", body: "High-energy bar 21+ late night. Full valet parking." },
              { title: "SUNDAY BRUNCH", body: "Open from 11:00 AM. Mon–Sat: 12PM. Closes 1 AM." },
            ].map((p) => (
              <div key={p.title} className="pod-glass p-5">
                <p className="text-scene-label text-amber mb-2">{p.title}</p>
                <p className="font-body font-light text-[13px] text-cream-dim leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* Form */}
        <RevealSection delay={0.4}>
          <div className="mt-12 grid sm:grid-cols-2 gap-4">
            {(["name", "date", "guests", "occasion"] as const).map((f) => (
              <input
                key={f}
                type={f === "date" ? "date" : f === "guests" ? "number" : "text"}
                placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
                value={form[f]}
                onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                className="bg-warm-deep border border-amber/30 px-4 py-3 text-cream font-body font-light text-[14px] focus:border-amber focus:shadow-[0_0_12px_rgba(232,160,48,0.2)] outline-none transition-all duration-300"
              />
            ))}
          </div>
          <button className="shimmer-amber w-full mt-4 bg-amber-grad text-warm-deep text-scene-label py-4 font-bold tracking-[4px] transition-all duration-500 hover:shadow-[0_0_30px_rgba(232,160,48,0.4)]">
            SEND YOUR RESERVATION
          </button>
        </RevealSection>
      </div>
    </section>
  );
};

export default Reserve;
