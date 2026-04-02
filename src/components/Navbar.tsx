import { useState, useEffect } from "react";
import logo from "@/assets/thescene-logo.jpeg";

const links = ["The Story", "Spaces", "Menu", "Mixology", "Reserve"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id.toLowerCase().replace(/\s/g, "-"));
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 ${
          scrolled
            ? "bg-warm-deep/[0.93] backdrop-blur-[28px] border-b border-amber/[0.12]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between h-[72px]">
          <img
            src={logo}
            alt="The Scene"
            className={`h-[60px] w-auto transition-transform duration-400 ${scrolled ? "scale-[0.88]" : ""}`}
          />

          {/* Center links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <button
                key={l}
                onClick={() => scrollTo(l)}
                className="text-scene-label text-cream-muted hover:text-cream transition-colors duration-300 relative group"
              >
                {l}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-amber scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </button>
            ))}
          </div>

          {/* Right */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => scrollTo("Reserve")}
              className="shimmer-amber text-scene-label text-amber border border-amber/40 px-5 py-2.5 hover:border-amber hover:glow-amber transition-all duration-500"
            >
              BOOK A TABLE
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 z-[10000]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className={`block w-6 h-[1.5px] bg-cream transition-all duration-400 ${mobileOpen ? "rotate-45 translate-y-[4.5px]" : ""}`} />
            <span className={`block w-6 h-[1.5px] bg-cream transition-all duration-400 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-[1.5px] bg-cream transition-all duration-400 ${mobileOpen ? "-rotate-45 -translate-y-[4.5px]" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[9998] bg-warm-deep flex flex-col items-center justify-center gap-8">
          {links.map((l, i) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className="font-display text-[28px] font-medium text-cream animate-fade-in"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {l}
            </button>
          ))}
        </div>
      )}
    </>
  );
};

export default Navbar;
