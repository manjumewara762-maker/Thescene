const MobileBar = () => (
  <div className="fixed bottom-0 left-0 right-0 z-[9999] lg:hidden border-t border-amber/20 grid grid-cols-3 h-[60px]">
    <a href="tel:+919148421666" className="flex items-center justify-center gap-1.5 bg-warm-mid text-scene-label text-amber">
      📞 CALL
    </a>
    <a href="https://wa.me/919148421666" className="flex items-center justify-center gap-1.5 bg-warm-mid text-scene-label text-forest-bright">
      💬 WHATSAPP
    </a>
    <a href="#reserve" className="flex items-center justify-center gap-1.5 bg-amber-grad text-scene-label text-warm-deep font-semibold">
      🗓️ BOOK
    </a>
  </div>
);

export default MobileBar;
