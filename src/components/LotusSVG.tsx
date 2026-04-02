const LotusSVG = ({ size = 200, className = "", draw = false }: { size?: number; className?: string; draw?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g className={draw ? "lotus-draw" : ""}>
      {/* Outer circle */}
      <ellipse cx="100" cy="100" rx="85" ry="85" stroke="#E8A030" strokeWidth="1.2" opacity="0.6" />
      {/* Petal veins radiating from center */}
      <path d="M100 15 Q105 55 100 100" stroke="#F8F4EC" strokeWidth="1" opacity="0.5" />
      <path d="M100 185 Q95 145 100 100" stroke="#F8F4EC" strokeWidth="1" opacity="0.5" />
      <path d="M15 100 Q55 95 100 100" stroke="#F8F4EC" strokeWidth="1" opacity="0.5" />
      <path d="M185 100 Q145 105 100 100" stroke="#F8F4EC" strokeWidth="1" opacity="0.5" />
      <path d="M30 30 Q65 65 100 100" stroke="#F8F4EC" strokeWidth="1" opacity="0.4" />
      <path d="M170 30 Q135 65 100 100" stroke="#F8F4EC" strokeWidth="1" opacity="0.4" />
      <path d="M30 170 Q65 135 100 100" stroke="#F8F4EC" strokeWidth="1" opacity="0.4" />
      <path d="M170 170 Q135 135 100 100" stroke="#F8F4EC" strokeWidth="1" opacity="0.4" />
      {/* Curved petal outlines */}
      <path d="M100 15 Q140 40 170 30" stroke="#F8F4EC" strokeWidth="0.8" opacity="0.35" fill="none" />
      <path d="M185 100 Q160 140 170 170" stroke="#F8F4EC" strokeWidth="0.8" opacity="0.35" fill="none" />
      <path d="M100 185 Q60 160 30 170" stroke="#F8F4EC" strokeWidth="0.8" opacity="0.35" fill="none" />
      <path d="M15 100 Q40 60 30 30" stroke="#F8F4EC" strokeWidth="0.8" opacity="0.35" fill="none" />
      {/* Inner ring */}
      <ellipse cx="100" cy="100" rx="35" ry="35" stroke="#E8A030" strokeWidth="0.8" opacity="0.3" />
    </g>
  </svg>
);

export default LotusSVG;
