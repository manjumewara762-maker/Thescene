import logo from "@/assets/thescene-logo.jpeg";

const Footer = () => (
  <footer className="relative bg-warm-deep border-t border-amber/[0.08] pt-20 pb-8">
    <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-3 gap-16">
      {/* Col 1 — Brand */}
      <div>
        <img src={logo} alt="The Scene" className="h-[62px] w-auto" />
        <div className="h-[1px] w-16 bg-amber mt-4" />
        <p className="font-display font-medium text-[24px] text-cream mt-4">THE SCENE</p>
        <p className="text-scene-label text-cream-muted mt-1">CRAFT KITCHEN & BAR</p>
        <p className="font-display italic font-light text-[14px] text-cream-dim leading-[1.9] mt-6">
          "Nature didn't move to make room for us.<br />We built the room around nature."
        </p>

        <p className="text-scene-label text-amber mt-8">RESERVATIONS</p>
        <a href="tel:+919148421666" className="block font-body font-semibold text-[18px] text-cream hover:text-amber transition-colors mt-2">+91 91484 21666</a>
        <a href="tel:+919148421777" className="block font-body text-[14px] text-cream-muted hover:text-amber transition-colors">+91 91484 21777</a>

        <p className="text-scene-label text-amber mt-6">LOCATION</p>
        <p className="font-body font-light text-[13px] text-cream-dim leading-relaxed mt-1">
          773, Outer Ring Road,<br />15th Cross, JP Nagar,<br />Bengaluru — 560 078
        </p>

        <p className="text-scene-label text-amber mt-6">HOURS</p>
        <p className="font-body font-light text-[13px] text-cream-dim leading-relaxed mt-1">
          Mon–Sat: 12:00 PM – 1:00 AM<br />Sunday: 11:00 AM – 1:00 AM (Brunch)
        </p>
      </div>

      {/* Col 2 — Map */}
      <div>
        <p className="text-scene-label text-amber mb-4" style={{ letterSpacing: "5px" }}>◈ JP NAGAR · BENGALURU</p>
        <div className="pod-glass overflow-hidden h-[260px]">
          <iframe
            title="The Scene location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.7!2d77.585!3d12.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzAwLjAiTiA3N8KwMzUnMDYuMCJF!5e0!3m2!1sen!2sin!4v1"
            className="w-full h-full border-0"
            style={{ filter: "invert(0.85) hue-rotate(130deg) saturate(1.3) brightness(0.72)" }}
            loading="lazy"
          />
        </div>
        <p className="font-body font-light text-[12px] text-cream-dim text-center mt-3">773 Outer Ring Road, JP Nagar, Bengaluru</p>
      </div>

      {/* Col 3 — Social */}
      <div>
        <p className="text-scene-label text-amber mb-6" style={{ letterSpacing: "5px" }}>◈ FOLLOW THE SCENE</p>
        {[
          { icon: "🌿", label: "INSTAGRAM", sub: "@thesceneblr", href: "https://instagram.com/thesceneblr", hoverClass: "hover:border-rose-400 hover:shadow-[0_0_15px_rgba(225,48,108,0.3)]" },
          { icon: "💬", label: "WHATSAPP", sub: "+91 91484 21666", href: "https://wa.me/919148421666", hoverClass: "hover:border-green-500 hover:shadow-[0_0_15px_rgba(37,211,102,0.3)]" },
          { icon: "📘", label: "FACEBOOK", sub: "The Scene Bengaluru", href: "https://facebook.com", hoverClass: "hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,89,152,0.3)]" },
        ].map((s, i) => (
          <a
            key={i}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`pod-glass flex items-center gap-4 p-4 mb-3 transition-all duration-500 hover:-translate-x-1 ${s.hoverClass}`}
          >
            <span className="text-2xl">{s.icon}</span>
            <div>
              <p className="font-mono text-[10px] tracking-[4px] text-amber">{s.label}</p>
              <p className="font-body font-light text-[13px] text-cream-dim">{s.sub}</p>
            </div>
          </a>
        ))}
      </div>
    </div>

    {/* Bottom */}
    <div className="max-w-[1400px] mx-auto px-6 mt-16 pt-6 border-t border-amber/[0.05] flex flex-col sm:flex-row justify-between gap-4">
      <p className="font-mono text-[10px] text-cream-muted tracking-[2px]">© 2026 The Scene. Craft Kitchen & Bar. All Rights Reserved.</p>
      <p className="font-mono text-[10px] text-cream-muted tracking-[2px]">Privacy · Terms · Reservations Policy</p>
    </div>
  </footer>
);

export default Footer;
